'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ChevronDown } from 'lucide-react'

export default function Hero() {
  const contentRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = contentRef.current
    if (!el) return
    el.classList.add('opacity-100', 'translate-y-0')
  }, [])

  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background"
      aria-label="Sección principal"
    >
      {/* Logo as full-bleed background */}
      <div className="absolute inset-0" aria-hidden="true">
        <Image
          src="/infierno24-logo.png"
          alt=""
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
      </div>

      {/* Heavy dark gradient overlay — stronger at top/bottom so text is readable */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(to bottom, oklch(0.08 0 0 / 0.85) 0%, oklch(0.08 0 0 / 0.45) 40%, oklch(0.08 0 0 / 0.55) 70%, oklch(0.08 0 0 / 1) 100%)',
        }}
        aria-hidden="true"
      />

      {/* Red neon radial glow mirroring the logo palette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 70% 55% at 50% 45%, oklch(0.55 0.28 27 / 0.18) 0%, transparent 65%)',
        }}
        aria-hidden="true"
      />

      {/* Content */}
      <div
        ref={contentRef}
        className="relative z-10 text-center px-4 sm:px-6 max-w-5xl mx-auto opacity-0 translate-y-4 transition-all duration-700 ease-out"
      >
        {/* Badge */}
        <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full border border-primary/50 bg-background/40 backdrop-blur-sm">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
          </span>
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
            Siempre abierto – 365 días al año
          </span>
        </div>

        {/* Main heading */}
        <h1 className="font-display font-bold uppercase tracking-tight">
          <span className="block text-6xl sm:text-8xl md:text-[10rem] leading-none text-foreground drop-shadow-lg">
            Abierto
          </span>
          <span className="block text-6xl sm:text-8xl md:text-[10rem] leading-none text-primary neon-text-red">
            24/7
          </span>
        </h1>

        {/* Subheading */}
        <p className="mt-6 text-lg sm:text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed font-medium">
          Todo lo que necesitás,{' '}
          <span className="text-accent neon-text-orange font-bold">a cualquier hora</span>
        </p>

        {/* CTA buttons */}
        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="#productos"
            className="inline-flex items-center justify-center px-8 py-4 rounded-lg bg-primary text-primary-foreground font-bold uppercase tracking-widest text-sm neon-glow-btn hover:bg-primary/90 transition-all duration-300"
          >
            Ver productos
          </Link>
          <Link
            href="#ubicacion"
            className="inline-flex items-center justify-center px-8 py-4 rounded-lg border-2 border-primary/60 text-foreground font-bold uppercase tracking-widest text-sm hover:border-primary hover:bg-primary/10 transition-all duration-300"
          >
            Cómo llegar
          </Link>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce" aria-hidden="true">
        <ChevronDown className="w-6 h-6 text-primary/60" />
      </div>
    </section>
  )
}
