import Link from 'next/link'
import { Flame, Instagram, Facebook, MapPin } from 'lucide-react'

const navLinks = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Productos', href: '#productos' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Ubicación', href: '#ubicacion' },
  { label: 'Contacto', href: '#contacto' },
]

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-card border-t border-border pt-16 pb-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-primary">
                <Flame className="w-5 h-5 text-primary-foreground" aria-hidden="true" />
              </div>
              <span className="font-display text-xl font-bold uppercase tracking-wider text-primary neon-text-red">
                Infierno <span className="text-accent neon-text-orange">24</span>
              </span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
              Tu kiosco de confianza, abierto las 24 horas, los 365 días del año. Nunca cerramos.
            </p>
            {/* Open badge */}
            <div className="mt-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-primary/40 bg-primary/10">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
              </span>
              <span className="text-xs font-bold uppercase tracking-widest text-primary">
                Abierto ahora
              </span>
            </div>
          </div>

          {/* Nav */}
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground mb-4">
              Navegación
            </p>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground mb-4">
              Contacto
            </p>
            <div className="flex flex-col gap-3">
              <div className="flex items-start gap-2 text-sm text-muted-foreground">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0 text-primary" aria-hidden="true" />
                <span>Calle P.N.Silva</span>
              </div>
              <a
                href="https://wa.me/543773466670"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-muted-foreground hover:text-primary transition-colors duration-200"
              >
                WhatsApp: +54 3773 466670
              </a>
              <a
                href="tel:+543773466670"
                className="text-sm text-muted-foreground hover:text-primary transition-colors duration-200"
              >
                Tel: +54 3773 466670
              </a>
            </div>

            {/* Social */}
            <div className="flex items-center gap-3 mt-5">
              <a
                href="https://instagram.com/infierno24"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg border border-border bg-muted flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 transition-all duration-200"
                aria-label="Instagram de Infierno 24"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://facebook.com/infierno24"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg border border-border bg-muted flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 transition-all duration-200"
                aria-label="Facebook de Infierno 24"
              >
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-border pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <p>
            &copy; {currentYear} Infierno 24 – Abierto las 24 horas
          </p>
          
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary mb-3">
            Nunca dormimos.
          </p>
          <p>
            <span className="font-display uppercase tracking-widest text-primary/60">
              Desarrollado por Ramiro
            </span>
          </p>
        </div>
      </div>
    </footer>
  )
}
