function SectionHeading({ eyebrow, title, description, centered = false, light = false }) {
  const alignment = centered ? 'text-center mx-auto' : 'text-left'
  const eyebrowColor = light ? 'text-teal-300' : 'text-teal-600'
  const lineColor = light ? 'bg-teal-400' : 'bg-teal-400'
  const titleColor = light ? 'text-white' : 'text-slate-900'
  const descColor = light ? 'text-slate-300' : 'text-slate-500'

  return (
    <div className={`max-w-3xl ${alignment}`}>
      {eyebrow && (
        <p className={`mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest ${eyebrowColor}`}>
          <span className={`h-px w-5 ${lineColor} inline-block`} />
          {eyebrow}
          <span className={`h-px w-5 ${lineColor} inline-block`} />
        </p>
      )}
      <h2 className={`font-heading text-3xl font-bold sm:text-4xl ${titleColor}`}>{title}</h2>
      {description && (
        <p className={`mt-4 text-lg leading-8 ${descColor}`}>{description}</p>
      )}
    </div>
  )
}

export default SectionHeading
