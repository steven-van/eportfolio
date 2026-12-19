import { useLanguage } from '../i18n/languageState'
import { getUi } from '../i18n/ui'

export function useUi() {
  const { lang } = useLanguage()
  return getUi(lang)
}
