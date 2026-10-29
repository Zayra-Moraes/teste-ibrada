import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Building2, HandHeart } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { SectionHeading } from '@/components/page-intro'
import { cn } from '@/lib/utils'

export function SupportCta() {
  return (
    <section id="participe" className="scroll-mt-20 bg-secondary/50 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Como apoiar e fazer parte"
          title="Seu tempo, sua visita ou sua empresa mudam a realidade de uma comunidade."
          align="center"
          className="mb-12"
        />
        <div className="grid gap-6 lg:grid-cols-2">
          <article className="flex flex-col overflow-hidden rounded-2xl bg-card ring-1 ring-border">
            <div className="relative aspect-[16/9]">
              <Image
                src="/images/voluntarios.png"
                alt="Voluntários plantando mudas nativas em área de recuperação no Cerrado"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="flex flex-1 flex-col gap-4 p-6 md:p-8">
              <HandHeart className="size-8 text-primary" />
              <h3 className="text-2xl font-semibold">Seja voluntário</h3>
              <p className="leading-relaxed text-muted-foreground">
                Precisamos de pessoas de comunicação, campo, biologia e direito. Há vagas presenciais e remotas, com
                carga horária flexível.
              </p>
              <Link href="/voluntariado" className={cn(buttonVariants({ size: 'lg' }), 'mt-auto h-12 w-fit px-6 text-base')}>
                Ver Vagas de Voluntariado
                <ArrowRight data-icon="inline-end" />
              </Link>
            </div>
          </article>

          <article className="flex flex-col overflow-hidden rounded-2xl bg-primary text-primary-foreground">
            <div className="relative aspect-[16/9]">
              <Image
                src="/images/agricultores.png"
                alt="Agricultores familiares em área produtiva apoiada por parceiros do IBRADA"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover opacity-90"
              />
            </div>
            <div className="flex flex-1 flex-col gap-4 p-6 md:p-8">
              <Building2 className="size-8 text-accent" />
              <h3 className="text-2xl font-semibold">Parcerias & financiamento ESG</h3>
              <p className="leading-relaxed text-primary-foreground/80">
                Empresas, fundações e órgãos públicos podem patrocinar ações, oferecer apoio técnico ou financiar
                projetos com impacto mensurável e prestação de contas.
              </p>
              <Link
                href="/parcerias"
                className={cn(
                  buttonVariants({ size: 'lg' }),
                  'mt-auto h-12 w-fit bg-accent px-6 text-base text-accent-foreground hover:bg-accent/90',
                )}
              >
                Seja um Parceiro
                <ArrowRight data-icon="inline-end" />
              </Link>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
