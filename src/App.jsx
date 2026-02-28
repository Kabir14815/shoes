import SecondaryNav from './components/SecondaryNav'
import MainNav from './components/MainNav'
import CategoryScroll from './components/CategoryScroll'
import HeroCarousel from './components/HeroCarousel'
import FeatureBar from './components/FeatureBar'
import PlanetSection from './components/PlanetSection'
import ExclusiveEditions from './components/ExclusiveEditions'
import MoreCollections from './components/MoreCollections'
import NewLaunches from './components/NewLaunches'
import BestSeller from './components/BestSeller'
import RatingsSection from './components/RatingsSection'
import StoreReviews from './components/StoreReviews'
import Testimonials from './components/Testimonials'
import StoreSection from './components/StoreSection'
import WhatsAppFloat from './components/WhatsAppFloat'
import './App.css'

function App() {
  return (
    <div className="app">
      <SecondaryNav />
      <MainNav />
      <CategoryScroll />
      <HeroCarousel />
      <FeatureBar />
      <PlanetSection />
      <ExclusiveEditions />
      <MoreCollections />
      <NewLaunches />
      <BestSeller />
      <RatingsSection />
      <StoreReviews />
      <Testimonials />
      <StoreSection />
      <WhatsAppFloat />
    </div>
  )
}

export default App
