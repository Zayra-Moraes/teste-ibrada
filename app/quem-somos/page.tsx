import type { Metadata } from 'next'
import { FileText, Landmark, Target, Users } from 'lucide-react'
import { PageIntro, SectionHeading } from '@/components/page-intro'
import { site } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Quem Somos',
  description: 'História, missão, diretoria e transparência do IBRADA – Instituto Brasileiro de Direito Ambiental.',
}

const values = [
  { icon: Target, title: 'Missão', text: 'Garantir que comunidades rurais e povos tradicionais tenham acesso à terra, aos direitos ambientais e a uma renda sustentável.' },
  { icon: Users, title: 'Visão', text: 'Um Cerrado e uma Amazônia de pé, cuidados pelas pessoas que vivem neles, com segurança jurídica e dignidade.' },
  { icon: Landmark, title: 'Valores', text: 'Escuta das comunidades, transparência, rigor técnico e respeito aos saberes tradicionais.' },
]

const board = [
  { name: 'Diretoria Executiva', role: 'Coordenação geral e representação institucional' },
  { name: 'Diretoria Jurídica', role: 'Regularização fundiária e assessoria ambiental' },
  { name: 'Diretoria de Projetos', role: 'Agroecologia, ecoturismo e inclusão produtiva' },
  { name: 'Conselho Fiscal', role: 'Fiscalização das contas e prestação de contas' },
]

const documents = ['Estatuto Social', 'Certificado de OSCIP', 'Relatório Anual de Atividades', 'Demonstrativos Financeiros']

export default function QuemSomosPage() {
  return (
    <>
      <PageIntro
        eyebrow="Quem somos"
        title="Direito ambiental a serviço de quem vive da terra"
        description={`O ${site.fullName} nasceu em Brasília para aproximar o conhecimento jurídico e técnico das comunidades que mais precisam dele.`}
      />

      <section className="mx-auto grid max-w-7xl gap-6 px-4 py-16 sm:px-6 md:grid-cols-3">
        {values.map(({ icon: Icon, title, text }) => (
          <article key={title} className="flex flex-col gap-3 rounded-2xl border bg-card p-6">
            <Icon className="size-7 text-primary" />
            <h2 className="text-xl font-semibold">{title}</h2>
            <p className="leading-relaxed text-muted-foreground">{text}</p>
          </article>
        ))}
      </section>

      <section className="bg-secondary/50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading eyebrow="Governança" title="Diretoria e conselho" className="mb-8" />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {board.map((b) => (
              <li key={b.name} className="rounded-2xl bg-card p-5 ring-1 ring-border">
                <p className="font-semibold">{b.name}</p>
                <p className="mt-1 text-sm text-muted-foreground">{b.role}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="transparencia" className="mx-auto max-w-7xl scroll-mt-20 px-4 py-16 sm:px-6">
        <SectionHeading
          eyebrow="Transparência"
          title="Prestação de contas aberta"
          description="Publicamos nossos documentos para que doadores, parceiros e comunidades acompanhem o uso de cada recurso."
          className="mb-8"
        />
        <ul className="grid gap-3 sm:grid-cols-2">
          {documents.map((d) => (
            <li key={d} className="flex items-center gap-3 rounded-xl border bg-card p-4">
              <FileText className="size-5 text-earth" />
              <span className="font-medium">{d}</span>
              <span className="ml-auto text-xs text-muted-foreground">Em breve</span>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-muted-foreground">
          {site.legalName} · CNPJ {site.cnpj}
        </p>
      </section>
    </>
  )
}
