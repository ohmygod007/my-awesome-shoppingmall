import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { MarqueeBanner } from "@/components/marquee-banner"
import { BrandStory } from "@/components/brand-story"
import { CollectionSection } from "@/components/collection-section"
import { ValuesSection } from "@/components/values-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main>
      <Navigation />
      <HeroSection />
      <MarqueeBanner />
      <BrandStory />
      <CollectionSection />
      <ValuesSection />
      <ContactSection />
      <Footer />
    </main>
  )
}
