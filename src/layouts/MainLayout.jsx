import { Link, NavLink, useLocation } from 'react-router-dom'
import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  FiMenu, FiX, FiPhone, FiMail, FiMapPin, FiChevronDown,
  FiArrowRight, FiClock, FiUser,
} from 'react-icons/fi'
import { FaFacebookF, FaInstagram, FaWhatsapp, FaYoutube, FaHeart } from 'react-icons/fa'

const navLinks = [
  { name: 'Home', path: '/' },
  {
    name: 'About',
    path: '/about',
    children: [
      { name: 'About Us', path: '/about' },
      { name: 'Dr. Chintan Thakkar', path: '/doctors/chintan' },
      { name: 'Dr. Drashti Thakkar', path: '/doctors/drashti' },
      { name: 'Infrastructure', path: '/infrastructure' },
    ],
  },
  {
    name: 'Treatment',
    path: '/ivf-centre',
    children: [
      { name: '(IVF) In Vitro Fertilization', path: '/ivf-centre' },
      { name: 'IVF Cost', path: '/ivf-cost' },
      { name: 'Maternity', path: '/maternity' },
      { name: 'Laparoscopy', path: '/laparoscopy' },
    ],
  },
  {
    name: 'Resource',
    path: '/success-story',
    children: [
      { name: 'Success Story', path: '/success-story' },
      { name: 'Testimonials', path: '/testimonials' },
      { name: 'Gallery', path: '/gallery' },
      { name: 'FAQ', path: '/faq' },
      { name: 'Blog', path: '/blog' },
    ],
  },
]

const socialLinks = [
  { label: 'Instagram', icon: FaInstagram, href: 'https://www.instagram.com/drashti_gynec_hospital/', color: 'hover:text-pink-400' },
  { label: 'Facebook', icon: FaFacebookF, href: 'https://www.facebook.com/drashtihospitalvisnagar/', color: 'hover:text-blue-400' },
  { label: 'WhatsApp', icon: FaWhatsapp, href: 'https://wa.me/919558165965', color: 'hover:text-green-400' },
  { label: 'YouTube', icon: FaYoutube, href: 'https://www.youtube.com/@drchintanthakkar', color: 'hover:text-red-400' },
]

const footerServices = [
  { name: 'IVF & ICSI', path: '/ivf-centre' },
  { name: 'IVF Cost', path: '/ivf-cost' },
  { name: 'Maternity', path: '/maternity' },
  { name: 'Laparoscopy', path: '/laparoscopy' },
  { name: 'Infrastructure', path: '/infrastructure' },
  { name: 'Success Story', path: '/success-story' },
]

const purposeOptions = [
  'IVF / Test Tube Baby',
  'IUI Treatment',
  'ICSI Treatment',
  'Maternity / Delivery',
  'Laparoscopy',
  'General Consultation',
  'Other',
]

