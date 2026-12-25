// `size` is in px at the default text size; set in rem, so icons grow with the text.
// One symbol of public/icons.svg, decorative: the label belongs to the element around it.
export function Icon({ name, size = 24 }: { name: string; size?: number }) {
  const side = `${size / 16}rem`
  return (
    <svg className="icon" width={side} height={side} aria-hidden="true">
      <use href={`${import.meta.env.BASE_URL}icons.svg#icon-${name}`} />
    </svg>
  )
}
