import { Link } from 'react-router-dom'

const variants = {
  primary:       'bg-teal-600 text-white shadow-sm hover:bg-teal-700 hover:shadow-md hover:-translate-y-0.5 focus:ring-teal-500',
  secondary:     'bg-white text-teal-700 ring-1 ring-teal-200 shadow-sm hover:bg-teal-50 hover:shadow-md hover:-translate-y-0.5 focus:ring-teal-500',
  outline:       'border-2 border-teal-600 text-teal-600 hover:bg-teal-600 hover:text-white hover:-translate-y-0.5 focus:ring-teal-500',
  ghost:         'text-slate-600 hover:text-teal-700 hover:bg-teal-50 focus:ring-teal-500',
  // Use on dark/teal backgrounds — white button with dark teal text
  white:         'bg-white text-teal-700 shadow-sm hover:bg-teal-50 hover:shadow-md hover:-translate-y-0.5 focus:ring-white',
  // Use on dark/teal backgrounds — transparent outline with white text
  'outline-white': 'border-2 border-white text-white hover:bg-white hover:text-teal-700 hover:-translate-y-0.5 focus:ring-white',
}

function ReusableButton({ children, href, variant = 'primary', className = '', ...props }) {
  const base = 'inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 active:scale-95'
  const cls = `${base} ${variants[variant] ?? variants.primary} ${className}`

  if (href) {
    return <Link to={href} className={cls} {...props}>{children}</Link>
  }
  return <button type="button" className={cls} {...props}>{children}</button>
}

export default ReusableButton
