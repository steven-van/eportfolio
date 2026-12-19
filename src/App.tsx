import { Nav } from './components/Nav'
import { Hero } from './components/Hero'
import { Experience } from './components/Experience'
import { Skills } from './components/Skills'
import { Education } from './components/Education'
import { Profile } from './components/Profile'
import { Footer } from './components/Footer'
import { IntroSplash } from './components/IntroSplash'
import { ScrollCat } from './components/ScrollCat'
import { LanguageProvider } from './i18n/LanguageProvider'

function App() {
  return (
    <LanguageProvider>
      <IntroSplash />
      <ScrollCat />
      <Nav />
      <main>
        <Hero />
        <Experience />
        <Skills />
        <Education />
        <Profile />
      </main>
      <Footer />
    </LanguageProvider>
  )
}

export default App
