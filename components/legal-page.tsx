import { PageIntro } from '@/components/page-intro'

export function LegalPage({
  title,
  description,
  sections,
}: {
  title: string
  description: string
  sections: { heading: string; body: string }[]
}) {
  return (
    <>
      <PageIntro eyebrow="Documentos legais" title={title} description={description} />
      <article className="mx-auto flex max-w-3xl flex-col gap-8 px-4 py-14 sm:px-6">
        {sections.map((s) => (
          <section key={s.heading} className="flex flex-col gap-2">
            <h2 className="text-xl font-semibold">{s.heading}</h2>
            <p className="leading-relaxed text-muted-foreground">{s.body}</p>
          </section>
        ))}
      </article>
    </>
  )
}
