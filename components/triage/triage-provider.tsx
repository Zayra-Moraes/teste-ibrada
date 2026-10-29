'use client'

import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import type { ProfileId } from './triage-config'
import { TriageDialog } from './triage-dialog'
import { WhatsAppFab } from './whatsapp-fab'

type TriageContextValue = {
  openTriage: (profile?: ProfileId) => void
}

const TriageContext = createContext<TriageContextValue | null>(null)

export function TriageProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false)
  const [initialProfile, setInitialProfile] = useState<ProfileId | undefined>()
  const [sessionKey, setSessionKey] = useState(0)

  const openTriage = useCallback((profile?: ProfileId) => {
    setInitialProfile(profile)
    setSessionKey((k) => k + 1)
    setOpen(true)
  }, [])

  const value = useMemo(() => ({ openTriage }), [openTriage])

  return (
    <TriageContext.Provider value={value}>
      {children}
      <WhatsAppFab onClick={() => openTriage()} hidden={open} />
      <TriageDialog key={sessionKey} open={open} onOpenChange={setOpen} initialProfile={initialProfile} />
    </TriageContext.Provider>
  )
}

export function useTriage() {
  const ctx = useContext(TriageContext)
  if (!ctx) throw new Error('useTriage deve ser usado dentro de TriageProvider')
  return ctx
}
