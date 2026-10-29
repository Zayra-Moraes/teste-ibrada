'use client'

import { WhatsAppIcon } from '@/components/brand-icons'
import { cn } from '@/lib/utils'

export function WhatsAppFab({ onClick, hidden }: { onClick: () => void; hidden?: boolean }) {
  return (
    <div
      className={cn(
        'fixed right-4 bottom-4 z-40 flex items-center gap-3 transition-all duration-200 sm:right-6 sm:bottom-6',
        hidden && 'pointer-events-none translate-y-4 opacity-0',
      )}
    >
      <span
        aria-hidden="true"
        className="hidden rounded-full bg-card px-4 py-2 text-sm font-medium text-foreground shadow-lg ring-1 ring-border sm:block"
      >
        Precisa de ajuda? <span className="text-primary">Fale conosco</span>
      </span>
      <button
        type="button"
        onClick={onClick}
        aria-label="Fale conosco pelo WhatsApp – abrir atendimento guiado"
        className="group relative flex size-14 items-center justify-center rounded-full bg-whatsapp text-white shadow-xl shadow-black/15 transition-transform hover:scale-105 focus-visible:ring-4 focus-visible:ring-whatsapp/40 focus-visible:outline-none sm:size-16"
      >
        <span className="absolute inset-0 animate-ping rounded-full bg-whatsapp opacity-25 motion-reduce:hidden" />
        <WhatsAppIcon className="relative size-7 sm:size-8" />
      </button>
    </div>
  )
}
