import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, Check, Clock, FolderHeart, MapPin, Monitor } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { buttonVariants } from '@/components/ui/button'
import { opportunities } from '@/lib/data'
import { cn } from '@/lib/utils'

export function generateStaticParams() {
  return opportunities.map((o) => ({ slug: o.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const o = opportunities.find((x) => x.slug === slug)
  return o ? { title: `Voluntariado: ${o.title}`, description: o.projectDescription } : {}
}

export default async function OpportunityPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const o = opportunities.find((x) => x.slug === slug)
  if (!o) notFound()

  const facts = [
    { icon: FolderHeart, label: 'Projeto', value: o.project },
    { icon: Monitor, label: 'Formato', value: o.format },
    { icon: Clock, label: 'Carga horária', value: `${o.hours} · ${o.duration}` },
    { icon: MapPin, label: 'Local', value: o.location },
  ]

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <Link href="/voluntariado" className="mb-8 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="size-4" />
        Todas as oportunidades
      </Link>

      <div className="grid gap-12 lg:grid-cols-[1fr_22rem]">
        <div className="flex flex-col gap-10">
          <header className="flex flex-col gap-4">
            <div className="flex gap-2">
              <Badge variant="secondary">{o.area}</Badge>
              <Badge variant="outline">{o.format}</Badge>
            </div>
            <h1 className="text-3xl leading-tight font-semibold md:text-5xl">{o.title}</h1>
          </header>

          <section className="rounded-2xl bg-secondary/70 p-6">
            <h2 className="mb-2 font-sans text-sm font-semibold tracking-wide text-earth uppercase">
              Projeto beneficiado: {o.project}
            </h2>
            <p className="text-lg leading-relaxed">{o.projectDescription}</p>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-semibold">O que você vai fazer</h2>
            <ul className="flex flex-col gap-3">
              {o.tasks.map((t) => (
                <li key={t} className="flex gap-3">
                  <Check className="mt-0.5 size-5 shrink-0 text-primary" />
                  {t}
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-semibold">Requisitos</h2>
            <ul className="flex flex-col gap-3">
              {o.requirements.map((r) => (
                <li key={r} className="flex gap-3">
                  <span className="mt-2 size-2 shrink-0 rounded-full bg-earth" />
                  {r}
                </li>
              ))}
            </ul>
          </section>
        </div>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="flex flex-col gap-5 rounded-2xl bg-card p-6 shadow-xl ring-1 ring-border">
            <dl className="flex flex-col gap-4">
              {facts.map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex gap-3">
                  <Icon className="mt-0.5 size-5 shrink-0 text-primary" />
                  <div>
                    <dt className="text-xs text-muted-foreground">{label}</dt>
                    <dd className="font-medium">{value}</dd>
                  </div>
                </div>
              ))}
            </dl>
            <Link
              href={`/voluntariado/cadastro?vaga=${o.slug}`}
              className={cn(buttonVariants({ size: 'lg' }), 'h-12 bg-accent text-base text-accent-foreground hover:bg-accent/90')}
            >
              Candidatar-se
            </Link>
          </div>
        </aside>
      </div>
    </div>
  )
}
