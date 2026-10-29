import type { Metadata } from 'next'
import { HeartHandshake, Leaf, Recycle } from 'lucide-react'
import { PageIntro } from '@/components/page-intro'
import { ExperienceCard } from '@/components/ecoturismo/experience-card'
import { experiences } from '@/lib/data'

export const metadata: Metadata = {
  title: 'Ecoturismo Comunitário',
  description: 'Vivências no Cerrado e na Amazônia conduzidas por comunidades locais. Reserve sua trilha ecológica.',
}

const principles = [
  { icon: HeartHandshake, title: 'Renda para a comunidade', text: 'A maior parte do valor fica com as famílias anfitriãs.' },
  { icon: Leaf, title: 'Conservação na prática', text: 'Parte de cada reserva financia a recuperação de áreas.' },
  { icon: Recycle, title: 'Grupos pequenos', text: 'Limitamos as vagas para reduzir o impacto no território.' },
]

export default function EcoturismoPage() {
  return (
    <>
      <PageIntro
        eyebrow="Ecoturismo comunitário"
        title="Vivências no Cerrado e na Amazônia"
        description="Trilhas, saberes e sabores guiados por quem vive no território. Escolha sua vivência, veja o roteiro completo e reserve em poucos passos."
      >
        <ul className="mt-4 grid gap-4 sm:grid-cols-3">
          {principles.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex gap-3">
              <Icon className="mt-0.5 size-5 shrink-0 text-primary" />
              <div>
                <p className="font-medium">{title}</p>
                <p className="text-sm text-muted-foreground">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </PageIntro>
      <section aria-label="Vivências disponíveis" className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {experiences.map((e) => (
            <ExperienceCard key={e.slug} experience={e} />
          ))}
        </div>
      </section>
    </>
  )
}
