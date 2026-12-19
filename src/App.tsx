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
import { useUi } from './hooks/useUi'

function Page() {
  const ui = useUi()
  return (
    <>
      <a className="skip-link" href="#main-content">
        {ui.skipToContent}
      </a>
      <IntroSplash />
      <ScrollCat />
      <Nav />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <Experience />
        <Skills />
        <Education />
        <Profile />
      </main>
      <Footer />
    </>
  )
}

function App() {
  return (
    <LanguageProvider>
      <Page />
    </LanguageProvider>
  )
}

export default App
