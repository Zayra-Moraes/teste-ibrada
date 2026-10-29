'use client'

import Link from 'next/link'
import { useState } from 'react'
import { CheckCircle2 } from 'lucide-react'
import { Button, buttonVariants } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { volunteerAreas, type VolunteerArea } from '@/lib/data'
import { cn } from '@/lib/utils'

const availabilityOptions = ['Manhãs', 'Tardes', 'Noites', 'Fins de semana', 'Remoto flexível']

export function VolunteerForm({ opportunity }: { opportunity?: { slug: string; title: string; area: VolunteerArea } }) {
  const [areas, setAreas] = useState<VolunteerArea[]>(opportunity ? [opportunity.area] : [])
  const [availability, setAvailability] = useState<string[]>([])
  const [consent, setConsent] = useState(false)
  const [error, setError] = useState('')
  const [sent, setSent] = useState(false)

  const toggle = <T,>(list: T[], value: T) => (list.includes(value) ? list.filter((v) => v !== value) : [...list, value])

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    if (!form.checkValidity()) {
      form.reportValidity()
      return
    }
    if (areas.length === 0) return setError('Escolha pelo menos uma área de interesse.')
    if (availability.length === 0) return setError('Informe sua disponibilidade.')
    if (!consent) return setError('É preciso aceitar o termo de consentimento para enviar.')
    setError('')
    setSent(true)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  if (sent) {
    return (
      <div className="flex flex-col items-center gap-4 rounded-2xl border bg-card p-10 text-center">
        <CheckCircle2 className="size-14 text-primary" />
        <h2 className="text-2xl font-semibold">Cadastro recebido!</h2>
        <p className="max-w-md text-muted-foreground">
          Obrigado por querer fazer parte. Vamos analisar seu perfil e entrar em contato pelo e-mail ou telefone informado.
        </p>
        <Link href="/voluntariado" className={cn(buttonVariants({ variant: 'outline', size: 'lg' }), 'h-11 px-5')}>
          Ver outras oportunidades
        </Link>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-10" noValidate>
      {opportunity && (
        <p className="rounded-lg bg-secondary/70 px-4 py-3 text-sm">
          Vaga escolhida: <strong>{opportunity.title}</strong>
        </p>
      )}

      <fieldset className="flex flex-col gap-5">
        <legend className="mb-4 text-xl font-semibold">1. Dados pessoais</legend>
        <Field id="nome" label="Nome completo" autoComplete="name" required />
        <div className="grid gap-5 sm:grid-cols-2">
          <Field id="email" label="E-mail" type="email" autoComplete="email" required />
          <Field id="telefone" label="Telefone / WhatsApp" type="tel" autoComplete="tel" placeholder="(61) 99999-0000" required />
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field id="cidade" label="Cidade / UF" autoComplete="address-level2" required />
          <Field id="formacao" label="Formação ou profissão" placeholder="Ex.: estudante de Biologia" />
        </div>
      </fieldset>

      <fieldset className="flex flex-col gap-4">
        <legend className="mb-4 text-xl font-semibold">2. Área de interesse</legend>
        <div className="grid gap-3 sm:grid-cols-2">
          {volunteerAreas.map((a) => (
            <label key={a} className="flex cursor-pointer items-center gap-3 rounded-lg border bg-card p-4 has-data-checked:border-primary has-data-checked:bg-secondary/60">
              <Checkbox checked={areas.includes(a)} onCheckedChange={() => setAreas((prev) => toggle(prev, a))} />
              <span className="font-medium">{a}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className="flex flex-col gap-2">
        <legend className="mb-4 text-xl font-semibold">3. Habilidades</legend>
        <Label htmlFor="habilidades">Conte o que você sabe fazer ou gostaria de aprender</Label>
        <Textarea id="habilidades" name="habilidades" rows={4} maxLength={800} className="text-base" placeholder="Ex.: edição de vídeo, redação, plantio, idiomas..." />
      </fieldset>

      <fieldset className="flex flex-col gap-4">
        <legend className="mb-4 text-xl font-semibold">4. Disponibilidade</legend>
        <div className="flex flex-wrap gap-2">
          {availabilityOptions.map((opt) => {
            const active = availability.includes(opt)
            return (
              <button
                key={opt}
                type="button"
                aria-pressed={active}
                onClick={() => setAvailability((prev) => toggle(prev, opt))}
                className={cn(
                  'rounded-full border px-4 py-2 text-sm font-medium transition-colors',
                  active ? 'border-primary bg-primary text-primary-foreground' : 'bg-card hover:bg-secondary',
                )}
              >
                {opt}
              </button>
            )
          })}
        </div>
      </fieldset>

      <div className="flex flex-col gap-4 rounded-2xl border bg-muted/60 p-5">
        <label className="flex items-start gap-3 text-sm leading-relaxed">
          <Checkbox checked={consent} onCheckedChange={(v) => setConsent(Boolean(v))} className="mt-0.5" />
          <span>
            Autorizo o IBRADA a guardar e usar meus dados apenas para contato sobre voluntariado, conforme a{' '}
            <Link href="/privacidade" className="font-medium text-primary underline underline-offset-4">
              Política de Privacidade (LGPD)
            </Link>
            . Posso pedir a exclusão dos meus dados a qualquer momento.
          </span>
        </label>
      </div>

      {error && (
        <p role="alert" className="text-sm font-medium text-destructive">
          {error}
        </p>
      )}

      <Button type="submit" size="lg" className="h-12 w-full bg-accent text-base text-accent-foreground hover:bg-accent/90 sm:w-fit sm:px-8">
        Enviar cadastro
      </Button>
    </form>
  )
}

function Field({ id, label, ...props }: { id: string; label: string } & React.ComponentProps<typeof Input>) {
  return (
    <div className="flex flex-col gap-2">
      <Label htmlFor={id}>
        {label}
        {props.required && <span className="text-destructive" aria-hidden="true">*</span>}
      </Label>
      <Input id={id} name={id} className="h-11 text-base" {...props} />
    </div>
  )
}
