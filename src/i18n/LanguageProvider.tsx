import { useEffect, useState, type ReactNode } from 'react'
import { DEFAULT_LANG, LANGS, type Lang } from './lang'
import { LanguageContext } from './languageState'
import { getUi } from './ui'

const STORAGE_KEY = 'lang'

// Storage throws when the browser blocks site data: the choice is then just not remembered.
function readStoredLang() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    return LANGS.find((lang) => lang === stored)
  } catch {
    return undefined
  }
}

// The first language of the browser that the site speaks: 'en-GB' counts as 'en'.
function readBrowserLang() {
  return navigator.languages.map((tag) => LANGS.find((lang) => lang === tag.split('-')[0])).find(Boolean)
}

function storeLang(lang: Lang) {
  try {
    localStorage.setItem(STORAGE_KEY, lang)
  } catch {
    // see readStoredLang
  }
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(() => readStoredLang() ?? readBrowserLang() ?? DEFAULT_LANG)

  useEffect(() => {
    document.documentElement.lang = lang
    const ui = getUi(lang)
    document.title = ui.metaTitle
    document.querySelector('meta[name="description"]')?.setAttribute('content', ui.metaDescription)
  }, [lang])

  // Only a choice is remembered, not the language found at the first visit.
  const chooseLang = (next: Lang) => {
    setLang(next)
    storeLang(next)
  }

  return <LanguageContext.Provider value={{ lang, setLang: chooseLang }}>{children}</LanguageContext.Provider>
}
