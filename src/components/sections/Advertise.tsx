'use client';

import { useState } from 'react';
import { CheckCircle, Star, Users, BarChart, Megaphone, Shield, MapPin, Globe, Mail, Phone, MessageCircle, Loader2 } from 'lucide-react';
import { cn } from '@/utils/helpers';
import { Button } from '@/components/ui/Button';
import { Input, Textarea, Select } from '@/components/ui/Input';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { Modal } from '@/components/ui/Modal';
import { categories } from '@/data/categories';

interface FormData {
  businessName: string;
  category: string;
  phone: string;
  whatsapp: string;
  email: string;
  message: string;
}

interface FormErrors {
  businessName?: string;
  category?: string;
  phone?: string;
  email?: string;
  message?: string;
}

const plans = [
  {
    name: 'Plan Básico',
    subtitle: 'Gratis para siempre',
    price: '$0',
    period: '/mes',
    features: [
      'Ficha básica en el directorio',
      'Nombre, dirección y teléfono',
      'Categoría y subcategoría',
      'Horario de atención',
      'Hasta 2 fotos',
      'Enlace a WhatsApp',
      'Ubicación en mapa',
    ],
    cta: 'Comenzar gratis',
    variant: 'outline' as const,
    popular: false,
  },
  {
    name: 'Plan Destacado',
    subtitle: 'Máxima visibilidad',
    price: '$29.990',
    period: '/mes',
    features: [
      'Todo lo del Plan Básico',
      'Badge "Destacado" dorado',
      'Posición prioritaria en búsquedas',
      'Hasta 10 fotos + video',
      'Descripción completa ilimitada',
      'Redes sociales y sitio web',
      'Métodos de pago y servicios',
      'Estadísticas de visitas mensuales',
      'Soporte prioritario por WhatsApp',
      'Publicación en redes sociales del portal',
    ],
    cta: 'Quiero destacar mi negocio',
    variant: 'accent' as const,
    popular: true,
  },
];

const benefits = [
  { icon: Users, title: 'Clientes locales y turistas', desc: 'Llega a +50.000 visitantes mensuales que buscan activamente tus servicios.' },
  { icon: MapPin, title: 'Geolocalización precisa', desc: 'Tu negocio aparece en mapas con navegación directa desde la app.' },
  { icon: Globe, title: 'Presencia digital completa', desc: 'Ficha optimizada para SEO local. Aparece en Google Maps y búsquedas.' },
  { icon: BarChart, title: 'Estadísticas reales', desc: 'Panel de métricas: vistas, clics a WhatsApp, llamadas, direcciones solicitadas.' },
  { icon: Megaphone, title: 'Promoción en redes', desc: 'Plan Destacado: posts mensuales en Instagram/FB del portal (15k+ seguidores).' },
  { icon: Shield, title: 'Verificación de confianza', desc: 'Sello "Verificado" que aumenta la conversión y credibilidad ante clientes.' },
];

