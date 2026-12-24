// One symbol of public/icons.svg, decorative: the label belongs to the element around it.
export function Icon({ name, size = 24 }: { name: string; size?: number }) {
  return (
    <svg className="icon" width={size} height={size} aria-hidden="true">
      <use href={`${import.meta.env.BASE_URL}icons.svg#icon-${name}`} />
    </svg>
  )
}
