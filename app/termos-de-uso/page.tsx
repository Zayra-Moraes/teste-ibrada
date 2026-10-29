import type { Metadata } from 'next'
import { LegalPage } from '@/components/legal-page'

export const metadata: Metadata = { title: 'Termos de Uso' }

export default function TermosPage() {
  return (
    <LegalPage
      title="Termos de Uso"
      description="Regras para usar o site e participar das atividades do IBRADA."
      sections={[
        { heading: 'Uso do site', body: 'O conteúdo deste site é informativo e pode ser compartilhado com citação da fonte.' },
        { heading: 'Reservas de ecoturismo', body: 'A vaga é confirmada após o pagamento. Cancelamentos com mais de 7 dias de antecedência têm reembolso integral.' },
        { heading: 'Segurança nas vivências', body: 'Os participantes devem seguir as orientações dos condutores locais e informar condições de saúde relevantes no ato da reserva.' },
        { heading: 'Voluntariado', body: 'O trabalho voluntário segue a Lei nº 9.608/1998 e não gera vínculo empregatício.' },
      ]}
    />
  )
}