// ── Booking Popup ─────────────────────────────────────────────────────────────
function BookingPopup({ onClose }) {
  const [form, setForm] = useState({ name: '', age: '', phone: '', city: '', purpose: '' })
  const [submitted, setSubmitted] = useState(false)

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const submit = (e) => {
    e.preventDefault()
    const msg = encodeURIComponent(
      `Hello Drashti IVF Centre,\nName: ${form.name}\nAge: ${form.age}\nPhone: ${form.phone}\nCity: ${form.city}\nPurpose: ${form.purpose}`
    )
    window.open(`https://wa.me/919558165965?text=${msg}`, '_blank')
    setSubmitted(true)
    setTimeout(onClose, 2000)
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(0,0,0,0.55)', backdropFilter: 'blur(4px)' }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.92, y: 20 }}
        transition={{ duration: 0.3 }}
        className="relative w-full max-w-md rounded-3xl bg-white p-8 shadow-2xl"
      >
        <button
          onClick={onClose}
          className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 transition-colors"
        >
          <FiX className="h-4 w-4" />
        </button>

        {submitted ? (
          <div className="py-8 text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
              <span className="text-3xl">✅</span>
            </div>
            <h3 className="text-xl font-bold text-slate-900">Request Sent!</h3>
            <p className="mt-2 text-sm text-slate-500">We will contact you shortly.</p>
          </div>
        ) : (
          <>
            <div className="mb-5 text-center">
              <div className="mx-auto mb-3 flex h-20 w-20 items-center justify-center rounded-2xl bg-pink-50 ring-2 ring-pink-100">
                <img src="/images/logo.png" alt="Drashti Hospital Logo" className="h-16 w-16 object-contain" />
              </div>
              <h2 className="font-heading text-xl font-bold text-navy-700" style={{color:'#1e3a6e'}}>Drashti Care &amp; Cure Hospital</h2>
              <p className="text-xs font-semibold tracking-wide uppercase mt-0.5" style={{color:'#e61b72'}}>Where Hope&apos;s Live · Visnagar</p>
              <p className="mt-2 text-sm text-slate-500">Fill in your details &amp; we&apos;ll call you back</p>
            </div>

            <form onSubmit={submit} className="space-y-3">
              {[
                { label: 'Full Name', name: 'name', type: 'text', placeholder: 'Your full name', required: true },
                { label: 'Age', name: 'age', type: 'number', placeholder: 'Your age', required: true },
                { label: 'Phone Number', name: 'phone', type: 'tel', placeholder: '+91 XXXXX XXXXX', required: true },
                { label: 'City', name: 'city', type: 'text', placeholder: 'Your city', required: true },
              ].map((f) => (
                <div key={f.name}>
                  <label className="mb-1 block text-xs font-semibold text-slate-600">{f.label}</label>
                  <input
                    type={f.type}
                    name={f.name}
                    value={form[f.name]}
                    onChange={handle}
                    placeholder={f.placeholder}
                    required={f.required}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 outline-none focus:ring-2 transition-all" style={{outline:'none',borderColor:'',boxShadow:'none'}}
                  />
                </div>
              ))}
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-600">Purpose</label>
                <select
                  name="purpose"
                  value={form.purpose}
                  onChange={handle}
                  required
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 outline-none transition-all"
                >
                  <option value="">Select purpose...</option>
                  {purposeOptions.map((p) => <option key={p} value={p}>{p}</option>)}
                </select>
              </div>
              <button
                type="submit"
                className="mt-2 w-full rounded-xl py-3 text-sm font-bold text-white shadow-lg transition-all"
                style={{background:'linear-gradient(135deg,#e61b72,#c9155f)',boxShadow:'0 4px 16px rgba(230,27,114,0.35)'}}
              >
                Book Appointment via WhatsApp →
              </button>
            </form>
          </>
        )}
      </motion.div>
    </motion.div>
  )
}

