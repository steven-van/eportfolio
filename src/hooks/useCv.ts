import { useLanguage } from '../i18n/languageState'
import { getCv } from '../data/cv'
import { getUi } from '../i18n/ui'

export function useCv() {
  const { lang } = useLanguage()
  return getCv(lang)
}

export function useUi() {
  const { lang } = useLanguage()
  return getUi(lang)
}
