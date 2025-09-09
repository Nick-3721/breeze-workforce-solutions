import Hero from './components/sections/Hero'
import Header from './components/layout/Header'
import TakeBackControl from './components/sections/TakeBackControl'
import StaffSafely from './components/sections/StaffSafely'
import OurSolution from './components/sections/OurSolution'
import Outcomes from './components/sections/Outcomes'
import Stats from './components/sections/Stats'
import WhatsAtStake from './components/sections/WhatsAtStake'
import CallToAction from './components/sections/CallToAction'
import Footer from './components/layout/Footer'

function App() {

  return (
    <>
      <Header/>
      <Hero/>
      <TakeBackControl/>
      <StaffSafely/>
      <OurSolution />
      <Stats />
      <WhatsAtStake />
      <Outcomes />
      <CallToAction />
      <Footer />
    </>
  )
}

export default App
