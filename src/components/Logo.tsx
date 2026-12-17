export function Logo() {
  return (
    <span className="logo-mark">
      <svg className="icon" width="24" height="24" aria-hidden="true">
        <use href={`${import.meta.env.BASE_URL}icons.svg#icon-prompt`} />
      </svg>
      <img src={`${import.meta.env.BASE_URL}logo.webp`} alt="" width="48" height="48" />
    </span>
  )
}
