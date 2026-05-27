'use client'

import { useState } from 'react'
import { MessageCircle, X } from 'lucide-react'

export default function WhatsAppButton() {
  const [showTooltip, setShowTooltip] = useState(false)

  const waUrl =
    'https://wa.me/543773466670?text=Hola%20Infiermo%2024%2C%20quiero%20consultar...'

  return (
    <div className="fixed bottom-30 right-6 z-50 flex flex-col items-end gap-3">
      {/* Tooltip / mini card */}
      {showTooltip && (
        <div className="bg-card border border-border rounded-xl shadow-2xl p-4 w-56 animate-in fade-in slide-in-from-bottom-2 duration-200">
          <button
            onClick={() => setShowTooltip(false)}
            className="absolute top-2 right-2 text-muted-foreground hover:text-foreground transition-colors"
            aria-label="Cerrar mensaje"
          >
            <X className="w-4 h-4" />
          </button>
          <p className="text-xs font-bold uppercase tracking-widest text-green-400 mb-1">
            WhatsApp
          </p>
          <p className="text-sm text-foreground font-semibold leading-snug">
            Chateá con nosotros ahora
          </p>
          <p className="text-xs text-muted-foreground mt-1">Respondemos al instante, 24hs.</p>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 flex items-center justify-center gap-2 w-full py-2 rounded-lg bg-green-500 hover:bg-green-400 text-white text-sm font-bold transition-colors duration-200"
            aria-label="Abrir chat de WhatsApp"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            Iniciar chat
          </a>
        </div>
      )}

      {/* Floating button */}
      <button
        onClick={() => setShowTooltip(!showTooltip)}
        className="relative w-14 h-14 rounded-full bg-green-500 hover:bg-green-400 text-white flex items-center justify-center shadow-lg transition-all duration-300 hover:scale-110"
        style={{
          boxShadow: '0 0 20px rgba(34, 197, 94, 0.5), 0 4px 20px rgba(0,0,0,0.4)',
        }}
        aria-label="Contactar por WhatsApp"
      >
        {/* Ping animation */}
        <span className="absolute inset-0 rounded-full bg-green-500 animate-ping opacity-30 pointer-events-none" />
        <MessageCircle className="w-7 h-7 relative z-10" aria-hidden="true" />
      </button>
    </div>
  )
}


