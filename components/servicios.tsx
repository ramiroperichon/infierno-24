import { Clock, Smartphone, CreditCard, Zap } from 'lucide-react'

const servicios = [
  {
    icon: Clock,
    title: 'Abierto 24hs',
    description:
      'Sin importar la hora, estamos para vos. De madrugada, al mediodía, de noche o en feriados.',
  },
  {
    icon: Smartphone,
    title: 'Recarga de celular',
    description:
      'Recargamos todas las líneas: Personal, Claro, Movistar y Tuenti. Rápido y sin complicaciones.',
  },
  {
    icon: CreditCard,
    title: 'Pago de servicios',
    description:
      'Pagá tus facturas de luz, gas, agua y más directamente en el local, sin colas ni demoras.',
  },
  {
    icon: Zap,
    title: 'Atención rápida',
    description:
      'Servicio ágil y directo. Entrás, pedís y salís en minutos. Sin esperas innecesarias.',
  },
]

export default function Servicios() {
  return (
    <section
      id="servicios"
      className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden"
      aria-label="Nuestros servicios"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-muted/40" aria-hidden="true" />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 60% 60% at 80% 50%, oklch(0.6 0.26 27 / 0.06) 0%, transparent 70%)',
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-primary mb-3">
            Todo en un lugar
          </p>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold uppercase text-balance text-foreground">
            Nuestros{' '}
            <span className="text-primary neon-text-red">Servicios</span>
          </h2>
          <div className="mt-4 mx-auto w-16 h-1 bg-primary rounded-full" />
        </div>

        {/* Services grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {servicios.map((servicio, index) => {
            const Icon = servicio.icon
            return (
              <div
                key={servicio.title}
                className="group text-center p-8 rounded-xl border border-border bg-card hover:border-primary/50 hover:bg-primary/5 transition-all duration-300"
              >
                {/* Number */}
                <div className="font-display text-6xl font-bold text-primary/10 group-hover:text-primary/20 transition-colors duration-300 leading-none mb-4">
                  {String(index + 1).padStart(2, '0')}
                </div>

                {/* Icon */}
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-full border border-primary/30 bg-primary/10 mb-5 group-hover:bg-primary/20 group-hover:border-primary/60 transition-all duration-300">
                  <Icon className="w-7 h-7 text-primary" aria-hidden="true" />
                </div>

                {/* Title */}
                <h3 className="font-display text-xl font-bold uppercase text-foreground mb-3 group-hover:text-primary transition-colors duration-300">
                  {servicio.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {servicio.description}
                </p>
              </div>
            )
          })}
        </div>

        {/* Banner highlight */}
        <div className="mt-16 rounded-2xl border border-primary/30 bg-primary/10 neon-border-red p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-primary mb-2">
              Siempre disponible
            </p>
            <h3 className="font-display text-3xl md:text-4xl font-bold uppercase text-foreground">
              Nunca <span className="text-primary neon-text-red">cerramos</span>
            </h3>
            <p className="mt-2 text-muted-foreground text-sm max-w-md">
              No importa si son las 3 de la mañana o las 6 de la tarde. Estamos ahí para lo que
              necesitás, siempre.
            </p>
          </div>
          <div className="flex-shrink-0 flex items-center gap-3 px-6 py-3 rounded-full bg-primary/20 border border-primary/50">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex rounded-full h-3 w-3 bg-primary" />
            </span>
            <span className="font-display text-2xl font-bold text-primary tracking-widest">
              24 / 7 / 365
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
