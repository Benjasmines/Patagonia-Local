import type { PagesFunction } from '@cloudflare/workers-types';

interface ContactFormData {
  businessName: string;
  category: string;
  phone: string;
  whatsapp: string;
  email: string;
  message: string;
}

interface Env {
  CONTACT_EMAIL?: string;
  CONTACT_WEBHOOK_URL?: string;
  TURNSITE_SECRET?: string;
}

export const onRequestPost: PagesFunction<Env> = async (context) => {
  const { request, env } = context;
  
  try {
    const contentType = request.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) {
      return new Response(JSON.stringify({ 
        success: false, 
        error: 'Content-Type debe ser application/json' 
      }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    const body = await request.json() as ContactFormData;
    
    const errors = validateForm(body);
    if (Object.keys(errors).length > 0) {
      return new Response(JSON.stringify({ 
        success: false, 
        errors 
      }), {
        status: 422,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    const sanitizedData = sanitizeFormData(body);
    
    await sendNotification(sanitizedData, env);
    
    return new Response(JSON.stringify({ 
      success: true, 
      message: 'Solicitud enviada correctamente. Te contactaremos en 24 horas.' 
    }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    });

  } catch (error) {
    console.error('Error processing contact form:', error);
    return new Response(JSON.stringify({ 
      success: false, 
      error: 'Error interno del servidor. Intenta nuevamente más tarde.' 
    }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }
};

function validateForm(data: ContactFormData): Record<string, string> {
  const errors: Record<string, string> = {};
  
  if (!data.businessName?.trim()) {
    errors.businessName = 'El nombre del negocio es obligatorio';
  } else if (data.businessName.trim().length > 100) {
    errors.businessName = 'El nombre del negocio es muy largo (máx. 100 caracteres)';
  }
  
  if (!data.category?.trim()) {
    errors.category = 'Selecciona una categoría';
  }
  
  if (!data.phone?.trim()) {
    errors.phone = 'El teléfono es obligatorio';
  } else if (!/^\+?56\s?9\d{8}$/.test(data.phone.replace(/\s/g, ''))) {
    errors.phone = 'Formato de teléfono chileno inválido (+56 9 XXXX XXXX)';
  }
  
  if (data.whatsapp?.trim() && !/^\+?56\s?9\d{8}$/.test(data.whatsapp.replace(/\s/g, ''))) {
    errors.whatsapp = 'Formato de WhatsApp inválido (+56 9 XXXX XXXX)';
  }
  
  if (!data.email?.trim()) {
    errors.email = 'El email es obligatorio';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.email = 'Formato de email inválido';
  } else if (data.email.length > 100) {
    errors.email = 'Email muy largo';
  }
  
  if (!data.message?.trim()) {
    errors.message = 'El mensaje es obligatorio';
  } else if (data.message.trim().length < 20) {
    errors.message = 'El mensaje debe tener al menos 20 caracteres';
  } else if (data.message.trim().length > 2000) {
    errors.message = 'El mensaje es muy largo (máx. 2000 caracteres)';
  }
  
  return errors;
}

function sanitizeFormData(data: ContactFormData): ContactFormData {
  return {
    businessName: data.businessName.trim().slice(0, 100),
    category: data.category.trim().slice(0, 50),
    phone: data.phone.trim().slice(0, 20),
    whatsapp: data.whatsapp?.trim().slice(0, 20) || '',
    email: data.email.trim().toLowerCase().slice(0, 100),
    message: data.message.trim().slice(0, 2000),
  };
}

async function sendNotification(data: ContactFormData, env: Env): Promise<void> {
  const categoryNames: Record<string, string> = {
    gastronomia: 'Gastronomía y Cafés',
    alojamiento: 'Alojamiento y Hotelería',
    turismo: 'Turismo y Excursiones',
    comercio: 'Comercio y Tiendas Locales',
    salud: 'Salud y Bienestar',
    automotriz: 'Automotriz y Servicios Técnicos',
    construccion: 'Construcción y Hogar',
    profesionales: 'Profesionales y Empresas',
  };

  const categoryLabel = categoryNames[data.category] || data.category;
  const timestamp = new Date().toLocaleString('es-CL', { timeZone: 'America/Punta_Arenas' });
  
  const emailContent = `
Nueva solicitud de publicación - Todo Punta Arenas
=================================================

Fecha: ${timestamp}

DATOS DEL NEGOCIO
-----------------
Nombre: ${data.businessName}
Categoría: ${categoryLabel}
Teléfono: ${data.phone}
WhatsApp: ${data.whatsapp || 'No proporcionado'}
Email: ${data.email}

DESCRIPCIÓN
-----------
${data.message}

---
Enviado desde el formulario de "Anúnciate" en patagonalocal.cl
  `.trim();

  if (env.CONTACT_WEBHOOK_URL) {
    try {
      await fetch(env.CONTACT_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: `🔔 Nueva solicitud de publicación: ${data.businessName} (${categoryLabel})`,
          blocks: [
            { type: 'section', text: { type: 'mrkdwn', text: `*${data.businessName}*\n${categoryLabel}\n📞 ${data.phone}\n📧 ${data.email}` } },
            { type: 'section', text: { type: 'mrkdwn', text: data.message.slice(0, 500) } },
          ]
        })
      });
    } catch (e) {
      console.warn('Webhook notification failed:', e);
    }
  }

  if (env.CONTACT_EMAIL) {
    try {
      await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${env.TURNSITE_SECRET || ''}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: 'Patagonia Local <noreply@patagonalocal.cl>',
          to: [env.CONTACT_EMAIL],
          subject: `Nueva solicitud: ${data.businessName} - ${categoryLabel}`,
          text: emailContent,
        })
      });
    } catch (e) {
      console.warn('Email notification failed:', e);
    }
  }
}