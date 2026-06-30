import { Link, NavLink, useLocation } from 'react-router-dom'
import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  FiMenu, FiX, FiPhone, FiMail, FiMapPin, FiChevronDown,
  FiArrowRight, FiClock,
} from 'react-icons/fi'
import {
  FaFacebookF, FaInstagram, FaWhatsapp, FaYoutube, FaHeart,
} from 'react-icons/fa'
import { FaHeartPulse } from 'react-icons/fa6'

const navLinks = [
  { name: 'Home',         path: '/' },
  { name: 'About',        path: '/about' },
  {
    name: 'Services',
    path: '/services',
    children: [
      { name: 'All Services',     path: '/services' },
      { name: 'IVF Centre',       path: '/ivf-centre' },
      { name: 'Dental Care',      path: '/dental-care' },
      { name: 'Laparoscopy',      path: '/services' },
      { name: 'High Risk Pregnancy', path: '/services' },
    ],
  },
  { name: 'Doctors',       path: '/doctors' },
  { name: 'Facilities',    path: '/facilities' },
  { name: 'Gallery',       path: '/gallery' },
  { name: 'Testimonials',  path: '/testimonials' },
  { name: 'Blog',          path: '/blog' },
  { name: 'FAQ',           path: '/faq' },
  { name: 'Contact',       path: '/contact' },
]

const socialLinks = [
  { label: 'Instagram', icon: FaInstagram,  href: 'https://www.instagram.com/drashti_gynec_hospital/',   color: 'hover:text-pink-400' },
  { label: 'Facebook',  icon: FaFacebookF,  href: 'https://www.facebook.com/drashtihospitalvisnagar/',   color: 'hover:text-blue-400' },
  { label: 'WhatsApp',  icon: FaWhatsapp,   href: 'https://wa.me/919558165965',                           color: 'hover:text-green-400' },
  { label: 'YouTube',   icon: FaYoutube,    href: 'https://www.youtube.com/@drchintanthakkar',            color: 'hover:text-red-400' },
]

const footerServices = [
  { name: 'IVF & ICSI',           path: '/ivf-centre' },
  { name: 'High Risk Pregnancy',  path: '/services' },
  { name: 'Laparoscopy',          path: '/services' },
  { name: 'Dental Implants',      path: '/dental-care' },
  { name: 'Cosmetic Dentistry',   path: '/dental-care' },
  { name: 'Multi-Speciality Care',path: '/services' },
]

function DropdownMenu({ children, isOpen }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 8, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 8, scale: 0.97 }}
          transition={{ duration: 0.18 }}
          className="absolute left-0 top-full z-50 mt-2 w-52 rounded-2xl border border-slate-100 bg-white p-2 shadow-soft-lg"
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
    function handle(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', handle)
    return () => document.removeEventListener('mousedown', handle)
  }, [])

  if (link.children) {
    return (
      <div ref={ref} className="relative" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
        <button
          className={`flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-all duration-200 ${
            isActive ? 'text-teal-700' : 'text-slate-600 hover:text-teal-700 hover:bg-teal-50'
          }`}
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
                `flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-150 ${
                  isActive ? 'bg-teal-50 text-teal-700' : 'text-slate-600 hover:bg-slate-50 hover:text-teal-700'
                }`
              }
              onClick={() => setOpen(false)}
            >
              <FiArrowRight className="h-3.5 w-3.5 opacity-50" />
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
        `rounded-lg px-3 py-2 text-sm font-medium transition-all duration-200 ${
          isActive ? 'bg-teal-50 text-teal-700' : 'text-slate-600 hover:text-teal-700 hover:bg-teal-50'
        }`
      }
    >
      {link.name}
    </NavLink>
  )
}

