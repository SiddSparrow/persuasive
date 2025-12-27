import { getPosts, getCategories } from '@/lib/sanity/queries'
import Navbar from '@/components/sections/Navbar'
import Hero from '@/components/sections/Hero'
import Services from '@/components/sections/Services'
import About from '@/components/sections/About'
import Testimonials from '@/components/sections/Testimonials'
import FAQ from '@/components/sections/FAQ'
import CTA from '@/components/sections/CTA'
import Contact from '@/components/sections/Contact'
import Footer from '@/components/sections/Footer'
import WhatsAppButton from '@/components/ui/WhatsAppButton'
import Blog from '@/components/sections/Blog'
import PhotoGallery from '@/components/sections/PhotoGallery'
import { siteConfig, template } from '@/lib/site-config'
import SectionDivider from '@/components/ui/SectionDivider'
import ProcessSection from '@/components/sections/Process'
import ProblemSection from '@/components/sections/Problem'
import SolutionSection from '@/components/sections/Solution'
import BenefitsSection from '@/components/sections/Benefits'
import OfferSection from '@/components/sections/Offer'
import DisclaimerModal from '@/components/sections/Disclaimer'

export default async function Home() {
  let posts = []
 // let categories: string[] =[]
  if (siteConfig.features.blog) {
    try {
      posts = await getPosts()
       //categories = await getCategories()
    } catch (error) {
      console.error('Erro ao buscar posts:', error)
    }
  }

  return (
    <>
      <DisclaimerModal/>
      <Navbar />
      <Hero />
      <ProblemSection />
      <SolutionSection />
      <BenefitsSection />
      <Testimonials />
      <ProcessSection/>
      <OfferSection />
      <CTA />
      <Footer />
      <WhatsAppButton />
    </>
  )
}