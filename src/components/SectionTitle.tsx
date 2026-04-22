interface SectionTitleProps {
  eyebrow: string
  title: string
  copy: string
  aside?: string
}

export function SectionTitle({
  eyebrow,
  title,
  copy,
  aside,
}: SectionTitleProps) {
  return (
    <div className="section-heading">
      <div>
        <p className="section-heading__eyebrow">{eyebrow}</p>
        <h2 className="section-heading__title">{title}</h2>
        <p className="section-heading__copy">{copy}</p>
      </div>
      {aside ? <p className="section-heading__aside">{aside}</p> : null}
    </div>
  )
}
