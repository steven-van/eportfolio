import { useEffect, useRef, type RefObject } from 'react'
import { Nav } from './components/Nav'
import { Hero } from './components/Hero'
import { Experience } from './components/Experience'
import { Skills } from './components/Skills'
import { Education } from './components/Education'
import { Profile } from './components/Profile'
import { Footer } from './components/Footer'
import { ScrollCat } from './components/ScrollCat'
import { LanguageProvider } from './i18n/LanguageProvider'
import { useLanguage } from './i18n/languageState'
import { useUi } from './hooks/useUi'

// A language switch swaps every text at once; the page fades back in over it so the swap does
// not flash. Opacity only, so it also runs when reduced motion is asked for.
function useLanguageFade(ref: RefObject<HTMLElement | null>) {
  const { lang } = useLanguage()
  const shown = useRef(lang)
  useEffect(() => {
    if (shown.current === lang) return
    shown.current = lang
    ref.current?.animate([{ opacity: 0.25 }, { opacity: 1 }], { duration: 220, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' })
  }, [lang, ref])
}

function Page() {
  const ui = useUi()
  const mainRef = useRef<HTMLElement>(null)
  useLanguageFade(mainRef)
  return (
    <>
      <a className="skip-link" href="#main-content">
        {ui.skipToContent}
      </a>
      <Nav />
      {/* the cat's ground: it follows the viewport down to the end of this block, the footer's edge */}
      <div className="page-body">
        <main ref={mainRef} id="main-content" tabIndex={-1}>
          <Hero />
          <Experience />
          <Education />
          <Skills />
          <Profile />
        </main>
        <ScrollCat />
      </div>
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
