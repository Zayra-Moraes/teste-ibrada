import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Building2, HandHeart, Sprout, Trees } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const shortcuts = [
  {
    icon: Trees,
    title: 'Quero fazer trilhas',
    text: 'Vivências guiadas por comunidades locais',
    href: '/ecoturismo',
  },
  {
    icon: HandHeart,
    title: 'Quero ser voluntário',
    text: 'Doe seu tempo e talento a um projeto',
    href: '/voluntariado',
  },
  {
    icon: Building2,
    title: 'Sou empresa ou instituição',
    text: 'Patrocínio, editais e projetos ESG',
    href: '/parcerias',
  },
  {
    icon: Sprout,
    title: 'Sou agricultor ou comunidade',
    text: 'Apoio para título da terra e produção',
    href: '/atuacao#regularizacao',
  },
]

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden">
      <Image
        src="/images/hero-cerrado.png"
        alt="Paisagem do Cerrado ao entardecer com chapadas e veredas"
        fill
        priority
        sizes="100vw"
        className="-z-10 object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[oklch(0.2_0.04_155/0.75)] via-[oklch(0.2_0.04_155/0.55)] to-[oklch(0.2_0.04_155/0.9)]" />

      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 pt-16 pb-10 sm:px-6 md:pt-24 lg:pt-28">
        <div className="flex max-w-3xl flex-col gap-6 text-white">
          <p className="w-fit rounded-full border border-white/30 bg-white/10 px-3 py-1 text-xs font-medium tracking-wide backdrop-blur">
            OSCIP · Direito ambiental e inclusão no Cerrado e na Amazônia
          </p>
          <h1 className="text-4xl leading-[1.08] font-semibold text-pretty sm:text-5xl lg:text-6xl">
            Defendendo o Meio Ambiente, Fortalecendo Comunidades e Conectando Pessoas à Natureza.
          </h1>
          <p className="max-w-2xl text-lg leading-relaxed text-white/85">
            O IBRADA é uma organização sem fins lucrativos que promove regularização fundiária e ambiental, autonomia
            para povos tradicionais e ecoturismo de base comunitária.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href="/atuacao"
              className={cn(
                buttonVariants({ size: 'lg' }),
                'h-12 bg-accent px-6 text-base text-accent-foreground hover:bg-accent/90',
              )}
            >
              Conheça Nossos Projetos & Causas
              <ArrowRight data-icon="inline-end" />
            </Link>
            <a
              href="#participe"
              className={cn(
                buttonVariants({ size: 'lg', variant: 'outline' }),
                'h-12 border-white/40 bg-white/10 px-6 text-base text-white backdrop-blur hover:bg-white/20 hover:text-white',
              )}
            >
              Participe: Trilhas ou Voluntariado
            </a>
          </div>
        </div>

        <nav aria-label="Atalhos por perfil" className="mt-4">
          <h2 className="mb-3 font-sans text-sm font-medium text-white/80">Como você quer participar?</h2>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {shortcuts.map(({ icon: Icon, title, text, href }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="group flex h-full items-start gap-3 rounded-xl bg-card/95 p-4 shadow-lg ring-1 ring-black/5 transition-all hover:-translate-y-0.5 hover:bg-card focus-visible:ring-3 focus-visible:ring-accent focus-visible:outline-none"
                >
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <Icon className="size-5" />
                  </span>
                  <span className="flex flex-col gap-0.5">
                    <span className="font-semibold text-foreground">{title}</span>
                    <span className="text-sm leading-snug text-muted-foreground">{text}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  )
}
