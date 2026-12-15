import Navbar from "@/features/landing/components/navbar"
import Hero from "@/features/landing/components/hero"
import Programs from "@/features/landing/components/progams"
import LearningApproach from "@/features/landing/components/learning-approach"
import ParentTrust from "@/features/landing/components/parent-trust"
import HowItWorks from "@/features/landing/components/how-it-works"
import Testimonials from "@/features/landing/components/testimonials"
import CTAFooter from "@/features/landing/components/cta-footer"
import GridBackground from "@/components/common/grid-background"

const Home =()=>{
  return (
    <main className="bg-background min-h-screen overflow-hidden">
      <GridBackground />

       <Navbar/>
        <Hero/>
        <Programs/>
        <LearningApproach/>
        <ParentTrust/>
        <HowItWorks/>
        <Testimonials/>
        <CTAFooter/>
    </main>
  )
}

export default Home