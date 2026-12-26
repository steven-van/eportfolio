// One symbol of public/icons.svg, decorative: the label belongs to the element around it.
export function Icon({ name }: { name: string }) {
  return (
    <svg className="icon" aria-hidden="true">
      <use href={`${import.meta.env.BASE_URL}icons.svg#icon-${name}`} />
    </svg>
  )
}
