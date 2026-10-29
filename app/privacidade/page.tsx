import type { Metadata } from 'next'
import { LegalPage } from '@/components/legal-page'
import { site } from '@/lib/site'

export const metadata: Metadata = { title: 'Política de Privacidade (LGPD)' }

export default function PrivacidadePage() {
  return (
    <LegalPage
      title="Política de Privacidade"
      description="Como tratamos seus dados pessoais, de acordo com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018)."
      sections={[
        { heading: 'Quais dados coletamos', body: 'Nome, e-mail, telefone, cidade e informações que você envia nos formulários de reserva, voluntariado e parceria.' },
        { heading: 'Para que usamos', body: 'Somente para responder seu contato, organizar reservas e vivências, e gerir o programa de voluntariado. Não vendemos nem compartilhamos seus dados para fins comerciais.' },
        { heading: 'Seus direitos', body: 'Você pode pedir acesso, correção ou exclusão dos seus dados a qualquer momento.' },
        { heading: 'Contato do encarregado', body: `Envie sua solicitação para ${site.email}.` },
      ]}
    />
  )
}
