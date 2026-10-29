import { Building2, HandHeart, HelpCircle, Sprout, Trees, type LucideIcon } from 'lucide-react'
import { experiences, volunteerAreas } from '@/lib/data'

export type ProfileId = 'ecoturismo' | 'voluntariado' | 'parceria' | 'agricultor' | 'outros'

export type TriageProfile = {
  id: ProfileId
  icon: LucideIcon
  label: string
  short: string
  optionsLabel?: string
  options?: string[]
  detailLabel: string
  detailPlaceholder: string
  detailMultiline?: boolean
  buildMessage: (data: { name: string; option?: string; detail?: string }) => string
}

const greeting = (name: string) => `Olá, IBRADA! Meu nome é ${name.trim()}.`

export const triageProfiles: TriageProfile[] = [
  {
    id: 'ecoturismo',
    icon: Trees,
    label: 'Quero participar de trilhas / ecoturismo comunitário',
    short: 'Trilhas e ecoturismo',
    optionsLabel: 'Qual vivência te interessa?',
    options: [...experiences.map((e) => e.title), 'Ainda não sei, quero sugestões'],
    detailLabel: 'Data de preferência ou nº de pessoas (opcional)',
    detailPlaceholder: 'Ex.: novembro, 2 pessoas',
    buildMessage: ({ name, option, detail }) =>
      [
        greeting(name),
        `Tenho interesse em participar do ecoturismo comunitário${option ? ` – *${option}*` : ''}.`,
        detail ? `Preferência: ${detail}.` : '',
        'Poderiam me passar datas, valores e como reservar?',
      ]
        .filter(Boolean)
        .join('\n'),
  },
  {
    id: 'voluntariado',
    icon: HandHeart,
    label: 'Quero ser voluntário em um projeto',
    short: 'Voluntariado',
    optionsLabel: 'Em qual área você gostaria de ajudar?',
    options: [...volunteerAreas, 'Qualquer área'],
    detailLabel: 'Sua formação ou habilidade',
    detailPlaceholder: 'Ex.: estudante de Direito, fotografia, jardinagem',
    buildMessage: ({ name, option, detail }) =>
      [
        greeting(name),
        `Quero ser voluntário(a) no IBRADA${option ? `, na área de *${option}*` : ''}.`,
        detail ? `Minha formação/habilidade: ${detail}.` : '',
        'Como posso participar?',
      ]
        .filter(Boolean)
        .join('\n'),
  },
  {
    id: 'parceria',
    icon: Building2,
    label: 'Sou empresa/instituição e quero propor parceria ou apoio',
    short: 'Parcerias',
    optionsLabel: 'Que tipo de apoio você quer propor?',
    options: ['Patrocínio de ações', 'Apoio técnico', 'Projeto sob demanda / ESG', 'Doação', 'Edital ou chamada pública'],
    detailLabel: 'Nome da empresa ou instituição',
    detailPlaceholder: 'Ex.: Cooperativa Verde Ltda.',
    buildMessage: ({ name, option, detail }) =>
      [
        greeting(name),
        detail ? `Represento a organização *${detail}*.` : 'Represento uma organização.',
        `Gostaríamos de conversar sobre uma parceria${option ? ` do tipo *${option}*` : ''} com o IBRADA.`,
        'Qual o melhor caminho para agendarmos uma reunião?',
      ].join('\n'),
  },
  {
    id: 'agricultor',
    icon: Sprout,
    label: 'Sou agricultor familiar ou comunidade e busco apoio técnico/regularização fundiária',
    short: 'Agricultor ou comunidade',
    optionsLabel: 'Que tipo de ajuda você precisa?',
    options: ['Documento / título da terra', 'Cadastro Ambiental Rural (CAR)', 'Produção agroecológica', 'Turismo na comunidade', 'Outra ajuda'],
    detailLabel: 'Seu município ou comunidade',
    detailPlaceholder: 'Ex.: Assentamento Pequeno William, Planaltina',
    buildMessage: ({ name, option, detail }) =>
      [
        greeting(name),
        detail ? `Sou de ${detail}.` : '',
        `Preciso de apoio${option ? ` com: *${option}*` : ''}.`,
        'Como o IBRADA pode me ajudar?',
      ]
        .filter(Boolean)
        .join('\n'),
  },
  {
    id: 'outros',
    icon: HelpCircle,
    label: 'Outras dúvidas institucionais',
    short: 'Outras dúvidas',
    detailLabel: 'Escreva sua dúvida em poucas palavras',
    detailPlaceholder: 'Ex.: Gostaria de saber como doar ou ver a prestação de contas.',
    detailMultiline: true,
    buildMessage: ({ name, detail }) =>
      [greeting(name), detail ? detail : 'Tenho uma dúvida sobre o instituto.'].join('\n'),
  },
]
