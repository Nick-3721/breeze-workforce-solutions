import Hero from './components/sections/Hero'
import Header from './components/layout/Header'
import TakeBackControl from './components/sections/TakeBackControl'
import StaffSafely from './components/sections/StaffSafely'
import OurSolution from './components/sections/OurSolution'
import Outcomes from './components/sections/Outcomes'
import Stats from './components/sections/Stats'

function App() {

  return (
    <>
      <Header/>
      <Hero/>
      <TakeBackControl/>
      <StaffSafely/>
      <OurSolution />
      <Stats />
      <Outcomes />
    </>
  )
}

export default App
