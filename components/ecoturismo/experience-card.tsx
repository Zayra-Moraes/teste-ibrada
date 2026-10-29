import Image from 'next/image'
import Link from 'next/link'
import { CalendarDays, Clock, MapPin, Users } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { type Experience, formatDate, formatPrice } from '@/lib/data'

const difficultyStyle: Record<Experience['difficulty'], string> = {
  Leve: 'bg-[oklch(0.92_0.06_150)] text-[oklch(0.32_0.07_150)]',
  Moderada: 'bg-[oklch(0.93_0.07_80)] text-[oklch(0.4_0.08_60)]',
  Intensa: 'bg-[oklch(0.92_0.06_40)] text-[oklch(0.42_0.12_35)]',
}

export function DifficultyBadge({ difficulty }: { difficulty: Experience['difficulty'] }) {
  return <Badge className={`border-0 ${difficultyStyle[difficulty]}`}>Dificuldade {difficulty.toLowerCase()}</Badge>
}

export function ExperienceCard({ experience }: { experience: Experience }) {
  const lowSpots = experience.spotsLeft <= 5
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl bg-card ring-1 ring-border transition-shadow hover:shadow-xl">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={experience.image || '/placeholder.svg'}
          alt={`Vivência ${experience.title}`}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute top-3 left-3 rounded-full bg-card/95 px-3 py-1 text-xs font-medium text-foreground">
          {experience.biome}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-4 p-5">
        <div className="flex flex-col gap-1.5">
          <p className="text-sm font-medium text-earth">{experience.community}</p>
          <h3 className="text-xl leading-snug font-semibold">
            <Link href={`/ecoturismo/${experience.slug}`} className="after:absolute after:inset-0 focus-visible:outline-none">
              {experience.title}
            </Link>
          </h3>
        </div>
        <ul className="grid grid-cols-2 gap-2 text-sm text-muted-foreground">
          <li className="flex items-center gap-1.5">
            <MapPin className="size-4 text-primary" />
            {experience.location}
          </li>
          <li className="flex items-center gap-1.5">
            <Clock className="size-4 text-primary" />
            {experience.duration}
          </li>
          <li className="flex items-center gap-1.5">
            <CalendarDays className="size-4 text-primary" />
            {formatDate(experience.dates[0])}
          </li>
          <li className={`flex items-center gap-1.5 ${lowSpots ? 'font-medium text-earth' : ''}`}>
            <Users className="size-4 text-primary" />
            {experience.spotsLeft} vagas
          </li>
        </ul>
        <div className="mt-auto flex items-center justify-between gap-3 border-t pt-4">
          <DifficultyBadge difficulty={experience.difficulty} />
          <p className="text-right">
            <span className="block text-xs text-muted-foreground">a partir de</span>
            <span className="font-serif text-xl font-semibold text-primary">{formatPrice(experience.price)}</span>
          </p>
        </div>
        <span
          aria-hidden="true"
          className="flex h-11 items-center justify-center rounded-lg bg-primary text-sm font-semibold text-primary-foreground transition-colors group-hover:bg-accent group-hover:text-accent-foreground"
        >
          Ver Experiência & Reservar
        </span>
      </div>
    </article>
  )
}
