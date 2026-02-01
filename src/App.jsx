import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Conditions from './components/Conditions'
import FAQ from './components/FAQ'
import Contacts from './components/Contacts'
import Footer from './components/Footer'
import SeoHead from './components/SeoHead'

function App() {
  return (
    <>
      <SeoHead />
      <Header />
      <main>
        <Hero />
        <About />
        <Conditions />
        <FAQ />
        <Contacts />
      </main>
      <Footer />
    </>
  )
}

export default App
