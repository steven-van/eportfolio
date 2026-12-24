import { useEffect, useState, type ReactNode } from 'react'
import { DEFAULT_LANG, type Lang } from './lang'
import { LanguageContext } from './languageState'
import { getUi } from './ui'

const STORAGE_KEY = 'lang'

function initialLang(): Lang {
  const stored = localStorage.getItem(STORAGE_KEY)
  return stored === 'en' ? 'en' : DEFAULT_LANG
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(initialLang)

  useEffect(() => {
    document.documentElement.lang = lang
    const ui = getUi(lang)
    document.title = ui.metaTitle
    document.querySelector('meta[name="description"]')?.setAttribute('content', ui.metaDescription)
    localStorage.setItem(STORAGE_KEY, lang)
  }, [lang])

  return <LanguageContext.Provider value={{ lang, setLang }}>{children}</LanguageContext.Provider>
}
