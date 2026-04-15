import { Beer, Candy, ShoppingBag, Smartphone } from 'lucide-react'

const categories = [
  {
    icon: Beer,
    title: 'Bebidas',
    description: 'Gaseosas, cervezas, energizantes, aguas y jugos. Fría o a temperatura ambiente.',
    items: ['Gaseosas', 'Cervezas', 'Energizantes', 'Aguas & Jugos'],
    color: 'text-primary',
    borderColor: 'border-primary/30',
    glowColor: 'hover:border-primary/70 hover:neon-border-red',
    bgGlow: 'hover:bg-primary/5',
  },
  {
    icon: Candy,
    title: 'Snacks',
    description: 'Papas fritas, golosinas, chocolates, alfajores y todo para picar.',
    items: ['Papas fritas', 'Golosinas', 'Chocolates', 'Alfajores'],
    color: 'text-accent',
    borderColor: 'border-accent/30',
    glowColor: 'hover:border-accent/70',
    bgGlow: 'hover:bg-accent/5',
  },
  {
    icon: ShoppingBag,
    title: 'Básicos',
    description: 'Cigarrillos, almacén, artículos de limpieza y de primera necesidad.',
    items: ['Cigarrillos', 'Almacén', 'Limpieza', 'Higiene personal'],
    color: 'text-secondary',
    borderColor: 'border-secondary/30',
    glowColor: 'hover:border-secondary/70',
    bgGlow: 'hover:bg-secondary/5',
  },
  {
    icon: Smartphone,
    title: 'Otros',
    description: 'Recargas de celular, tarjetas y más servicios para tu comodidad.',
    items: ['Recargas celular', 'Tarjetas prepagas', 'Pilas & accesorios', 'Varios'],
    color: 'text-primary',
    borderColor: 'border-primary/30',
    glowColor: 'hover:border-primary/70',
    bgGlow: 'hover:bg-primary/5',
  },
]

export default function Productos() {
  return (
    <section id="productos" className="py-24 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-primary mb-3">
            Lo que tenemos
          </p>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold uppercase text-balance text-foreground">
            Nuestros{' '}
            <span className="text-primary neon-text-red">Productos</span>
          </h2>
          <div className="mt-4 mx-auto w-16 h-1 bg-primary rounded-full" />
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat) => {
            const Icon = cat.icon
            return (
              <article
                key={cat.title}
                className={`group relative rounded-xl border bg-card p-6 transition-all duration-300 ${cat.borderColor} ${cat.glowColor} ${cat.bgGlow}`}
              >
                {/* Icon */}
                <div
                  className={`inline-flex items-center justify-center w-12 h-12 rounded-lg bg-muted mb-5 ${cat.color} group-hover:scale-110 transition-transform duration-300`}
                >
                  <Icon className="w-6 h-6" aria-hidden="true" />
                </div>

                {/* Title */}
                <h3 className={`font-display text-2xl font-bold uppercase mb-2 ${cat.color}`}>
                  {cat.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                  {cat.description}
                </p>

                {/* Item list */}
                <ul className="space-y-1" aria-label={`Items de ${cat.title}`}>
                  {cat.items.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm text-foreground/70">
                      <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 bg-current ${cat.color}`} />
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
