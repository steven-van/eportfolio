import { createContext, useContext } from 'react'
import type { Lang } from '../data/cv'

export const LanguageContext = createContext<{ lang: Lang; setLang: (lang: Lang) => void } | null>(null)

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider')
  return ctx
}