export function Advertise() {
  const [formData, setFormData] = useState<FormData>({
    businessName: '',
    category: '',
    phone: '',
    whatsapp: '',
    email: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};
    
    if (!formData.businessName.trim()) {
      newErrors.businessName = 'El nombre del negocio es obligatorio';
    }
    if (!formData.category) {
      newErrors.category = 'Selecciona una categoría';
    }
    if (!formData.phone.trim()) {
      newErrors.phone = 'El teléfono es obligatorio';
    } else if (!/^\+?56\s?9\d{8}$/.test(formData.phone.replace(/\s/g, ''))) {
      newErrors.phone = 'Formato: +56 9 XXXX XXXX';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'El email es obligatorio';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Email inválido';
    }
    if (!formData.message.trim()) {
      newErrors.message = 'Cuéntanos sobre tu negocio';
    } else if (formData.message.trim().length < 20) {
      newErrors.message = 'Mínimo 20 caracteres';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;
    
    setIsSubmitting(true);
    setSubmitStatus('idle');
    
    try {
      const response = await fetch('/api/contacto', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      
      if (response.ok) {
        setSubmitStatus('success');
        setShowSuccessModal(true);
        setFormData({ businessName: '', category: '', phone: '', whatsapp: '', email: '', message: '' });
      } else {
        setSubmitStatus('error');
      }
    } catch {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <section id="anunciate" className="section bg-primary-default text-white" aria-labelledby="anunciate-title">
      <div className="container-custom">
        <header className="section-header">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-accent-amber text-sm font-medium mb-6">
            <Star className="w-4 h-4" aria-hidden="true" />
            <span>Para comerciantes y emprendedores locales</span>
          </div>
          <h2 id="anunciate-title" className="section-title text-white">Haz crecer tu negocio en el portal</h2>
           <p className="section-subtitle text-white/80 max-w-3xl mx-auto">
             Únete a +470 comercios que ya confían en Patagonia Local para conectar con clientes locales y turistas.
             Plan gratuito para siempre. Destaca tu negocio desde $29.990/mes.
           </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div className="space-y-8">
            <h3 className="text-2xl font-bold">Elige tu plan</h3>
            <div className="grid grid-cols-1 gap-6">
              {plans.map((plan) => (
                <div
                  key={plan.name}
                  className={cn(
                    'relative rounded-2xl p-6 border transition-all duration-normal',
                    plan.popular
                      ? 'border-accent-amber bg-white/5 shadow-lg shadow-accent-amber/10'
                      : 'border-white/10 bg-white/5 hover:border-white/20'
                  )}
                >
                  {plan.popular && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <Badge variant="featured" className="text-xs px-3 py-1">
                        Más popular
                      </Badge>
                    </div>
                  )}
                  <div className="mb-6">
                    <h4 className="text-xl font-bold text-white mb-1">{plan.name}</h4>
                    <p className="text-white/60 text-sm">{plan.subtitle}</p>
                    <div className="flex items-baseline gap-1 mt-2">
                      <span className="text-4xl font-bold text-white">{plan.price}</span>
                      <span className="text-white/60">{plan.period}</span>
                    </div>
                  </div>
                  <ul className="space-y-3 mb-6">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3 text-white/90">
                        <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5 text-accent-amber" aria-hidden="true" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button
                    variant={plan.variant}
                    className="w-full"
                    size="lg"
                    onClick={() => document.getElementById('form-contacto')?.scrollIntoView({ behavior: 'smooth' })}
                  >
                    {plan.cta}
                  </Button>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="sticky top-24">
              <Card variant="featured" padding="lg" className="border-accent-amber/30 bg-white/5 backdrop-blur-sm">
                <h3 id="form-contacto" className="text-2xl font-bold text-white mb-2">Solicita tu ficha</h3>
                <p className="text-white/70 mb-6">Completa el formulario y te contactamos en 24h para activar tu presencia.</p>
                
                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  <Input
                    label="Nombre del negocio *"
                    value={formData.businessName}
                    onChange={(e) => handleChange('businessName', e.target.value)}
                    error={errors.businessName}
                    placeholder="Ej: Restaurant La Marmita"
                    required
                    aria-required="true"
                  />
                  
                  <Select
                    label="Rubro / Categoría *"
                    value={formData.category}
                    onChange={(e) => handleChange('category', e.target.value)}
                    error={errors.category}
                    placeholder="Selecciona una categoría"
                    options={categories.map(c => ({ value: c.id, label: c.name }))}
                    required
                    aria-required="true"
                  />
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Input
                      label="Teléfono fijo/móvil *"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => handleChange('phone', e.target.value)}
                      error={errors.phone}
                      placeholder="+56 9 XXXX XXXX"
                      required
                      aria-required="true"
                    />
                    <Input
                      label="WhatsApp (opcional)"
                      type="tel"
                      value={formData.whatsapp}
                      onChange={(e) => handleChange('whatsapp', e.target.value)}
                      placeholder="+56 9 XXXX XXXX"
                    />
                  </div>
                  
                  <Input
                    label="Email de contacto *"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    error={errors.email}
                    placeholder="contacto@tunegocio.cl"
                    required
                    aria-required="true"
                  />
                  
                  <Textarea
                    label="Cuéntanos sobre tu negocio *"
                    value={formData.message}
                    onChange={(e) => handleChange('message', e.target.value)}
                    error={errors.message}
                    placeholder="Describe tu negocio, qué lo hace especial, horarios, servicios, años en el mercado, etc. (mín. 20 caracteres)"
                    rows={4}
                    required
                    aria-required="true"
                  />
                  
                  <Button
                    type="submit"
                    variant="accent"
                    size="lg"
                    className="w-full"
                    loading={isSubmitting}
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" />
                        Enviando...
                      </>
                    ) : (
                      'Enviar solicitud'
                    )}
                  </Button>
                  
                  <p className="text-xs text-white/50 text-center">
                    Al enviar, aceptas nuestros términos de uso y política de privacidad. No hacemos spam.
                  </p>
                </form>

                {submitStatus === 'error' && (
                  <div className="mt-4 p-3 rounded-xl bg-red-500/20 border border-red-500/30 text-red-300 text-sm text-center" role="alert">
                    Error al enviar. Intenta nuevamente o escríbenos a comercios@todopuntaarenas.cl
                  </div>
                )}
              </Card>
            </div>
          </div>
        </div>

        <div className="mt-16">
          <h3 className="text-2xl font-bold text-center mb-10">¿Por qué anunciar en Patagonia Local?</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((benefit, index) => (
              <Card key={index} variant="default" padding="lg" className="bg-white/5 border-white/10 h-full">
                <div className="w-12 h-12 rounded-xl bg-accent-amber/20 flex items-center justify-center mb-4">
                  <benefit.icon className="w-6 h-6 text-accent-amber" aria-hidden="true" />
                </div>
                <h4 className="text-lg font-semibold text-white mb-2">{benefit.title}</h4>
                <p className="text-white/70 text-sm">{benefit.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </div>

      <Modal
        isOpen={showSuccessModal}
        onClose={() => setShowSuccessModal(false)}
        title="¡Solicitud enviada!"
        size="md"
      >
        <div className="text-center space-y-4">
          <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto">
            <CheckCircle className="w-8 h-8 text-green-600" aria-hidden="true" />
          </div>
          <h3 className="text-xl font-semibold text-text-default">Gracias por confiar en nosotros</h3>
          <p className="text-text-muted">
            Hemos recibido tu solicitud. Nuestro equipo comercial te contactará en menos de 24 horas
            al WhatsApp o email proporcionado para activar tu ficha.
          </p>
          <div className="bg-surface-muted rounded-xl p-4 text-left space-y-2">
            <p className="text-sm font-medium text-text-default">Próximos pasos:</p>
            <ul className="space-y-1 text-sm text-text-muted">
              <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" aria-hidden="true" /> Revisión de tu información</li>
              <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" aria-hidden="true" /> Llamada de bienvenida (15 min)</li>
              <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" aria-hidden="true" /> Activación de tu ficha</li>
              <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" aria-hidden="true" /> Acceso a panel de estadísticas</li>
            </ul>
          </div>
          <Button variant="primary" onClick={() => setShowSuccessModal(false)} className="w-full">
            Entendido
          </Button>
        </div>
      </Modal>
    </section>
  );
}