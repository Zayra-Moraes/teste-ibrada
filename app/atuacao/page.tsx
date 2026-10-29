import type { Metadata } from 'next'
import Image from 'next/image'
import { PageIntro } from '@/components/page-intro'
import { TriageButton } from '@/components/triage/triage-button'

export const metadata: Metadata = {
  title: 'Atuação & Projetos',
  description: 'Regularização fundiária, agroecologia, inclusão socioprodutiva e ecoturismo de base comunitária.',
}

const areas = [
  {
    title: 'Regularização fundiária e ambiental',
    image: '/images/agricultores.png',
    alt: 'Família agricultora em frente à sua propriedade no Cerrado',
    text: 'Orientamos famílias e associações para conseguir o título da terra, fazer o Cadastro Ambiental Rural (CAR) e elaborar planos de uso do imóvel.',
    items: ['Assessoria jurídica gratuita', 'CAR e PRA', 'Planos de uso e manejo'],
  },
  {
    title: 'Agroecologia e inclusão socioprodutiva',
    image: '/images/vivencia-quilombola.png',
    alt: 'Comunidade quilombola reunida em atividade produtiva',
    text: 'Apoiamos assentamentos, quilombos e pequenos produtores a produzir de forma sustentável e a vender melhor o que produzem.',
    items: ['Oficinas de agroecologia', 'Organização de cooperativas', 'Acesso a mercados'],
  },
  {
    title: 'Ecoturismo de base comunitária',
    image: '/images/trilha-cachoeira.png',
    alt: 'Trilha ecológica com cachoeira no Cerrado',
    text: 'Estruturamos roteiros conduzidos pelas próprias comunidades, gerando renda local e valorizando a natureza preservada.',
    items: ['Formação de condutores locais', 'Roteiros no Cerrado e Amazônia', 'Turismo responsável'],
  },
]

export default function AtuacaoPage() {
  return (
    <>
      <PageIntro
        eyebrow="Atuação & projetos"
        title="Três frentes, um mesmo território"
        description="Atuamos no Distrito Federal, no Cerrado e na Amazônia, sempre junto das comunidades locais."
      />
      <div className="mx-auto flex max-w-7xl flex-col gap-16 px-4 py-16 sm:px-6">
        {areas.map((a, i) => (
          <article key={a.title} className="grid items-center gap-8 md:grid-cols-2">
            <div className={`relative aspect-[4/3] overflow-hidden rounded-2xl ${i % 2 ? 'md:order-2' : ''}`}>
              <Image src={a.image} alt={a.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
            </div>
            <div className="flex flex-col gap-4">
              <h2 className="text-3xl font-semibold">{a.title}</h2>
              <p className="text-lg leading-relaxed text-muted-foreground">{a.text}</p>
              <ul className="flex flex-wrap gap-2">
                {a.items.map((it) => (
                  <li key={it} className="rounded-full bg-secondary px-3 py-1 text-sm font-medium">
                    {it}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
        <div className="flex flex-col items-center gap-4 rounded-2xl bg-primary p-10 text-center text-primary-foreground">
          <h2 className="text-2xl font-semibold">É agricultor ou faz parte de uma comunidade tradicional?</h2>
          <p className="max-w-xl text-primary-foreground/80">Fale com nossa equipe técnica e jurídica pelo WhatsApp.</p>
          <TriageButton profile="agricultor" size="lg" className="h-12 bg-accent px-6 text-base text-accent-foreground hover:bg-accent/90">
            Pedir orientação
          </TriageButton>
        </div>
      </div>
    </>
  )
}
