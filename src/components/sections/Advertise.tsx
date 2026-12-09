'use client';

import { useState } from 'react';
import { CheckCircle, Star, Users, BarChart, Megaphone, Shield, MapPin, Globe, Mail, Loader2 } from 'lucide-react';
import { cn } from '@/utils/helpers';
import { Button } from '@/components/ui/Button';
import { Input, Textarea, Select } from '@/components/ui/Input';
import { Modal } from '@/components/ui/Modal';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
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
    variant: 'yellow' as const,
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
    <section id="anunciate" className="section-nb bg-nb-black text-white" aria-labelledby="anunciate-title">
      <div className="container-nb">
        <header className="section-header-nb">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-none border-2 border-nb-yellow bg-nb-yellow text-nb-black font-display font-bold text-sm mb-6">
            <span aria-hidden="true">★ </span>
            <span>Para comerciantes y emprendedores locales</span>
          </div>
          <h2 id="anunciate-title" className="section-title-nb text-white">Haz crecer tu negocio en el portal</h2>
          <p className="section-subtitle-nb text-white/80 max-w-3xl mx-auto">
            Únete a +470 comercios que ya confían en Patagonia Local para conectar con clientes locales y turistas.
            Plan gratuito para siempre. Destaca tu negocio desde $29.990/mes.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div className="space-y-10">
            <h3 className="text-2xl font-display font-bold">Elige tu plan</h3>
            <div className="grid grid-cols-1 gap-6">
              {plans.map((plan) => (
                <Card
                  key={plan.name}
                  variant={plan.popular ? 'colored' : 'default'}
                  padding="lg"
                  className={cn(
                    'relative border-4 border-nb-white',
                    plan.popular ? 'border-nb-yellow nb-shadow-xl' : 'hover:border-nb-yellow transition-colors duration-100'
                  )}
                  accentColor={plan.popular ? '#FFE600' : undefined}
                >
                  {plan.popular && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <Badge variant="black" className="text-xs px-3 py-1">
                        Más popular
                      </Badge>
                    </div>
                  )}
                  <div className="mb-8">
                    <h4 className="text-xl font-display font-bold text-white mb-2">{plan.name}</h4>
                    <p className="text-white/60 text-sm">{plan.subtitle}</p>
                    <div className="flex items-baseline gap-1 mt-3">
                      <span className="text-4xl font-display font-bold text-white">{plan.price}</span>
                      <span className="text-white/60">{plan.period}</span>
                    </div>
                  </div>
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3 text-white/90">
                        <span aria-hidden="true" className="w-5 h-5 flex-shrink-0 mt-0.5 text-nb-yellow nb-border flex items-center justify-center">✓</span>
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button
                    variant={plan.variant}
                    className="btn-nb-full btn-nb-lg"
                    onClick={() => document.getElementById('form-contacto')?.scrollIntoView({ behavior: 'smooth' })}
                  >
                    {plan.cta}
                  </Button>
                </Card>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="sticky top-24">
              <Card variant="colored" padding="lg" accentColor="#FFE600" className="border-4 border-nb-yellow nb-shadow-xl">
                <h3 id="form-contacto" className="text-2xl font-display font-bold text-white mb-2">Solicita tu ficha</h3>
                <p className="text-white/70 mb-8">Completa el formulario y te contactamos en 24h para activar tu presencia.</p>
                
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
                    variant="yellow"
                    size="lg"
                    className="btn-nb-full btn-nb-xl"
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
                  <div className="mt-4 p-4 rounded-none bg-nb-red/20 border-2 border-nb-red text-nb-red text-sm text-center" role="alert">
                    Error al enviar. Intenta nuevamente o escríbenos a comercios@patagonalocal.cl
                  </div>
                )}
              </Card>
            </div>
          </div>
        </div>

        <div className="mt-20">
          <h3 className="text-2xl font-display font-bold text-center mb-12">¿Por qué anunciar en Patagonia Local?</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((benefit, index) => (
              <Card key={index} variant="default" padding="lg" className="bg-nb-gray border-nb-white h-full">
                <div className="w-14 h-14 rounded-none bg-nb-yellow/20 flex items-center justify-center mb-4">
                  <benefit.icon className="w-7 h-7 text-nb-yellow" aria-hidden="true" />
                </div>
                <h4 className="text-lg font-display font-bold text-white mb-3">{benefit.title}</h4>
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
          <div className="w-16 h-16 rounded-none bg-nb-green flex items-center justify-center mx-auto nb-border">
            <span className="w-8 h-8 text-white" aria-hidden="true">✓</span>
          </div>
          <h3 className="text-xl font-display font-bold text-text-default">Gracias por confiar en nosotros</h3>
          <p className="text-text-muted">
            Hemos recibido tu solicitud. Nuestro equipo comercial te contactará en menos de 24 horas
            al WhatsApp o email proporcionado para activar tu ficha.
          </p>
          <div className="bg-nb-gray nb-border p-4 text-left space-y-2">
            <p className="text-sm font-display font-bold text-text-default">Próximos pasos:</p>
            <ul className="space-y-1 text-sm text-text-muted">
              <li className="flex items-center gap-2"><span aria-hidden="true" className="w-4 h-4 text-nb-green nb-border flex items-center justify-center">✓</span> Revisión de tu información</li>
              <li className="flex items-center gap-2"><span aria-hidden="true" className="w-4 h-4 text-nb-green nb-border flex items-center justify-center">✓</span> Llamada de bienvenida (15 min)</li>
              <li className="flex items-center gap-2"><span aria-hidden="true" className="w-4 h-4 text-nb-green nb-border flex items-center justify-center">✓</span> Activación de tu ficha</li>
              <li className="flex items-center gap-2"><span aria-hidden="true" className="w-4 h-4 text-nb-green nb-border flex items-center justify-center">✓</span> Acceso a panel de estadísticas</li>
            </ul>
          </div>
          <Button variant="primary" onClick={() => setShowSuccessModal(false)} className="btn-nb-full btn-nb-lg">
            Entendido
          </Button>
        </div>
      </Modal>
    </section>
  );
}