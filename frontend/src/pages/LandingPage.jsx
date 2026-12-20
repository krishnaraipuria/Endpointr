import FeaturesSection from '../components/landing/FeaturesSection'
import HeroSection from '../components/landing/HeroSection'
import LandingFooter from '../components/landing/LandingFooter'
import LandingNavbar from '../components/landing/LandingNavbar'
import OpenSourceSection from '../components/landing/OpenSourceSection'
import RoadmapSection from '../components/landing/RoadmapSection'

export default function LandingPage() {
  return (
    <div className="landing-page min-h-full bg-bg text-ink">
      <LandingNavbar />
      <HeroSection />
      <FeaturesSection />
      <RoadmapSection />
      <OpenSourceSection />
      <LandingFooter />
    </div>
  )
}
