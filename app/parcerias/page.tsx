import type { Metadata } from 'next'
import { BarChart3, Building2, FileCheck2, HandCoins } from 'lucide-react'
import { PageIntro } from '@/components/page-intro'
import { TriageButton } from '@/components/triage/triage-button'

export const metadata: Metadata = {
  title: 'Parcerias',
  description: 'Patrocínio ESG, editais e captação de recursos para projetos socioambientais do IBRADA.',
}

const models = [
  { icon: Building2, title: 'Patrocínio ESG', text: 'Sua empresa financia um projeto e recebe relatórios de impacto para usar em seus indicadores ESG.' },
  { icon: FileCheck2, title: 'Editais e convênios', text: 'Somos OSCIP e estamos aptos a firmar termos de parceria com o poder público e fundações.' },
  { icon: HandCoins, title: 'Apoio técnico', text: 'Doação de horas de profissionais, equipamentos ou serviços para as comunidades atendidas.' },
  { icon: BarChart3, title: 'Prestação de contas', text: 'Cada parceria tem metas claras, acompanhamento e relatório público de resultados.' },
]

export default function ParceriasPage() {
  return (
    <>
      <PageIntro
        eyebrow="Parcerias & financiamento"
        title="Invista em impacto socioambiental mensurável"
        description="Conectamos empresas, fundações e governos a projetos reais no Cerrado e na Amazônia."
      >
        <TriageButton profile="parceria" size="lg" className="mt-2 h-12 w-fit bg-accent px-6 text-base text-accent-foreground hover:bg-accent/90">
          Seja um Parceiro
        </TriageButton>
      </PageIntro>
      <section className="mx-auto grid max-w-7xl gap-6 px-4 py-16 sm:grid-cols-2 sm:px-6">
        {models.map(({ icon: Icon, title, text }) => (
          <article key={title} className="flex flex-col gap-3 rounded-2xl border bg-card p-6">
            <Icon className="size-7 text-primary" />
            <h2 className="text-xl font-semibold">{title}</h2>
            <p className="leading-relaxed text-muted-foreground">{text}</p>
          </article>
        ))}
      </section>
    </>
  )
}
