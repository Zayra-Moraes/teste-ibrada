'use client'

import Link from 'next/link'
import { useMemo, useState } from 'react'
import { Clock, FolderHeart, MapPin, SearchX } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { opportunities, volunteerAreas, volunteerFormats, type VolunteerArea, type VolunteerFormat } from '@/lib/data'
import { cn } from '@/lib/utils'

function FilterChip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        'rounded-full border px-4 py-2 text-sm font-medium transition-colors focus-visible:ring-3 focus-visible:ring-ring/40 focus-visible:outline-none',
        active ? 'border-primary bg-primary text-primary-foreground' : 'bg-card hover:bg-secondary',
      )}
    >
      {children}
    </button>
  )
}

export function OpportunityList() {
  const [area, setArea] = useState<VolunteerArea | 'Todas'>('Todas')
  const [format, setFormat] = useState<VolunteerFormat | 'Todos'>('Todos')

  const filtered = useMemo(
    () =>
      opportunities.filter(
        (o) => (area === 'Todas' || o.area === area) && (format === 'Todos' || o.format === format),
      ),
    [area, format],
  )

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-4 rounded-2xl border bg-card p-5">
        <fieldset>
          <legend className="mb-2 text-sm font-semibold">Área</legend>
          <div className="flex flex-wrap gap-2">
            {(['Todas', ...volunteerAreas] as const).map((a) => (
              <FilterChip key={a} active={area === a} onClick={() => setArea(a)}>
                {a}
              </FilterChip>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className="mb-2 text-sm font-semibold">Formato</legend>
          <div className="flex flex-wrap gap-2">
            {(['Todos', ...volunteerFormats] as const).map((f) => (
              <FilterChip key={f} active={format === f} onClick={() => setFormat(f)}>
                {f}
              </FilterChip>
            ))}
          </div>
        </fieldset>
      </div>

      <p className="text-sm text-muted-foreground" aria-live="polite">
        {filtered.length} {filtered.length === 1 ? 'oportunidade encontrada' : 'oportunidades encontradas'}
      </p>

      {filtered.length === 0 ? (
        <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed p-12 text-center">
          <SearchX className="size-8 text-muted-foreground" />
          <p className="font-medium">Nenhuma vaga com esses filtros no momento.</p>
          <button
            type="button"
            onClick={() => {
              setArea('Todas')
              setFormat('Todos')
            }}
            className="text-sm font-medium text-primary underline-offset-4 hover:underline"
          >
            Limpar filtros
          </button>
        </div>
      ) : (
        <ul className="grid gap-5 md:grid-cols-2">
          {filtered.map((o) => (
            <li key={o.slug}>
              <article className="group relative flex h-full flex-col gap-4 rounded-2xl border bg-card p-6 transition-shadow hover:shadow-lg">
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary">{o.area}</Badge>
                  <Badge variant="outline">{o.format}</Badge>
                </div>
                <h3 className="text-xl leading-snug font-semibold">
                  <Link href={`/voluntariado/${o.slug}`} className="after:absolute after:inset-0 focus-visible:outline-none">
                    {o.title}
                  </Link>
                </h3>
                <ul className="flex flex-col gap-1.5 text-sm text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <FolderHeart className="size-4 text-primary" />
                    Projeto: <span className="font-medium text-foreground">{o.project}</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Clock className="size-4 text-primary" />
                    {o.hours} · {o.duration}
                  </li>
                  <li className="flex items-center gap-2">
                    <MapPin className="size-4 text-primary" />
                    {o.location}
                  </li>
                </ul>
                <div className="border-t pt-4">
                  <p className="mb-1.5 text-xs font-semibold tracking-wide text-muted-foreground uppercase">Requisitos</p>
                  <ul className="flex flex-col gap-1 text-sm">
                    {o.requirements.map((r) => (
                      <li key={r} className="flex gap-2">
                        <span className="mt-2 size-1.5 shrink-0 rounded-full bg-earth" />
                        {r}
                      </li>
                    ))}
                  </ul>
                </div>
                <span className="mt-auto text-sm font-semibold text-primary group-hover:underline">
                  Ver detalhes e candidatar-se →
                </span>
              </article>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
