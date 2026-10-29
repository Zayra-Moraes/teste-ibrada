export type Difficulty = 'Leve' | 'Moderada' | 'Intensa'

export type Experience = {
  slug: string
  title: string
  community: string
  biome: 'Cerrado' | 'Amazônia'
  location: string
  image: string
  difficulty: Difficulty
  duration: string
  dates: string[]
  spotsLeft: number
  totalSpots: number
  price: number
  guide: { name: string; role: string }
  summary: string
  communityImpact: string
  itinerary: { time: string; activity: string }[]
  conservation: string[]
  includes: string[]
}

export const experiences: Experience[] = [
  {
    slug: 'trilha-das-nascentes',
    title: 'Trilha das Nascentes do Cerrado',
    community: 'Assentamento Pequeno William',
    biome: 'Cerrado',
    location: 'Planaltina/DF',
    image: '/images/trilha-cachoeira.png',
    difficulty: 'Moderada',
    duration: '1 dia (8h)',
    dates: ['2026-11-14', '2026-11-28', '2026-12-12'],
    spotsLeft: 8,
    totalSpots: 15,
    price: 120,
    guide: { name: 'Dona Maria das Graças', role: 'Guia local credenciada e agricultora' },
    summary:
      'Caminhada guiada por veredas e nascentes recuperadas pelo próprio assentamento, com banho de cachoeira e almoço preparado pelas famílias agricultoras.',
    communityImpact:
      '70% do valor fica com as famílias do assentamento: guia, alimentação e manutenção das trilhas. O restante apoia a recuperação das nascentes.',
    itinerary: [
      { time: '07h30', activity: 'Recepção na sede do assentamento e café da roça' },
      { time: '08h30', activity: 'Roda de conversa sobre a história da comunidade' },
      { time: '09h30', activity: 'Trilha pelas veredas e nascentes recuperadas' },
      { time: '12h30', activity: 'Almoço agroecológico com as famílias' },
      { time: '14h00', activity: 'Banho de cachoeira e retorno' },
    ],
    conservation: [
      'Leve sua garrafa de água: não usamos descartáveis',
      'Não retire plantas, sementes ou pedras',
      'Permaneça sempre na trilha sinalizada',
      'Use protetor solar biodegradável',
    ],
    includes: ['Guia local credenciado', 'Café da manhã e almoço', 'Seguro aventura', 'Kit de boas-vindas'],
  },
  {
    slug: 'saberes-quilombolas',
    title: 'Vivência de Saberes Quilombolas',
    community: 'Comunidade Quilombola Kalunga',
    biome: 'Cerrado',
    location: 'Cavalcante/GO',
    image: '/images/vivencia-quilombola.png',
    difficulty: 'Leve',
    duration: '2 dias (1 pernoite)',
    dates: ['2026-11-21', '2026-12-05'],
    spotsLeft: 4,
    totalSpots: 12,
    price: 380,
    guide: { name: 'Seu Joaquim Kalunga', role: 'Mestre de saberes e guia comunitário' },
    summary:
      'Dois dias de imersão na cultura Kalunga: oficina de sementes crioulas, culinária tradicional, artesanato e caminhada até mirantes do território.',
    communityImpact:
      'A vivência é organizada pela associação quilombola. A renda é dividida entre hospedagem familiar, guias e o fundo comunitário.',
    itinerary: [
      { time: 'Dia 1 – manhã', activity: 'Chegada, acolhimento e roda de histórias' },
      { time: 'Dia 1 – tarde', activity: 'Oficina de sementes crioulas e artesanato' },
      { time: 'Dia 1 – noite', activity: 'Jantar tradicional e pernoite em casa de família' },
      { time: 'Dia 2 – manhã', activity: 'Caminhada até o mirante do território' },
      { time: 'Dia 2 – tarde', activity: 'Almoço de despedida e retorno' },
    ],
    conservation: [
      'Peça autorização antes de fotografar pessoas',
      'Respeite os espaços sagrados da comunidade',
      'Prefira comprar artesanato direto dos produtores',
    ],
    includes: ['Hospedagem em casa de família', 'Todas as refeições', 'Oficinas', 'Guia comunitário'],
  },
  {
    slug: 'rio-e-floresta',
    title: 'Rio e Floresta Ribeirinha',
    community: 'Comunidade Ribeirinha São Raimundo',
    biome: 'Amazônia',
    location: 'Novo Airão/AM',
    image: '/images/amazonia-ribeirinha.png',
    difficulty: 'Intensa',
    duration: '4 dias (3 pernoites)',
    dates: ['2027-01-15', '2027-02-12'],
    spotsLeft: 10,
    totalSpots: 10,
    price: 1650,
    guide: { name: 'Raimundo Nonato', role: 'Guia ribeirinho e manejador florestal' },
    summary:
      'Expedição de canoa pelos igarapés, trilhas de manejo florestal sustentável e convivência com o modo de vida ribeirinho da Amazônia.',
    communityImpact:
      'Fortalece a alternativa de renda ao desmatamento. Cada grupo financia parte do monitoramento comunitário da floresta.',
    itinerary: [
      { time: 'Dia 1', activity: 'Chegada de barco e acolhimento na comunidade' },
      { time: 'Dia 2', activity: 'Canoagem pelos igarapés e observação de fauna' },
      { time: 'Dia 3', activity: 'Trilha de manejo florestal e oficina de extrativismo' },
      { time: 'Dia 4', activity: 'Roda de despedida e retorno' },
    ],
    conservation: [
      'Não alimente animais silvestres',
      'Use repelente natural e roupas de manga longa',
      'Todo resíduo produzido volta com o grupo',
    ],
    includes: ['Transporte fluvial', 'Hospedagem comunitária', 'Todas as refeições', 'Guia ribeirinho', 'Seguro aventura'],
  },
]