function MainLayout({ children }) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [mobileServiceOpen, setMobileServiceOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setMobileOpen(false)
    setMobileServiceOpen(false)
  }, [location])

  useEffect(() => {
    const handle = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handle, { passive: true })
    return () => window.removeEventListener('scroll', handle)
  }, [])

  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-xl focus:bg-teal-700 focus:px-4 focus:py-2 focus:text-white focus:shadow-lg"
      >
        Skip to content
      </a>

      {/* Top announcement bar */}
      <div className="bg-gradient-to-r from-teal-700 to-teal-600 px-4 py-2 text-center text-xs font-medium text-white/90">
        <span className="mr-2">🏥</span>
        Open 24/7 for Emergency Care &nbsp;·&nbsp;
        <a href="tel:+919558165965" className="underline underline-offset-2 hover:text-white">
          Call: +91 9558165965
        </a>
        &nbsp;·&nbsp; Visnagar, Gujarat
      </div>

      {/* Main header */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'border-b border-slate-200/80 bg-white/95 shadow-soft backdrop-blur-lg'
            : 'border-b border-transparent bg-white/95 backdrop-blur-lg'
        }`}
      >
        <div className="section-container flex items-center justify-between gap-4 py-3 lg:py-4">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group" aria-label="Drashti Care & Cure Hospital - Home">
            <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-600 to-teal-700 shadow-glow-teal-sm transition-transform duration-200 group-hover:scale-105">
              <img src="/images/logo.png" alt="" className="h-8 w-8 object-contain" aria-hidden="true" />
            </div>
            <div>
              <p className="font-heading text-[0.95rem] font-bold leading-tight text-slate-900">
                Drashti Care & Cure
              </p>
              <p className="text-[0.7rem] font-medium tracking-wide text-teal-600 uppercase">
                Hospital & IVF Centre
              </p>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden flex-1 items-center justify-center gap-0.5 xl:flex" aria-label="Primary navigation">
            {navLinks.map((link) => (
              <NavItem key={link.path} link={link} />
            ))}
          </nav>

          {/* CTA buttons */}
          <div className="hidden items-center gap-3 lg:flex">
            <a
              href="tel:+919558165965"
              className="flex items-center gap-2 rounded-xl border border-teal-100 bg-teal-50 px-4 py-2.5 text-sm font-semibold text-teal-700 transition-all duration-200 hover:bg-teal-100 hover:shadow-sm"
            >
              <FiPhone className="h-4 w-4" />
              <span className="hidden xl:inline">Call Now</span>
            </a>
            <Link
              to="/contact"
              className="btn-primary px-5 py-2.5 text-sm"
            >
              Book Appointment
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            type="button"
            className="rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-slate-700 transition-colors hover:bg-slate-100 lg:hidden"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'}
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
                <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
                  {navLinks.map((link) =>
                    link.children ? (
                      <div key={link.path}>
                        <button
                          className="flex w-full items-center justify-between rounded-xl px-4 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50"
                          onClick={() => setMobileServiceOpen((v) => !v)}
                        >
                          {link.name}
                          <FiChevronDown className={`h-4 w-4 transition-transform ${mobileServiceOpen ? 'rotate-180' : ''}`} />
                        </button>
                        <AnimatePresence>
                          {mobileServiceOpen && (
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
                                    `flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium ${
                                      isActive ? 'bg-teal-50 text-teal-700' : 'text-slate-600 hover:bg-slate-50'
                                    }`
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
                          `rounded-xl px-4 py-3 text-sm font-medium ${
                            isActive ? 'bg-teal-50 text-teal-700' : 'text-slate-700 hover:bg-slate-50'
                          }`
                        }
                      >
                        {link.name}
                      </NavLink>
                    )
                  )}
                </nav>
                <div className="mt-4 flex flex-col gap-3 border-t border-slate-100 pt-4">
                  <a
                    href="tel:+919558165965"
                    className="flex items-center justify-center gap-2 rounded-xl border border-teal-200 bg-teal-50 py-3 text-sm font-semibold text-teal-700"
                  >
                    <FiPhone className="h-4 w-4" />
                    Call: +91 9558165965
                  </a>
                  <Link to="/contact" className="btn-primary py-3 text-center text-sm">
                    Book Appointment
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Page content */}
      <main id="main-content" className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-slate-950 text-slate-300">
        {/* Footer CTA strip */}
        <div className="border-b border-white/5 bg-gradient-to-r from-teal-700 to-teal-600">
          <div className="section-container flex flex-col items-center justify-between gap-4 py-6 sm:flex-row">
            <div className="flex items-center gap-3">
              <FiClock className="h-5 w-5 text-teal-200 shrink-0" />
              <p className="text-sm font-medium text-white">
                Available 24/7 — Emergency care, consultations & appointments
              </p>
            </div>
            <div className="flex items-center gap-3">
              <a
                href="tel:+919558165965"
                className="flex items-center gap-2 rounded-xl bg-white/15 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur transition-all hover:bg-white/25"
              >
                <FiPhone className="h-4 w-4" />
                +91 9558165965
              </a>
              <a
                href="https://wa.me/919558165965"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-teal-700 transition-all hover:bg-teal-50"
              >
                <FaWhatsapp className="h-4 w-4" />
                WhatsApp
              </a>
            </div>
          </div>
        </div>

        {/* Main footer grid */}
        <div className="section-container grid gap-10 py-16 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          {/* Brand column */}
          <div>
            <Link to="/" className="mb-6 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-teal-600/20 ring-1 ring-teal-500/30">
                <img src="/images/logo.png" alt="Logo" className="h-7 w-7 object-contain" />
              </div>
              <div>
                <p className="font-heading text-sm font-bold text-white">Drashti Care & Cure</p>
                <p className="text-xs text-slate-400">Hospital & IVF Centre</p>
              </div>
            </Link>
            <p className="text-sm leading-7 text-slate-400">
              A trusted destination for IVF, laparoscopy, high-risk pregnancy care, and advanced dental treatments in Visnagar, Gujarat.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {socialLinks.map(({ label, icon: Icon, href, color }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className={`flex h-9 w-9 items-center justify-center rounded-xl border border-slate-800 bg-slate-900 text-slate-400 transition-all duration-200 hover:border-slate-600 hover:bg-slate-800 ${color}`}
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-widest text-slate-200">Services</h3>
            <ul className="mt-4 space-y-2.5">
              {footerServices.map((s) => (
                <li key={s.name}>
                  <Link
                    to={s.path}
                    className="flex items-center gap-2 text-sm text-slate-400 transition-colors hover:text-teal-400"
                  >
                    <FiArrowRight className="h-3.5 w-3.5 shrink-0 opacity-0 transition-opacity group-hover:opacity-100" />
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-widest text-slate-200">Quick Links</h3>
            <ul className="mt-4 space-y-2.5">
              {navLinks.filter(l => !l.children).slice(0, 7).map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm text-slate-400 transition-colors hover:text-teal-400"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-widest text-slate-200">Contact</h3>
            <ul className="mt-4 space-y-4">
              <li className="flex items-start gap-3">
                <FiMapPin className="mt-0.5 h-4 w-4 shrink-0 text-teal-500" />
                <span className="text-sm leading-6 text-slate-400">
                  Drashti Care & Cure Hospital,<br />Visnagar, Gujarat - 384315
                </span>
              </li>
              <li className="flex items-center gap-3">
                <FiPhone className="h-4 w-4 shrink-0 text-teal-500" />
                <a href="tel:+919558165965" className="text-sm text-slate-400 transition-colors hover:text-teal-400">
                  +91 9558165965
                </a>
              </li>
              <li className="flex items-center gap-3">
                <FiMail className="h-4 w-4 shrink-0 text-teal-500" />
                <a href="mailto:info@drashticareandcure.com" className="break-all text-sm text-slate-400 transition-colors hover:text-teal-400">
                  info@drashticareandcure.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Footer bottom */}
        <div className="border-t border-white/5">
          <div className="section-container flex flex-col items-center justify-between gap-3 py-6 text-xs text-slate-500 sm:flex-row">
            <p>© {new Date().getFullYear()} Drashti Care & Cure Hospital. All rights reserved.</p>
            <p className="flex items-center gap-1.5">
              Made with <FaHeart className="h-3 w-3 text-rose-400" /> for patient care
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default MainLayout
