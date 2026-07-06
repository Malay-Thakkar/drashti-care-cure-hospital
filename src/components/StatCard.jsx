import { useEffect, useRef, useState } from 'react'

function parseNumber(val) {
  const match = String(val).match(/[\d.]+/)
  return match ? parseFloat(match[0]) : 0
}

function useCountUp(target, duration = 1800, start = false) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    if (!start) return
    let startTime = null
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / duration, 1)
      const ease = 1 - Math.pow(1 - progress, 3)
      setCount(Math.floor(ease * target))
      if (progress < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [target, duration, start])
  return count
}

function StatCard({ value, label, description, icon: Icon }) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)
  const numericTarget = parseNumber(value)
  const suffix = String(value).replace(/[\d.]/g, '')
  const animated = useCountUp(numericTarget, 1800, inView)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true) },
      { threshold: 0.3 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className="group relative flex flex-col items-center justify-center rounded-3xl border-2 border-transparent bg-white px-6 py-8 text-center shadow-lg transition-all duration-300 hover:-translate-y-2 cursor-default"
      style={{ boxShadow: '0 4px 24px 0 rgba(0,0,0,0.07)' }}
      onMouseEnter={e => e.currentTarget.style.borderColor = '#e61b72'}
      onMouseLeave={e => e.currentTarget.style.borderColor = 'transparent'}
    >
      {Icon && (
        <div
          className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl transition-all duration-300"
          style={{ background: '#fdf0f6', color: '#e61b72' }}
          onMouseEnter={e => { e.currentTarget.style.background = '#e61b72'; e.currentTarget.style.color = '#fff' }}
          onMouseLeave={e => { e.currentTarget.style.background = '#fdf0f6'; e.currentTarget.style.color = '#e61b72' }}
        >
          <Icon className="h-6 w-6" />
        </div>
      )}
      <p className="font-heading text-4xl font-bold transition-all duration-300" style={{ color: '#1e3a6e' }}>
        {inView ? `${animated}${suffix}` : `0${suffix}`}
      </p>
      <p className="mt-2 text-sm font-semibold text-slate-700">{label}</p>
      {description && <p className="mt-1 text-xs text-slate-500">{description}</p>}
    </div>
  )
}

export default StatCard
