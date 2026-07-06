import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { motion } from 'framer-motion'
import { FiPhone, FiMail, FiMapPin, FiCheckCircle, FiAlertCircle, FiUser, FiMessageSquare, FiHash } from 'react-icons/fi'
import { FaWhatsapp } from 'react-icons/fa'
import MainLayout from '../layouts/MainLayout'
import SectionHeading from '../components/SectionHeading'
import SEO from '../components/SEO'

const schema = z.object({
  fullName: z.string().min(2, 'Please enter your full name'),
  age: z.string().min(1, 'Please enter your age'),
  mobile: z.string().min(10, 'Please enter a valid mobile number'),
  city: z.string().min(2, 'Please enter your city'),
  question: z.string().min(10, 'Please share your concern briefly'),
})

const contactInfo = [
  { icon: FiPhone, label: 'Phone', value: '+91 6354628168', href: 'tel:+916354628168' },
  { icon: FiMail, label: 'Email', value: 'info@drashticareandcure.com', href: 'mailto:info@drashticareandcure.com' },
  { icon: FiMapPin, label: 'Address', value: 'Visnagar, Gujarat - 384315', href: null },
]

function InputField({ id, label, error, placeholder, icon: Icon, ...rest }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 flex items-center gap-1.5 text-sm font-semibold text-slate-700">
        {Icon && <Icon className="h-3.5 w-3.5 text-slate-400" />}
        {label}
      </label>
      <input
        id={id}
        placeholder={placeholder}
        className={`input-field ${error ? 'border-red-300 focus:border-red-400 focus:ring-red-100' : ''}`}
        {...rest}
      />
      {error && (
        <p className="mt-1.5 flex items-center gap-1 text-xs text-red-600">
          <FiAlertCircle className="h-3.5 w-3.5" /> {error}
        </p>
      )}
    </div>
  )
}

function Contact() {
  const [status, setStatus] = useState('idle')
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm({ resolver: zodResolver(schema) })

  const onSubmit = async (data) => {
    setStatus('loading')
    try {
      const response = await fetch(import.meta.env.VITE_FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (response.ok) { setStatus('success'); reset() }
      else setStatus('error')
    } catch {
      setStatus('error')
    }
  }

  return (
    <MainLayout>
      <SEO title="Contact" description="Contact Drashti Care & Cure Hospital for appointments, consultations, and care inquiries." path="/contact" />

      {/* Hero */}
      <section className="section-padding bg-gradient-to-br from-teal-700 to-teal-900 text-white">
        <div className="section-container text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <SectionHeading
              eyebrow="Contact us"
              title="Let's plan your next step with care."
              description="Share your concern and our team will connect with you about the right treatment option."
              centered
              light
            />
          </motion.div>
        </div>
      </section>

      {/* Contact grid */}
      <section className="section-padding bg-slate-50">
        <div className="section-container grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:items-start">

          {/* Left — contact info */}
          <div className="space-y-6">
            <div className="rounded-3xl border border-slate-100 bg-white p-8 shadow-soft">
              <h2 className="font-heading text-xl font-bold text-slate-900">Get in touch</h2>
              <p className="mt-2 text-sm text-slate-500">We're available every day — call, email, or message us.</p>
              <div className="mt-6 space-y-5">
                {contactInfo.map(({ icon: Icon, label, value, href }) => (
                  <div key={label} className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-50">
                      <Icon className="h-5 w-5 text-teal-600" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">{label}</p>
                      {href ? (
                        <a href={href} className="mt-0.5 text-sm font-medium text-slate-700 hover:text-teal-600 transition-colors">{value}</a>
                      ) : (
                        <p className="mt-0.5 text-sm font-medium text-slate-700">{value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <a
              href="https://wa.me/919558165965"
              target="_blank"
              rel="noreferrer"
              className="flex w-full items-center gap-4 rounded-3xl border border-green-100 bg-green-50 p-6 transition-all hover:bg-green-100 hover:shadow-soft"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-green-500 text-white">
                <FaWhatsapp className="h-6 w-6" />
              </div>
              <div>
                <p className="font-heading text-base font-bold text-green-800">Chat on WhatsApp</p>
                <p className="text-sm text-green-600">Quick responses, 7 days a week</p>
              </div>
            </a>

            {/* Hours */}
            <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-soft">
              <h3 className="font-heading text-sm font-bold text-slate-900 mb-4">Clinic Hours</h3>
              <div className="space-y-2 text-sm">
                {[
                  ['Mon – Sat', '9:00 AM – 8:00 PM'],
                  ['Sunday', '10:00 AM – 2:00 PM'],
                  ['Emergency', '24 / 7'],
                ].map(([day, time]) => (
                  <div key={day} className="flex items-center justify-between">
                    <span className="text-slate-500">{day}</span>
                    <span className="font-semibold text-slate-900">{time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right — form */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="rounded-4xl border border-slate-100 bg-white p-8 shadow-soft-md"
          >
            <h2 className="font-heading text-xl font-bold text-slate-900">Send us a message</h2>
            <p className="mt-1 text-sm text-slate-500">Fill in the form and we'll contact you shortly.</p>

            <form onSubmit={handleSubmit(onSubmit)} className="mt-7 space-y-5" noValidate>
              <div className="grid gap-5 sm:grid-cols-2">
                <InputField
                  id="fullName"
                  label="Full Name"
                  placeholder="Your full name"
                  icon={FiUser}
                  error={errors.fullName?.message}
                  {...register('fullName')}
                />
                <InputField
                  id="age"
                  label="Age"
                  placeholder="Your age"
                  icon={FiHash}
                  error={errors.age?.message}
                  {...register('age')}
                />
                <InputField
                  id="mobile"
                  label="Mobile Number"
                  placeholder="+91 XXXXX XXXXX"
                  icon={FiPhone}
                  error={errors.mobile?.message}
                  {...register('mobile')}
                />
                <InputField
                  id="city"
                  label="City / Village"
                  placeholder="Your city"
                  icon={FiMapPin}
                  error={errors.city?.message}
                  {...register('city')}
                />
              </div>

              <div>
                <label htmlFor="question" className="mb-1.5 flex items-center gap-1.5 text-sm font-semibold text-slate-700">
                  <FiMessageSquare className="h-3.5 w-3.5 text-slate-400" />
                  Your Concern
                </label>
                <textarea
                  id="question"
                  rows={5}
                  placeholder="Describe your concern or question..."
                  className={`input-field resize-none ${errors.question ? 'border-red-300' : ''}`}
                  {...register('question')}
                />
                {errors.question && (
                  <p className="mt-1.5 flex items-center gap-1 text-xs text-red-600">
                    <FiAlertCircle className="h-3.5 w-3.5" /> {errors.question.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-primary w-full py-3.5 text-base disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </button>

              {status === 'success' && (
                <div className="flex items-center gap-3 rounded-2xl bg-green-50 border border-green-100 p-4">
                  <FiCheckCircle className="h-5 w-5 text-green-600 shrink-0" />
                  <p className="text-sm font-medium text-green-700">Your message was sent! We'll be in touch soon.</p>
                </div>
              )}
              {status === 'error' && (
                <div className="flex items-center gap-3 rounded-2xl bg-red-50 border border-red-100 p-4">
                  <FiAlertCircle className="h-5 w-5 text-red-500 shrink-0" />
                  <p className="text-sm font-medium text-red-700">Something went wrong. Please try again or call us directly.</p>
                </div>
              )}
            </form>
          </motion.div>
        </div>
      </section>
    </MainLayout>
  )
}

export default Contact
