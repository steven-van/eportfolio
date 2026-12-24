import { LANGS } from '../i18n/lang'
import { useLanguage } from '../i18n/languageState'

export function LangToggle() {
  const { lang, setLang } = useLanguage()
  return (
    <div className="lang-toggle" role="group" aria-label="Langue / Language">
      {LANGS.map((option) => (
        <button
          key={option}
          type="button"
          className={`lang-toggle__option${lang === option ? ' is-active' : ''}`}
          aria-pressed={lang === option}
          onClick={() => setLang(option)}
        >
          {option.toUpperCase()}
        </button>
      ))}
    </div>
  )
}
