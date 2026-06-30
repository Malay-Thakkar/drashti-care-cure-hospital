import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiChevronDown } from 'react-icons/fi'
import MainLayout from '../layouts/MainLayout'
import SectionHeading from '../components/SectionHeading'
import ReusableButton from '../components/ReusableButton'
import SEO from '../components/SEO'

const faqs = [
  {
    question: 'How do I book an appointment?',
    answer: 'You can book through our contact form on this website, call us directly at +91 9558165965, or message us on WhatsApp. We typically respond within a few hours.',
  },
  {
    question: 'Do you offer IVF treatment?',
    answer: 'Yes, we offer comprehensive IVF, ICSI, and IUI treatment plans with personalized support throughout your journey. Dr. Chintan Thakkar has 11+ years of experience in fertility care.',
  },
  {
    question: 'Do you treat high-risk pregnancy cases?',
    answer: 'Yes, we provide specialist monitoring and a dedicated care plan for high-risk pregnancy cases including twins, gestational diabetes, and pre-eclampsia.',
  },
  {
    question: 'What dental services are available?',
    answer: 'We offer dental implants, cosmetic dentistry (veneers, whitening), general dentistry, and orthodontic treatments. Dr. Drashti Thakkar leads our dental department.',
  },
  {
    question: 'What is the cost of IVF treatment?',
    answer: 'IVF costs vary depending on the individual treatment protocol. We offer transparent pricing and can discuss a detailed cost breakdown during your initial consultation.',
  },
  {
    question: 'Is the hospital open on weekends?',
    answer: 'Yes, we are open 7 days a week for consultations and emergency care. Please call ahead to confirm specific timings.',
  },
]

function FAQItem({ faq, isOpen, toggle }) {
  return (
    <div
      className={`overflow-hidden rounded-2xl border transition-all duration-200 ${isOpen ? 'border-teal-200 bg-teal-50' : 'border-slate-100 bg-white'} shadow-soft`}
    >
      <button
        type="button"
        className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
        onClick={toggle}
        aria-expanded={isOpen}
      >
        <span className={`font-heading text-base font-semibold ${isOpen ? 'text-teal-700' : 'text-slate-900'}`}>
          {faq.question}
        </span>
        <FiChevronDown
          className={`h-5 w-5 shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180 text-teal-600' : 'text-slate-400'}`}
        />
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden"
          >
            <p className="px-6 pb-5 text-sm leading-7 text-slate-600">{faq.answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function FAQ() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <MainLayout>
      <SEO title="FAQ" description="Answers to common questions about appointments, fertility, and dental care at Drashti Care & Cure Hospital." path="/faq" />

      {/* Hero */}
      <section className="section-padding bg-gradient-to-br from-teal-700 to-teal-900 text-white">
        <div className="section-container text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <SectionHeading
              eyebrow="FAQ"
              title="Answers to common questions about our care."
              description="We make it easy to understand your options, treatments, and next steps."
              centered
              light
            />
          </motion.div>
        </div>
      </section>

      {/* FAQ accordion */}
      <section className="section-padding bg-slate-50">
        <div className="section-container max-w-3xl">
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <FAQItem
                key={faq.question}
                faq={faq}
                isOpen={openIndex === i}
                toggle={() => setOpenIndex(openIndex === i ? -1 : i)}
              />
            ))}
          </div>
          <div className="mt-12 rounded-3xl border border-teal-100 bg-white p-8 text-center shadow-soft">
            <p className="font-heading text-lg font-bold text-slate-900">Still have questions?</p>
            <p className="mt-2 text-sm text-slate-500">Our team is happy to help you with any queries before your consultation.</p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
              <ReusableButton href="/contact" variant="primary">Contact Us</ReusableButton>
              <a href="tel:+919558165965" className="btn-outline">Call +91 9558165965</a>
            </div>
          </div>
        </div>
      </section>
    </MainLayout>
  )
}

export default FAQ
