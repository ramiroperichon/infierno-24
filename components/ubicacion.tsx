import { MapPin, Clock, Navigation } from 'lucide-react'

export default function Ubicacion() {
  const address = ' Calle P.N.Silva'
  const mapsUrl = `src="https://www.google.com/maps/embed?pb=!4v1779918322985!6m8!1m7!1s5s85Fq_bvpPLUMPvPnFMfw!2m2!1d-29.34079455308123!2d-58.60909392597049!3f218.8528187677196!4f-2.189178610973812!5f0.7820865974627469"`

  return (
    <section
      id="ubicacion"
      className="py-24 px-4 sm:px-6 lg:px-8 bg-background"
      aria-label="Nuestra ubicación"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-primary mb-3">
            Encontranos
          </p>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold uppercase text-balance text-foreground">
            Nuestra{' '}
            <span className="text-primary neon-text-red">Ubicación</span>
          </h2>
          <div className="mt-4 mx-auto w-16 h-1 bg-primary rounded-full" />
          <p className="mt-6 text-muted-foreground text-lg max-w-md mx-auto">
            Estamos siempre cerca tuyo
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
          {/* Map embed */}
          <div className="lg:col-span-3 rounded-2xl overflow-hidden border border-border neon-border-red relative">
            <iframe
               title="Mapa de Infierno 24"
              src="https://www.google.com/maps/embed?pb=!4v1779918982488!6m8!1m7!1s5s85Fq_bvpPLUMPvPnFMfw!2m2!1d-29.34079455308123!2d-58.60909392597049!3f212.14290482361844!4f-9.33012006643736!5f1.1924812503605782"
                  width="100%"
                  height="400"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  aria-label="Mapa de ubicación del kiosco Infierno 24"
            />
            {/* Overlay tint to keep neon vibe */}
            <div
              className="absolute inset-0 pointer-events-none mix-blend-color"
              style={{ background: 'oklch(0.6 0.26 27 / 0.08)' }}
              aria-hidden="true"
            />
          </div>

          {/* Info panel */}
          <div className="lg:col-span-2 flex flex-col gap-5">
            {/* Address card */}
            <div className="rounded-xl border border-border bg-card p-6 flex gap-4 hover:border-primary/50 transition-colors duration-300">
              <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary/10 border border-primary/30 flex items-center justify-center">
                <MapPin className="w-5 h-5 text-primary" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-1">
                  Dirección
                </p>
                <p className="font-semibold text-foreground">{address}</p>
              </div>
            </div>

            {/* Hours card */}
            <div className="rounded-xl border border-primary/30 bg-primary/10 p-6 flex gap-4 neon-border-red">
              <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary/20 border border-primary/40 flex items-center justify-center">
                <Clock className="w-5 h-5 text-primary" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-primary mb-1">
                  Horario
                </p>
                <p className="font-display text-2xl font-bold text-primary neon-text-red tracking-widest">
                  24 horas
                </p>
                <p className="text-sm text-muted-foreground mt-1">Todos los días del año</p>
              </div>
            </div>

            {/* Directions button */}
            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 px-6 py-4 rounded-xl bg-primary text-primary-foreground font-bold uppercase tracking-widest text-sm neon-glow-btn hover:bg-primary/90 transition-all duration-300"
              aria-label="Abrir en Google Maps"
            >
              <Navigation className="w-4 h-4" aria-hidden="true" />
              Cómo llegar
            </a>

            {/* Tagline */}
            <div className="rounded-xl border border-border bg-card p-6 text-center">
              <p className="font-display text-lg font-bold uppercase text-foreground">
                &ldquo;Nunca cerramos,{' '}
                <span className="text-primary neon-text-red">nunca dormimos.&rdquo;</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

