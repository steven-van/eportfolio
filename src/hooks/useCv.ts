import { useLanguage } from '../i18n/languageState'
import { getCv } from '../data/cv'

export function useCv() {
  const { lang } = useLanguage()
  return getCv(lang)
}
