'use client'

import { useState } from 'react'
import { ArrowLeft, ArrowRight, Check, ChevronRight, ShieldCheck } from 'lucide-react'
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { IbradaMark, WhatsAppIcon } from '@/components/brand-icons'
import { buildWhatsAppLink } from '@/lib/site'
import { cn } from '@/lib/utils'
import { triageProfiles, type ProfileId } from './triage-config'

type Step = 1 | 2 | 3

const stepTitles: Record<Step, string> = {
  1: 'Quem é você?',
  2: 'Conte um pouco mais',
  3: 'Revise sua mensagem',
}

export function TriageDialog({
  open,
  onOpenChange,
  initialProfile,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  initialProfile?: ProfileId
}) {
  const [step, setStep] = useState<Step>(initialProfile ? 2 : 1)
  const [profileId, setProfileId] = useState<ProfileId | undefined>(initialProfile)
  const [name, setName] = useState('')
  const [option, setOption] = useState<string | undefined>()
  const [detail, setDetail] = useState('')
  const [nameError, setNameError] = useState(false)

  const profile = triageProfiles.find((p) => p.id === profileId)
  const message = profile
    ? profile.buildMessage({ name: name || '...', option, detail: detail.trim() || undefined })
    : ''

  function selectProfile(id: ProfileId) {
    if (id !== profileId) {
      setOption(undefined)
      setDetail('')
    }
    setProfileId(id)
    setStep(2)
  }

  function goToPreview(e: React.FormEvent) {
    e.preventDefault()
    if (!name.trim()) {
      setNameError(true)
      return
    }
    setStep(3)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="flex max-h-[calc(100dvh-2rem)] flex-col gap-0 overflow-hidden p-0 sm:max-w-lg">
        <div className="flex items-center gap-3 border-b bg-primary px-5 py-4 text-primary-foreground">
          <IbradaMark className="size-10 shrink-0 [&_rect]:fill-primary-foreground/15" />
          <div className="min-w-0 pr-8">
            <DialogTitle className="font-serif text-lg leading-tight font-semibold">Atendimento IBRADA</DialogTitle>
            <DialogDescription className="text-sm text-primary-foreground/80">
              Como podemos ajudar você hoje?
            </DialogDescription>
          </div>
        </div>

        <div className="flex items-center gap-3 px-5 pt-4" aria-label={`Etapa ${step} de 3: ${stepTitles[step]}`}>
          <ol className="flex flex-1 items-center gap-2" aria-hidden="true">
            {([1, 2, 3] as Step[]).map((s) => (
              <li
                key={s}
                className={cn('h-1.5 flex-1 rounded-full bg-muted transition-colors', s <= step && 'bg-primary')}
              />
            ))}
          </ol>
          <span className="text-xs font-medium text-muted-foreground">Etapa {step} de 3</span>
        </div>

        <div className="flex-1 overflow-y-auto px-5 pt-3 pb-5">
          <h3 className="mb-3 font-sans text-base font-semibold">{stepTitles[step]}</h3>

          {step === 1 && (
            <ul className="flex flex-col gap-2">
              {triageProfiles.map((p) => {
                const Icon = p.icon
                return (
                  <li key={p.id}>
                    <button
                      type="button"
                      onClick={() => selectProfile(p.id)}
                      className={cn(
                        'flex w-full items-center gap-3 rounded-xl border bg-card p-3 text-left transition-colors hover:border-primary/50 hover:bg-secondary/50 focus-visible:ring-3 focus-visible:ring-ring/40 focus-visible:outline-none',
                        p.id === profileId && 'border-primary bg-secondary/60',
                      )}
                    >
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary">
                        <Icon className="size-5" />
                      </span>
                      <span className="flex-1 text-sm leading-snug font-medium">{p.label}</span>
                      <ChevronRight className="size-4 shrink-0 text-muted-foreground" />
                    </button>
                  </li>
                )
              })}
            </ul>
          )}

          {step === 2 && profile && (
            <form id="triage-form" onSubmit={goToPreview} className="flex flex-col gap-5">
              <div className="flex items-center gap-2 rounded-lg bg-secondary/60 px-3 py-2 text-sm">
                <profile.icon className="size-4 text-primary" />
                <span className="font-medium">{profile.short}</span>
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="ml-auto text-xs font-medium text-primary underline-offset-4 hover:underline"
                >
                  Trocar
                </button>
              </div>

              <div className="flex flex-col gap-2">
                <Label htmlFor="triage-name">Seu nome</Label>
                <Input
                  id="triage-name"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value)
                    if (nameError) setNameError(false)
                  }}
                  placeholder="Como podemos te chamar?"
                  autoComplete="name"
                  autoFocus
                  aria-invalid={nameError}
                  aria-describedby={nameError ? 'triage-name-error' : undefined}
                  className="h-11 text-base"
                />
                {nameError && (
                  <p id="triage-name-error" className="text-sm text-destructive">
                    Por favor, escreva seu nome.
                  </p>
                )}
              </div>

              {profile.options && (
                <fieldset className="flex flex-col gap-2">
                  <legend className="mb-2 text-sm font-medium">{profile.optionsLabel}</legend>
                  <div className="flex flex-wrap gap-2">
                    {profile.options.map((o) => {
                      const selected = option === o
                      return (
                        <button
                          key={o}
                          type="button"
                          aria-pressed={selected}
                          onClick={() => setOption(selected ? undefined : o)}
                          className={cn(
                            'inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-sm transition-colors focus-visible:ring-3 focus-visible:ring-ring/40 focus-visible:outline-none',
                            selected
                              ? 'border-primary bg-primary text-primary-foreground'
                              : 'bg-card hover:border-primary/50 hover:bg-secondary/50',
                          )}
                        >
                          {selected && <Check className="size-3.5" />}
                          {o}
                        </button>
                      )
                    })}
                  </div>
                </fieldset>
              )}

              <div className="flex flex-col gap-2">
                <Label htmlFor="triage-detail">{profile.detailLabel}</Label>
                {profile.detailMultiline ? (
                  <Textarea
                    id="triage-detail"
                    value={detail}
                    onChange={(e) => setDetail(e.target.value)}
                    placeholder={profile.detailPlaceholder}
                    rows={3}
                    maxLength={400}
                    className="text-base"
                  />
                ) : (
                  <Input
                    id="triage-detail"
                    value={detail}
                    onChange={(e) => setDetail(e.target.value)}
                    placeholder={profile.detailPlaceholder}
                    maxLength={120}
                    className="h-11 text-base"
                  />
                )}
              </div>
            </form>
          )}

          {step === 3 && profile && (
            <div className="flex flex-col gap-4">
              <p className="text-sm text-muted-foreground">
                Preparamos esta mensagem para você. Ela abrirá no WhatsApp pronta para enviar.
              </p>
              <div className="rounded-2xl bg-[#e7ddd3] p-4">
                <div className="ml-auto max-w-[90%] rounded-xl rounded-tr-sm bg-[#d9fdd3] px-3.5 py-2.5 text-sm leading-relaxed whitespace-pre-line text-[#111b21] shadow-sm">
                  {message.replace(/\*/g, '')}
                  <span className="mt-1 flex items-center justify-end gap-1 text-[11px] text-[#667781]">
                    agora
                    <Check className="size-3" />
                  </span>
                </div>
              </div>
              <p className="flex items-start gap-2 text-xs text-muted-foreground">
                <ShieldCheck className="mt-0.5 size-4 shrink-0 text-primary" />
                Seus dados não são salvos neste site. Eles só serão enviados se você mandar a mensagem no WhatsApp.
              </p>
            </div>
          )}
        </div>

        {step > 1 && profile && (
          <div className="flex items-center gap-2 border-t bg-muted/50 px-5 py-4">
            <Button
              type="button"
              variant="ghost"
              size="lg"
              onClick={() => setStep((s) => (s - 1) as Step)}
              className="h-11"
            >
              <ArrowLeft data-icon="inline-start" />
              Voltar
            </Button>
            {step === 2 ? (
              <Button type="submit" form="triage-form" size="lg" className="ml-auto h-11 px-5">
                Ver mensagem
                <ArrowRight data-icon="inline-end" />
              </Button>
            ) : (
              <a
                href={buildWhatsAppLink(message)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => onOpenChange(false)}
                className="ml-auto inline-flex h-11 items-center gap-2 rounded-lg bg-whatsapp px-5 text-sm font-semibold text-whatsapp-foreground transition-colors hover:bg-whatsapp/90 focus-visible:ring-3 focus-visible:ring-whatsapp/40 focus-visible:outline-none"
              >
                <WhatsAppIcon className="size-5" />
                Iniciar conversa no WhatsApp
              </a>
            )}
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
