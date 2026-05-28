import { Phone, MessageCircle, Instagram, Facebook } from 'lucide-react'

const contactMethods = [
  {
    icon: MessageCircle,
    label: 'WhatsApp',
    value: '+54 3773 466670',
    href: 'https://wa.me/543773466670?text=Hola%20Infierno%2024%2C%20quiero%20consultar...',
    highlight: true,
    cta: 'Escribinos por WhatsApp',
    description: 'Respondemos al instante, a toda hora.',
  },
  {
    icon: Phone,
    label: 'Teléfono',
    value: '+54 3773 466670',
    href: 'tel:+543773466670',
    highlight: false,
    cta: 'Llamanos',
    description: 'Llamá y te atendemos de inmediato.',
  },
]

const socialLinks = [
  {
    icon: Instagram,
    label: 'Instagram',
    handle: '@infierno24',
    href: 'https://instagram.com/infierno24',
  },
  {
    icon: Facebook,
    label: 'Facebook',
    handle: 'Infierno 24',
    href: 'https://facebook.com/infierno24',
  },
]

export default function Contacto() {
  return (
    <section
      id="contacto"
      className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden"
      aria-label="Contacto"
    >
      {/* Background accent */}
      <div className="absolute inset-0 bg-muted/30" aria-hidden="true" />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 70% 70% at 20% 50%, oklch(0.6 0.26 27 / 0.07) 0%, transparent 70%)',
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-primary mb-3">
            Hablemos
          </p>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold uppercase text-balance text-foreground">
            Contacto
          </h2>
          <div className="mt-4 mx-auto w-16 h-1 bg-primary rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto mb-12">
          {contactMethods.map((method) => {
            const Icon = method.icon
            return (
              <a
                key={method.label}
                href={method.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`group flex flex-col gap-4 p-7 rounded-2xl border transition-all duration-300 ${
                  method.highlight
                    ? 'border-primary/50 bg-primary/10 hover:bg-primary/20 neon-border-red'
                    : 'border-border bg-card hover:border-primary/40 hover:bg-primary/5'
                }`}
                aria-label={method.cta}
              >
                <div
                  className={`inline-flex items-center justify-center w-12 h-12 rounded-xl ${
                    method.highlight
                      ? 'bg-primary text-primary-foreground neon-glow-btn'
                      : 'bg-muted text-foreground group-hover:bg-primary/10 group-hover:text-primary'
                  } transition-all duration-300`}
                >
                  <Icon className="w-6 h-6" aria-hidden="true" />
                </div>
                <div>
                  <p
                    className={`text-xs font-bold uppercase tracking-widest mb-1 ${
                      method.highlight ? 'text-primary' : 'text-muted-foreground'
                    }`}
                  >
                    {method.label}
                  </p>
                  <p className="font-bold text-lg text-foreground">{method.value}</p>
                  <p className="text-sm text-muted-foreground mt-1">{method.description}</p>
                </div>
                <div
                  className={`mt-auto flex items-center gap-2 text-sm font-bold uppercase tracking-widest ${
                    method.highlight
                      ? 'text-primary'
                      : 'text-muted-foreground group-hover:text-primary'
                  } transition-colors duration-300`}
                >
                  {method.cta}
                  <span aria-hidden="true">&rarr;</span>
                </div>
              </a>
            )
          })}
        </div>

        {/* Social links */}{/*
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-muted-foreground mb-6">
            Seguinos en redes
          </p>
          <div className="flex items-center justify-center gap-4">
            {socialLinks.map((social) => {
              const Icon = social.icon
              return (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 px-5 py-3 rounded-xl border border-border bg-card hover:border-primary/50 hover:bg-primary/10 hover:text-primary text-muted-foreground transition-all duration-300 group"
                  aria-label={`Seguinos en ${social.label}`}
                >
                  <Icon className="w-5 h-5" aria-hidden="true" />
                  <span className="text-sm font-semibold">{social.handle}</span>
                </a>
              )
            })}
          </div>
        </div>
        */}
      </div>
    </section>
  )
}
