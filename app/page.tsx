import { Hero } from '@/components/home/hero'
import { AboutSection } from '@/components/home/about-section'
import { ImpactPanel } from '@/components/home/impact-panel'
import { ExperiencesPreview } from '@/components/home/experiences-preview'
import { SupportCta } from '@/components/home/support-cta'

export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutSection />
      <ImpactPanel />
      <ExperiencesPreview />
      <SupportCta />
    </>
  )
}
