function ResponsiveImage({
  src,
  alt,
  containerClassName = '',
  imageClassName = '',
  roundedClassName = 'rounded-[1.5rem]',
  aspectRatio = '4 / 3',
}) {
  return (
    <div
      className={`relative overflow-hidden bg-slate-100 ${roundedClassName} ${containerClassName}`}
      style={{ aspectRatio }}
    >
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        className={`absolute inset-0 h-full w-full object-cover object-center ${imageClassName}`.trim()}
      />
    </div>
  )
}

export default ResponsiveImage
