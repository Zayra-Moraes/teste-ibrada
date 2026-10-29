import type { Metadata } from 'next'
import { PageIntro } from '@/components/page-intro'
import { VolunteerForm } from '@/components/voluntariado/volunteer-form'
import { opportunities } from '@/lib/data'

export const metadata: Metadata = {
  title: 'Cadastro de Voluntário',
  description: 'Cadastre-se como voluntário do IBRADA.',
}

export default async function CadastroPage({ searchParams }: { searchParams: Promise<{ vaga?: string }> }) {
  const { vaga } = await searchParams
  const opportunity = opportunities.find((o) => o.slug === vaga)

  return (
    <>
      <PageIntro
        eyebrow="Cadastro de voluntário"
        title={opportunity ? `Candidatura: ${opportunity.title}` : 'Faça parte do banco de voluntários'}
        description="Leva poucos minutos. Nossa equipe analisa seu perfil e entra em contato em até 5 dias úteis."
      />
      <section className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <VolunteerForm opportunity={opportunity ? { slug: opportunity.slug, title: opportunity.title, area: opportunity.area } : undefined} />
      </section>
    </>
  )
}
