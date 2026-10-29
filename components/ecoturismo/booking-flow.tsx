'use client'

import { useState } from 'react'
import { ArrowLeft, CalendarCheck, CheckCircle2, Minus, Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { WhatsAppIcon } from '@/components/brand-icons'
import { type Experience, formatDate, formatPrice } from '@/lib/data'
import { buildWhatsAppLink } from '@/lib/site'
import { cn } from '@/lib/utils'

type Step = 'escolha' | 'dados' | 'resumo' | 'confirmado'
const MAX_PER_BOOKING = 6

export function BookingFlow({ experience }: { experience: Experience }) {
  const [step, setStep] = useState<Step>('escolha')
  const [date, setDate] = useState(experience.dates[0])
  const [count, setCount] = useState(1)
  const [names, setNames] = useState<string[]>([''])
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [agreed, setAgreed] = useState(false)
  const [error, setError] = useState('')
  const [code] = useState(() => `IBR-${Math.random().toString(36).slice(2, 7).toUpperCase()}`)

  const maxCount = Math.min(experience.spotsLeft, MAX_PER_BOOKING)
  const total = experience.price * count

  function updateCount(next: number) {
    const clamped = Math.max(1, Math.min(maxCount, next))
    setCount(clamped)
    setNames((prev) => Array.from({ length: clamped }, (_, i) => prev[i] ?? ''))
  }

  function submitData(e: React.FormEvent) {
    e.preventDefault()
    if (names.some((n) => n.trim().length < 3)) return setError('Preencha o nome completo de todos os participantes.')
    if (phone.replace(/\D/g, '').length < 10) return setError('Informe um telefone com DDD.')
    if (!agreed) return setError('Para continuar, aceite as regras de conservação.')
    setError('')
    setStep('resumo')
  }

  const whatsappMessage = `Olá, IBRADA! Fiz a pré-reserva ${code} da vivência "${experience.title}" para ${formatDate(date)}, com ${count} participante(s). Gostaria de confirmar o pagamento.`

  return (
    <div className="overflow-hidden rounded-2xl bg-card shadow-xl ring-1 ring-border">
      <div className="border-b bg-secondary/60 p-5">
        <p className="text-xs text-muted-foreground">a partir de</p>
        <p className="font-serif text-3xl font-semibold text-primary">
          {formatPrice(experience.price)}
          <span className="font-sans text-sm font-normal text-muted-foreground"> / pessoa</span>
        </p>
        <p className={cn('mt-1 text-sm', experience.spotsLeft <= 5 ? 'font-medium text-earth' : 'text-muted-foreground')}>
          {experience.spotsLeft} de {experience.totalSpots} vagas disponíveis
        </p>
      </div>

      <div className="p-5" aria-live="polite">
        {step === 'escolha' && (
          <div className="flex flex-col gap-5">
            <fieldset>
              <legend className="mb-2 text-sm font-medium">Escolha a data</legend>
              <div className="flex flex-col gap-2">
                {experience.dates.map((d) => (
                  <label
                    key={d}
                    className={cn(
                      'flex cursor-pointer items-center gap-3 rounded-lg border p-3 text-sm transition-colors has-focus-visible:ring-3 has-focus-visible:ring-ring/40',
                      date === d ? 'border-primary bg-secondary/60' : 'hover:bg-muted',
                    )}
                  >
                    <input
                      type="radio"
                      name="data"
                      value={d}
                      checked={date === d}
                      onChange={() => setDate(d)}
                      className="size-4 accent-[var(--primary)]"
                    />
                    <CalendarCheck className="size-4 text-primary" />
                    <span className="font-medium capitalize">{formatDate(d)}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <div>
              <p id="participantes-label" className="mb-2 text-sm font-medium">
                Número de participantes
              </p>
              <div className="flex items-center gap-3" role="group" aria-labelledby="participantes-label">
                <Button
                  variant="outline"
                  size="icon-lg"
                  className="size-11"
                  onClick={() => updateCount(count - 1)}
                  disabled={count <= 1}
                  aria-label="Remover participante"
                >
                  <Minus />
                </Button>
                <output className="w-10 text-center font-serif text-2xl font-semibold" aria-live="polite">
                  {count}
                </output>
                <Button
                  variant="outline"
                  size="icon-lg"
                  className="size-11"
                  onClick={() => updateCount(count + 1)}
                  disabled={count >= maxCount}
                  aria-label="Adicionar participante"
                >
                  <Plus />
                </Button>
              </div>
              <p className="mt-2 text-xs text-muted-foreground">Máximo de {maxCount} pessoas por reserva.</p>
            </div>

            <div className="flex items-center justify-between border-t pt-4">
              <span className="text-sm text-muted-foreground">Total</span>
              <span className="font-serif text-2xl font-semibold">{formatPrice(total)}</span>
            </div>
            <Button size="lg" className="h-12 bg-accent text-base text-accent-foreground hover:bg-accent/90" onClick={() => setStep('dados')}>
              Reservar vagas
            </Button>
          </div>
        )}

        {step === 'dados' && (
          <form onSubmit={submitData} className="flex flex-col gap-4" noValidate>
            <BackButton onClick={() => setStep('escolha')} />
            <h3 className="font-sans text-base font-semibold">Dados dos participantes</h3>
            {names.map((n, i) => (
              <div key={i} className="flex flex-col gap-1.5">
                <Label htmlFor={`participante-${i}`}>
                  {i === 0 ? 'Nome completo (responsável)' : `Participante ${i + 1}`}
                </Label>
                <Input
                  id={`participante-${i}`}
                  value={n}
                  onChange={(e) => setNames((prev) => prev.map((v, j) => (j === i ? e.target.value : v)))}
                  autoComplete={i === 0 ? 'name' : 'off'}
                  className="h-11 text-base"
                  required
                />
              </div>
            ))}
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="telefone">Telefone / WhatsApp</Label>
              <Input
                id="telefone"
                type="tel"
                inputMode="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="(61) 99999-0000"
                autoComplete="tel"
                className="h-11 text-base"
                required
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="email">E-mail (opcional)</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                className="h-11 text-base"
              />
            </div>
            <label className="flex items-start gap-3 rounded-lg bg-muted p-3 text-sm">
              <Checkbox checked={agreed} onCheckedChange={(v) => setAgreed(Boolean(v))} className="mt-0.5" />
              <span>Li e aceito as regras de conservação e o roteiro desta vivência.</span>
            </label>
            {error && (
              <p role="alert" className="text-sm text-destructive">
                {error}
              </p>
            )}
            <Button type="submit" size="lg" className="h-12 text-base">
              Revisar reserva
            </Button>
          </form>
        )}

        {step === 'resumo' && (
          <div className="flex flex-col gap-4">
            <BackButton onClick={() => setStep('dados')} />
            <h3 className="font-sans text-base font-semibold">Resumo da reserva</h3>
            <dl className="flex flex-col gap-3 rounded-lg bg-muted p-4 text-sm">
              <SummaryRow label="Vivência" value={experience.title} />
              <SummaryRow label="Data" value={formatDate(date)} />
              <SummaryRow label="Participantes" value={names.join(', ')} />
              <SummaryRow label="Contato" value={phone} />
              <div className="flex justify-between border-t pt-3">
                <dt className="font-medium">Total</dt>
                <dd className="font-serif text-xl font-semibold text-primary">{formatPrice(total)}</dd>
              </div>
            </dl>
            <p className="text-xs text-muted-foreground">
              A vaga fica garantida por 48h. Nossa equipe envia as instruções de pagamento pelo WhatsApp.
            </p>
            <Button
              size="lg"
              className="h-12 bg-accent text-base text-accent-foreground hover:bg-accent/90"
              onClick={() => setStep('confirmado')}
            >
              Confirmar pré-reserva
            </Button>
          </div>
        )}

        {step === 'confirmado' && (
          <div className="flex flex-col items-center gap-4 py-2 text-center">
            <CheckCircle2 className="size-14 text-primary" />
            <div>
              <h3 className="font-serif text-xl font-semibold">Pré-reserva feita!</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Código <strong className="text-foreground">{code}</strong> · {formatDate(date)} · {count}{' '}
                {count === 1 ? 'pessoa' : 'pessoas'}
              </p>
            </div>
            <p className="text-sm text-muted-foreground">
              Envie o código no WhatsApp para receber as instruções de pagamento e o que levar.
            </p>
            <a
              href={buildWhatsAppLink(whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-whatsapp px-5 font-semibold text-whatsapp-foreground transition-colors hover:bg-whatsapp/90"
            >
              <WhatsAppIcon />
              Confirmar no WhatsApp
            </a>
          </div>
        )}
      </div>
    </div>
  )
}

function BackButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex w-fit items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
    >
      <ArrowLeft className="size-4" />
      Voltar
    </button>
  )
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-4">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="text-right font-medium">{value}</dd>
    </div>
  )
}