// ── Dropdown ──────────────────────────────────────────────────────────────────
function DropdownMenu({ children, isOpen }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 8, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 8, scale: 0.97 }}
          transition={{ duration: 0.18 }}
          className="absolute left-0 top-full z-50 mt-2 w-56 rounded-2xl border border-slate-100 bg-white p-2 shadow-xl"
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function NavItem({ link }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)
  const location = useLocation()
  const isActive = location.pathname === link.path || (link.children && link.children.some(c => c.path === location.pathname))

  useEffect(() => {
    const handle = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false) }
    document.addEventListener('mousedown', handle)
    return () => document.removeEventListener('mousedown', handle)
  }, [])

  if (link.children) {
    return (
      <div ref={ref} className="relative" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
        <button
          className={`flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-all duration-200 ${isActive ? 'text-pink-600' : 'text-slate-700 hover:text-pink-600 hover:bg-pink-50'}`}
          onClick={() => setOpen(!open)}
        >
          {link.name}
          <FiChevronDown className={`h-3.5 w-3.5 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
        </button>
        <DropdownMenu isOpen={open}>
          {link.children.map((child) => (
            <NavLink
              key={child.path + child.name}
              to={child.path}
              className={({ isActive }) =>
                `flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-150 ${isActive ? 'bg-pink-50 text-pink-600' : 'text-slate-600 hover:bg-pink-50 hover:text-pink-600'}`
              }
              onClick={() => setOpen(false)}
            >
              <FiArrowRight className="h-3.5 w-3.5 opacity-40" />
              {child.name}
            </NavLink>
          ))}
        </DropdownMenu>
      </div>
    )
  }

  return (
    <NavLink
      to={link.path}
      className={({ isActive }) =>
        `rounded-lg px-3 py-2 text-sm font-medium transition-all duration-200 ${isActive ? 'bg-pink-50 text-pink-600' : 'text-slate-700 hover:text-pink-600 hover:bg-pink-50'}`
      }
    >
      {link.name}
    </NavLink>
  )
}

// ── Main Layout ───────────────────────────────────────────────────────────────
function MainLayout({ children }) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [showPopup, setShowPopup] = useState(false)
  const [mobileExpanded, setMobileExpanded] = useState(null)
  const location = useLocation()

  // Show popup only on home page after 1.5s delay
  useEffect(() => {
    if (location.pathname !== '/') return
    const t = setTimeout(() => setShowPopup(true), 1500)
    return () => clearTimeout(t)
  }, [location.pathname])

  useEffect(() => { setMobileOpen(false); setMobileExpanded(null) }, [location])

  useEffect(() => {
    const handle = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handle, { passive: true })
    return () => window.removeEventListener('scroll', handle)
  }, [])

  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      {/* Skip link */}
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-xl focus:bg-orange-600 focus:px-4 focus:py-2 focus:text-white">
        Skip to content
      </a>

      {/* Booking Popup */}
      <AnimatePresence>
        {showPopup && <BookingPopup onClose={() => setShowPopup(false)} />}
      </AnimatePresence>

      {/* Top bar */}
      <div className="px-4 py-2 text-center text-xs font-medium text-white/90" style={{background:'linear-gradient(90deg,#1e3a6e,#2d59bc)'}}>
        <span className="mr-2">🏥</span>
        Best IVF &amp; Fertility Hospital in Visnagar, Gujarat &nbsp;·&nbsp;
        <a href="tel:+916354628168" className="underline underline-offset-2 hover:text-white">Call: +91 6354628168</a>
        &nbsp;·&nbsp;
        <button onClick={() => setShowPopup(true)} className="underline underline-offset-2 hover:text-white">Book Free Consultation</button>
      </div>

      {/* Header */}
      <header className={`sticky top-0 z-40 transition-all duration-500 ${scrolled ? 'border-b border-slate-100/60 shadow-lg backdrop-blur-xl' : 'border-b border-transparent backdrop-blur-md'}`} style={{background: scrolled ? 'rgba(255,255,255,0.96)' : 'transparent'}}>
        <div className="section-container flex items-center justify-between gap-4 py-3 lg:py-3">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group" aria-label="Drashti Hospital - Home">
            <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-white shadow-md ring-1 ring-pink-100 transition-transform duration-200 group-hover:scale-105">
              <img src="/images/logo.png" alt="Drashti Hospital Logo" className="h-12 w-12 object-contain" />
            </div>
            <div>
              <p className="font-heading text-[0.95rem] font-bold leading-tight" style={{color: scrolled ? '#1e3a6e' : '#1e3a6e'}}>Drashti Care &amp; Cure Hospital</p>
              <p className="text-[0.68rem] font-semibold tracking-wider uppercase" style={{color:'#e61b72'}}>Where Hope&apos;s Live · Visnagar</p>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden flex-1 items-center justify-center gap-0.5 xl:flex" aria-label="Primary navigation">
            {navLinks.map((link) => <NavItem key={link.name} link={link} />)}
          </nav>

          {/* CTA */}
          <div className="hidden items-center gap-2 lg:flex">
            <a
              href="tel:+916354628168"
              className="flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition-all"
              style={{borderColor:'#adc0e9',background:'rgba(30,58,110,0.07)',color:'#1e3a6e'}}
            >
              <FiPhone className="h-4 w-4" />
              <span className="hidden xl:inline">Call Now</span>
            </a>
            <button
              onClick={() => setShowPopup(true)}
              className="rounded-xl px-5 py-2.5 text-sm font-bold text-white shadow-md transition-all"
              style={{background:'linear-gradient(135deg,#e61b72,#c9155f)',boxShadow:'0 4px 14px rgba(230,27,114,0.35)'}}
            >
              Book Appointment
            </button>
          </div>

          {/* Mobile toggle */}
          <button
            type="button"
            className="rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-slate-700 transition-colors hover:bg-slate-100 lg:hidden"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <FiX className="h-5 w-5" /> : <FiMenu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.22 }}
              className="overflow-hidden border-t border-slate-100 bg-white lg:hidden"
            >
              <div className="section-container py-4">
                <nav className="flex flex-col gap-1">
                  {navLinks.map((link) =>
                    link.children ? (
                      <div key={link.name}>
                        <button
                          className={`flex w-full items-center justify-between rounded-xl px-4 py-3 text-sm font-medium text-slate-700 hover:bg-pink-50 hover:text-pink-600`}
                          onClick={() => setMobileExpanded(mobileExpanded === link.name ? null : link.name)}
                        >
                          {link.name}
                          <FiChevronDown className={`h-4 w-4 transition-transform ${mobileExpanded === link.name ? 'rotate-180' : ''}`} />
                        </button>
                        <AnimatePresence>
                          {mobileExpanded === link.name && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              className="overflow-hidden pl-4"
                            >
                              {link.children.map((child) => (
                                <NavLink
                                  key={child.path + child.name}
                                  to={child.path}
                                  className={({ isActive }) =>
                                    `flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium ${isActive ? 'bg-pink-50 text-pink-600' : 'text-slate-600 hover:bg-pink-50'}`
                                  }
                                >
                                  <FiArrowRight className="h-3.5 w-3.5 opacity-50" />
                                  {child.name}
                                </NavLink>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    ) : (
                      <NavLink
                        key={link.path}
                        to={link.path}
                        className={({ isActive }) =>
                          `rounded-xl px-4 py-3 text-sm font-medium ${isActive ? 'bg-pink-50 text-pink-600' : 'text-slate-700 hover:bg-slate-50'}`
                        }
                      >
                        {link.name}
                      </NavLink>
                    )
                  )}
                </nav>
                <div className="mt-4 flex flex-col gap-3 border-t border-slate-100 pt-4">
                  <a href="tel:+916354628168" className="flex items-center justify-center gap-2 rounded-xl py-3 text-sm font-semibold" style={{border:'1px solid #adc0e9',background:'rgba(30,58,110,0.07)',color:'#1e3a6e'}}>
                    <FiPhone className="h-4 w-4" /> Call: +91 6354628168
                  </a>
                  <button onClick={() => { setShowPopup(true); setMobileOpen(false) }} className="rounded-xl py-3 text-center text-sm font-bold text-white" style={{background:'linear-gradient(135deg,#e61b72,#c9155f)'}}>
                    Book Appointment
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Content */}
      <main id="main-content" className="flex-1">{children}</main>

      {/* Footer */}
      <footer className="bg-slate-950 text-slate-300">
        <div className="border-b border-white/5" style={{background:'linear-gradient(90deg,#e61b72,#c9155f)'}}>
          <div className="section-container flex flex-col items-center justify-between gap-4 py-6 sm:flex-row">
            <div className="flex items-center gap-3">
              <FiClock className="h-5 w-5 text-pink-100 shrink-0" />
              <p className="text-sm font-medium text-white">Available 24/7 — Emergency care, consultations &amp; appointments</p>
            </div>
            <div className="flex items-center gap-3">
              <a href="tel:+916354628168" className="flex items-center gap-2 rounded-xl bg-white/15 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur transition-all hover:bg-white/25">
                <FiPhone className="h-4 w-4" /> +91 6354628168
              </a>
              <a href="https://wa.me/919558165965" target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-semibold transition-all hover:bg-pink-50" style={{color:'#c9155f'}}>
                <FaWhatsapp className="h-4 w-4" /> WhatsApp
              </a>
            </div>
          </div>
        </div>

        <div className="section-container grid gap-10 py-16 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Link to="/" className="mb-6 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 ring-1 ring-pink-500/30">
                <img src="/images/logo.png" alt="Logo" className="h-7 w-7 object-contain" />
              </div>
              <div>
                <p className="font-heading text-sm font-bold text-white">Drashti Gynec & IVF Centre</p>
                <p className="text-xs text-slate-400">Visnagar, Gujarat</p>
              </div>
            </Link>
            <p className="text-sm leading-7 text-slate-400">
              One of the leading fertility hospitals in Visnagar, Gujarat. Led by Dr. Chintan Thakkar — known for high success rates, ethical approach, and personalized care.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {socialLinks.map(({ label, icon: Icon, href, color }) => (
                <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label}
                  className={`flex h-9 w-9 items-center justify-center rounded-xl border border-slate-800 bg-slate-900 text-slate-400 transition-all duration-200 hover:border-slate-600 hover:bg-slate-800 ${color}`}>
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-widest text-slate-200">Treatments</h3>
            <ul className="mt-4 space-y-2.5">
              {footerServices.map((s) => (
                <li key={s.name}>
                  <Link to={s.path} className="flex items-center gap-2 text-sm text-slate-400 transition-colors hover:text-pink-400">
                    <FiArrowRight className="h-3.5 w-3.5 shrink-0" /> {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-widest text-slate-200">Quick Links</h3>
            <ul className="mt-4 space-y-2.5">
              {[
                { name: 'Home', path: '/' },
                { name: 'About Us', path: '/about' },
                { name: 'Doctors', path: '/doctors/chintan' },
                { name: 'Gallery', path: '/gallery' },
                { name: 'FAQ', path: '/faq' },
                { name: 'Blog', path: '/blog' },
                { name: 'Testimonials', path: '/testimonials' },
              ].map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="text-sm text-slate-400 transition-colors hover:text-pink-400">{link.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-widest text-slate-200">Contact</h3>
            <ul className="mt-4 space-y-4">
              <li className="flex items-start gap-3">
                <FiMapPin className="mt-0.5 h-4 w-4 shrink-0 text-pink-400" />
                <span className="text-sm leading-6 text-slate-400">Drashti Care &amp; Cure Hospital,<br />Visnagar, Gujarat - 384315</span>
              </li>
              <li className="flex items-center gap-3">
                <FiPhone className="h-4 w-4 shrink-0 text-pink-400" />
                <a href="tel:+916354628168" className="text-sm text-slate-400 transition-colors hover:text-pink-400">+91 6354628168</a>
              </li>
              <li className="flex items-center gap-3">
                <FiMail className="h-4 w-4 shrink-0 text-pink-400" />
                <a href="mailto:drashtihospital2020@gmail.com" className="break-all text-sm text-slate-400 transition-colors hover:text-pink-400">
                  drashtihospital2020@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5">
          <div className="section-container flex flex-col items-center justify-between gap-3 py-6 text-xs text-slate-500 sm:flex-row">
            <p>© {new Date().getFullYear()} Drashti Gynec & IVF Centre, Visnagar. All rights reserved.</p>
            <p className="flex items-center gap-1.5">Made with <FaHeart className="h-3 w-3 text-rose-400" /> for every family</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default MainLayout
