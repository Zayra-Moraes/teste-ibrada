import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { SectionHeading } from '@/components/page-intro'
import { ExperienceCard } from '@/components/ecoturismo/experience-card'
import { experiences } from '@/lib/data'

export function ExperiencesPreview() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-28">
      <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <SectionHeading
          eyebrow="Ecoturismo de base comunitária"
          title="Viaje com quem conhece e protege o território."
          description="Cada vivência é conduzida pela própria comunidade. A maior parte do valor fica com as famílias e financia a conservação."
        />
        <Link
          href="/ecoturismo"
          className="inline-flex shrink-0 items-center gap-2 font-medium text-primary underline-offset-4 hover:underline"
        >
          Ver todas as vivências
          <ArrowRight className="size-4" />
        </Link>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {experiences.map((e) => (
          <div key={e.slug} className="relative">
            <ExperienceCard experience={e} />
          </div>
        ))}
      </div>
    </section>
  )
}
