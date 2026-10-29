'use client'

import { Button } from '@/components/ui/button'
import { useTriage } from './triage-provider'
import type { ProfileId } from './triage-config'

export function TriageButton({
  profile,
  children,
  ...props
}: Omit<React.ComponentProps<typeof Button>, 'onClick'> & { profile?: ProfileId }) {
  const { openTriage } = useTriage()
  return (
    <Button type="button" onClick={() => openTriage(profile)} {...props}>
      {children}
    </Button>
  )
}
