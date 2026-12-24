import { Icon } from './Icon'

export function Logo() {
  return (
    <span className="logo-mark">
      <Icon name="prompt" />
      <img src={`${import.meta.env.BASE_URL}logo.webp`} alt="" width="48" height="48" />
    </span>
  )
}
