import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Landmark, Leaf, Users } from 'lucide-react'
import { SectionHeading } from '@/components/page-intro'

const pillars = [
  {
    icon: Landmark,
    title: 'Justiça & Direito Ambiental',
    text: 'Ajudamos famílias a conseguir o documento da terra e fazemos planos de uso e regularização rural.',
  },
  {
    icon: Users,
    title: 'Inclusão Socioprodutiva & Agroecologia',
    text: 'Fortalecemos assentamentos, pequenos produtores e comunidades tradicionais para produzir sem agredir a natureza.',
  },
  {
    icon: Leaf,
    title: 'Ecoturismo de Base Comunitária',
    text: 'Vivências guiadas pelas próprias comunidades, que geram renda local e mantêm o Cerrado de pé.',
  },
]

export function AboutSection() {
  return (
    <section className="mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:items-center lg:py-28">
      <div className="relative">
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
          <Image
            src="/images/agricultores.png"
            alt="Família de agricultores em sua lavoura agroecológica no Cerrado"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
        <div className="absolute -bottom-6 left-4 max-w-[16rem] rounded-xl bg-card p-4 shadow-xl ring-1 ring-border sm:left-auto sm:-right-4">
          <p className="font-serif text-3xl font-semibold text-primary">14 anos</p>
          <p className="text-sm text-muted-foreground">ao lado de quem vive e cuida do Cerrado</p>
        </div>
      </div>

      <div className="flex flex-col gap-8">
        <SectionHeading
          eyebrow="Quem somos & nosso propósito"
          title="O meio ambiente se protege junto com as pessoas que vivem nele."
          description="Com sede em Brasília, o IBRADA é uma OSCIP que atua no Distrito Federal, no Cerrado e na Amazônia. Usamos o conhecimento jurídico e técnico para que comunidades rurais tenham segurança, renda e voz."
        />
        <ul className="flex flex-col gap-5">
          {pillars.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex gap-4">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-secondary text-primary">
                <Icon className="size-5" />
              </span>
              <div>
                <h3 className="font-sans text-base font-semibold">{title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{text}</p>
              </div>
            </li>
          ))}
        </ul>
        <Link
          href="/quem-somos"
          className="inline-flex w-fit items-center gap-2 font-medium text-primary underline-offset-4 hover:underline"
        >
          Conheça nossa história e diretoria
          <ArrowRight className="size-4" />
        </Link>
      </div>
    </section>
  )
}
