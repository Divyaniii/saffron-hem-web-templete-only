import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Menu from './components/Menu'
import Specials from './components/Specials'
import Gallery from './components/Gallery'
import WhyUs from './components/WhyUs'
import Reviews from './components/Reviews'
import Reservation from './components/Reservation'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { BackToTop, Loader } from './components/Extras'

export default function App() {
  return (
    <>
      <Loader />
      <a className="skip" href="#main">Skip to content</a>
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Menu />
        <Specials />
        <Gallery />
        <WhyUs />
        <Reviews />
        <Reservation />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  )
}
