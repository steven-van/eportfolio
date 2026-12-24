import { useEffect, useState, type ReactNode } from 'react'
import { DEFAULT_LANG, LANGS, type Lang } from './lang'
import { LanguageContext } from './languageState'
import { getUi } from './ui'

const STORAGE_KEY = 'lang'

// Storage throws when the browser blocks site data: the choice is then just not remembered.
function readStoredLang(): Lang {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    return LANGS.find((lang) => lang === stored) ?? DEFAULT_LANG
  } catch {
    return DEFAULT_LANG
  }
}

function storeLang(lang: Lang) {
  try {
    localStorage.setItem(STORAGE_KEY, lang)
  } catch {
    // see readStoredLang
  }
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(readStoredLang)

  useEffect(() => {
    document.documentElement.lang = lang
    const ui = getUi(lang)
    document.title = ui.metaTitle
    document.querySelector('meta[name="description"]')?.setAttribute('content', ui.metaDescription)
    storeLang(lang)
  }, [lang])

  return <LanguageContext.Provider value={{ lang, setLang }}>{children}</LanguageContext.Provider>
}