export type VolunteerArea = 'Jurídico' | 'Comunicação' | 'Campo' | 'Educação Ambiental'
export type VolunteerFormat = 'Presencial' | 'Remoto' | 'Híbrido'

export type Opportunity = {
  slug: string
  title: string
  area: VolunteerArea
  format: VolunteerFormat
  project: string
  location: string
  hours: string
  duration: string
  requirements: string[]
  tasks: string[]
  projectDescription: string
}

export const opportunities: Opportunity[] = [
  {
    slug: 'apoio-juridico-regularizacao',
    title: 'Apoio jurídico em regularização fundiária',
    area: 'Jurídico',
    format: 'Híbrido',
    project: 'Terra Legal Cerrado',
    location: 'Brasília/DF',
    hours: '6h por semana',
    duration: '6 meses',
    requirements: ['Estudante (a partir do 6º semestre) ou formado em Direito', 'Interesse em direito agrário e ambiental'],
    tasks: [
      'Apoiar a análise de documentos de posse de famílias agricultoras',
      'Auxiliar na elaboração do CAR (Cadastro Ambiental Rural)',
      'Participar de mutirões de atendimento nas comunidades',
    ],
    projectDescription:
      'O projeto Terra Legal Cerrado ajuda famílias de agricultores a conseguirem o título da sua terra e a regularizar a situação ambiental das propriedades.',
  },
  {
    slug: 'comunicacao-redes-sociais',
    title: 'Comunicação e redes sociais',
    area: 'Comunicação',
    format: 'Remoto',
    project: 'Vozes do Cerrado',
    location: 'Remoto',
    hours: '4h por semana',
    duration: '3 meses',
    requirements: ['Experiência com produção de conteúdo', 'Noções de edição de vídeo ou design'],
    tasks: [
      'Criar posts sobre os projetos e as comunidades',
      'Editar vídeos curtos gravados em campo',
      'Apoiar a divulgação das vivências de ecoturismo',
    ],
    projectDescription:
      'O Vozes do Cerrado dá visibilidade às histórias de agricultores, quilombolas e povos tradicionais, contadas por eles mesmos.',
  },
  {
    slug: 'mutirao-recuperacao-nascentes',
    title: 'Mutirão de recuperação de nascentes',
    area: 'Campo',
    format: 'Presencial',
    project: 'Águas do Cerrado',
    location: 'Planaltina/DF',
    hours: '1 sábado por mês',
    duration: 'Contínuo',
    requirements: ['Disposição para atividades ao ar livre', 'Maior de 16 anos (menores com responsável)'],
    tasks: ['Plantio de mudas nativas', 'Construção de cercas de proteção', 'Monitoramento das nascentes'],
    projectDescription:
      'O Águas do Cerrado recupera nascentes em assentamentos rurais, garantindo água para as famílias e para a biodiversidade.',
  },
  {
    slug: 'educador-ambiental-escolas-rurais',
    title: 'Educador(a) ambiental em escolas rurais',
    area: 'Educação Ambiental',
    format: 'Presencial',
    project: 'Escola Viva',
    location: 'Região do Entorno do DF',
    hours: '8h por semana',
    duration: '1 semestre letivo',
    requirements: ['Formação ou estudo em Pedagogia, Biologia ou áreas afins', 'Gostar de trabalhar com crianças'],
    tasks: ['Conduzir oficinas de horta escolar', 'Organizar trilhas educativas', 'Produzir materiais didáticos simples'],
    projectDescription:
      'O Escola Viva leva educação ambiental para escolas do campo, unindo o saber tradicional das famílias ao conhecimento científico.',
  },
  {
    slug: 'biologo-monitoramento-fauna',
    title: 'Monitoramento de fauna e flora',
    area: 'Campo',
    format: 'Presencial',
    project: 'Águas do Cerrado',
    location: 'Cavalcante/GO',
    hours: '2 expedições por mês',
    duration: '6 meses',
    requirements: ['Estudante ou formado em Biologia, Eng. Florestal ou afins', 'Disponibilidade para viagens curtas'],
    tasks: ['Instalar e revisar armadilhas fotográficas', 'Catalogar espécies', 'Treinar jovens da comunidade'],
    projectDescription:
      'Monitoramos a biodiversidade das áreas recuperadas junto com jovens das comunidades, que se tornam monitores ambientais.',
  },
  {
    slug: 'redacao-projetos-editais',
    title: 'Redação de projetos para editais',
    area: 'Comunicação',
    format: 'Remoto',
    project: 'Captação Institucional',
    location: 'Remoto',
    hours: '5h por semana',
    duration: '4 meses',
    requirements: ['Boa escrita', 'Experiência com elaboração de projetos é um diferencial'],
    tasks: ['Mapear editais abertos', 'Apoiar a escrita de propostas', 'Organizar documentos institucionais'],
    projectDescription:
      'Ajude o IBRADA a conquistar recursos para ampliar seus projetos nas comunidades.',
  },
]

export const volunteerAreas: VolunteerArea[] = ['Jurídico', 'Comunicação', 'Campo', 'Educação Ambiental']
export const volunteerFormats: VolunteerFormat[] = ['Presencial', 'Remoto', 'Híbrido']

export const impactMetrics = [
  { value: '1.240', label: 'famílias e agricultores apoiados', type: 'alcancado' as const, detail: 'desde 2012' },
  { value: '38 mil', label: 'hectares em conservação ou regularização', type: 'alcancado' as const, detail: 'Cerrado e Amazônia' },
  { value: '6.500', label: 'trilheiros e participantes conscientizados', type: 'alcancado' as const, detail: 'em vivências comunitárias' },
  { value: '2.000', label: 'famílias com título da terra', type: 'pretendido' as const, detail: 'meta até 2028' },
  { value: '120', label: 'nascentes recuperadas', type: 'pretendido' as const, detail: 'meta até 2027' },
  { value: '30', label: 'comunidades com turismo de base comunitária', type: 'pretendido' as const, detail: 'meta até 2028' },
]

export const formatPrice = (value: number) =>
  value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 })

export const formatDate = (iso: string) =>
  new Date(`${iso}T12:00:00`).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short', year: 'numeric' })
