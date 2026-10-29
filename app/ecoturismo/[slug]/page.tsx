import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, Check, Clock, HeartHandshake, MapPin, ShieldAlert, UserRound } from 'lucide-react'
import { DifficultyBadge } from '@/components/ecoturismo/experience-card'
import { BookingFlow } from '@/components/ecoturismo/booking-flow'
import { experiences } from '@/lib/data'

export function generateStaticParams() {
  return experiences.map((e) => ({ slug: e.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const experience = experiences.find((e) => e.slug === slug)
  return experience ? { title: experience.title, description: experience.summary } : {}
}

export default async function ExperiencePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const experience = experiences.find((e) => e.slug === slug)
  if (!experience) notFound()

  return (
    <article>
      <div className="relative h-72 md:h-[26rem]">
        <Image src={experience.image || '/placeholder.svg'} alt={experience.title} fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-[oklch(0.2_0.04_155/0.85)] to-transparent" />
        <div className="absolute inset-x-0 bottom-0 mx-auto max-w-7xl px-4 pb-8 text-white sm:px-6">
          <Link href="/ecoturismo" className="mb-4 inline-flex items-center gap-1.5 text-sm text-white/85 hover:text-white">
            <ArrowLeft className="size-4" />
            Todas as vivências
          </Link>
          <p className="text-sm font-medium text-white/85">{experience.community}</p>
          <h1 className="text-3xl leading-tight font-semibold md:text-5xl">{experience.title}</h1>
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-12 sm:px-6 lg:grid-cols-[1fr_24rem]">
        <div className="flex flex-col gap-12">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <MapPin className="size-4 text-primary" />
              {experience.location}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="size-4 text-primary" />
              {experience.duration}
            </span>
            <DifficultyBadge difficulty={experience.difficulty} />
          </div>

          <p className="text-lg leading-relaxed">{experience.summary}</p>

          <section className="flex gap-4 rounded-2xl bg-secondary/70 p-6">
            <HeartHandshake className="size-6 shrink-0 text-earth" />
            <div>
              <h2 className="mb-1 font-sans text-base font-semibold">Impacto na comunidade</h2>
              <p className="text-sm leading-relaxed text-muted-foreground">{experience.communityImpact}</p>
            </div>
          </section>

          <section>
            <h2 className="mb-5 text-2xl font-semibold">Roteiro</h2>
            <ol className="relative flex flex-col gap-5 border-l-2 border-border pl-6">
              {experience.itinerary.map((step) => (
                <li key={step.time} className="relative">
                  <span className="absolute top-1.5 -left-[31px] size-3 rounded-full bg-primary ring-4 ring-background" />
                  <p className="text-sm font-semibold text-primary">{step.time}</p>
                  <p>{step.activity}</p>
                </li>
              ))}
            </ol>
          </section>

          <section className="grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border p-6">
              <h2 className="mb-4 font-sans text-base font-semibold">O que está incluso</h2>
              <ul className="flex flex-col gap-2 text-sm">
                {experience.includes.map((item) => (
                  <li key={item} className="flex gap-2">
                    <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-earth/30 bg-earth/5 p-6">
              <h2 className="mb-4 flex items-center gap-2 font-sans text-base font-semibold">
                <ShieldAlert className="size-4 text-earth" />
                Regras de conservação
              </h2>
              <ul className="flex flex-col gap-2 text-sm">
                {experience.conservation.map((rule) => (
                  <li key={rule} className="flex gap-2">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-earth" />
                    {rule}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section className="flex items-center gap-4 rounded-2xl border p-6">
            <span className="flex size-14 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
              <UserRound className="size-6" />
            </span>
            <div>
              <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">Seu guia local</p>
              <p className="font-serif text-lg font-semibold">{experience.guide.name}</p>
              <p className="text-sm text-muted-foreground">{experience.guide.role}</p>
            </div>
          </section>
        </div>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <BookingFlow experience={experience} />
        </aside>
      </div>
    </article>
  )
}
