import type { Metadata } from 'next'
import { UserRound } from 'lucide-react'
import { TriageButton } from '@/components/triage/triage-button'

export const metadata: Metadata = {
  title: 'Minha Conta',
  description: 'Área do usuário do IBRADA.',
}

export default function MinhaContaPage() {
  return (
    <section className="mx-auto flex max-w-xl flex-col items-center gap-5 px-4 py-24 text-center">
      <span className="flex size-16 items-center justify-center rounded-full bg-secondary">
        <UserRound className="size-8 text-primary" />
      </span>
      <h1 className="text-3xl font-semibold">Área do usuário em construção</h1>
      <p className="leading-relaxed text-muted-foreground">
        Em breve você poderá acompanhar suas reservas e candidaturas por aqui. Enquanto isso, nossa equipe atende pelo
        WhatsApp.
      </p>
      <TriageButton size="lg" className="h-12 px-6 text-base">
        Falar com a equipe
      </TriageButton>
    </section>
  )
}
