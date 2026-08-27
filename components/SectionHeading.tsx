type Props = {
  title: string
  meta?: string
  /** The original design pairs a tighter bottom margin with gallery sections. */
  compact?: boolean
  italic?: boolean
}

export default function SectionHeading({ title, meta, compact, italic = true }: Props) {
  return (
    <div
      className={`${
        compact ? 'mb-12' : 'mb-16'
      } flex flex-wrap items-baseline justify-between gap-4 border-b border-border pb-8`}
    >
      <h2 className={`font-display text-4xl${italic ? ' italic' : ''}`}>{title}</h2>
      {meta ? <span className='eyebrow text-muted-foreground'>{meta}</span> : null}
    </div>
  )
}
