import { CircleCheck, Target } from 'lucide-react'
import { impactMetrics } from '@/lib/data'
import { cn } from '@/lib/utils'

export function ImpactPanel() {
  const achieved = impactMetrics.filter((m) => m.type === 'alcancado')
  const planned = impactMetrics.filter((m) => m.type === 'pretendido')

  return (
    <section aria-labelledby="impacto-titulo" className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <div className="mb-12 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div className="flex max-w-2xl flex-col gap-3">
            <p className="text-xs font-semibold tracking-[0.18em] text-accent uppercase">Painel de impacto</p>
            <h2 id="impacto-titulo" className="text-3xl leading-tight font-semibold md:text-4xl">
              Resultados que já alcançamos e onde queremos chegar.
            </h2>
          </div>
          <p className="max-w-sm text-sm text-primary-foreground/75">
            Dados consolidados nos relatórios anuais. Consulte a prestação de contas na página de transparência.
          </p>
        </div>

        <div className="grid gap-10 lg:grid-cols-2">
          <MetricGroup
            title="Impacto alcançado"
            icon={<CircleCheck className="size-4" />}
            metrics={achieved}
            variant="achieved"
          />
          <MetricGroup title="Impacto pretendido" icon={<Target className="size-4" />} metrics={planned} variant="planned" />
        </div>
      </div>
    </section>
  )
}

function MetricGroup({
  title,
  icon,
  metrics,
  variant,
}: {
  title: string
  icon: React.ReactNode
  metrics: typeof impactMetrics
  variant: 'achieved' | 'planned'
}) {
  return (
    <div>
      <h3 className="mb-4 flex items-center gap-2 font-sans text-sm font-semibold tracking-wide uppercase">
        {icon}
        {title}
      </h3>
      <dl className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
        {metrics.map((m) => (
          <div
            key={m.label}
            className={cn(
              'flex flex-col gap-1 rounded-xl p-5',
              variant === 'achieved'
                ? 'bg-primary-foreground/10'
                : 'border border-dashed border-primary-foreground/35',
            )}
          >
            <dt className="order-2 text-sm leading-snug text-primary-foreground/85">{m.label}</dt>
            <dd className="order-1 font-serif text-4xl font-semibold">{m.value}</dd>
            <dd className="order-3 text-xs text-accent">{m.detail}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
