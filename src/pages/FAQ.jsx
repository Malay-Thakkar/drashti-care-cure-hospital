import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiChevronDown, FiPhone } from 'react-icons/fi'
import { FaWhatsapp } from 'react-icons/fa'
import MainLayout from '../layouts/MainLayout'
import SEO from '../components/SEO'
import { supabase } from '../lib/supabase'

const defaultFaqs = [
  { question: 'How do I book an appointment?', answer: 'You can call us at +91 6354628168, WhatsApp us, or use the Book Appointment button on our website. We respond within a few hours.' },
  { question: 'What is IVF treatment?', answer: 'IVF (In Vitro Fertilization) is a process where eggs are retrieved, fertilized with sperm in a lab, and the resulting embryo is transferred to the uterus. Dr. Chintan Thakkar has performed 7500+ IVF cycles with 80–85% success rate.' },
  { question: 'What is the cost of IVF treatment?', answer: 'IVF costs vary depending on your diagnosis, age, and treatment protocol. We believe in complete transparency — call us for a detailed cost breakdown with no hidden charges.' },
  { question: 'How many IVF cycles may I need?', answer: 'This depends on various factors including age, egg quality, and diagnosis. Many couples succeed in 1–2 cycles. Dr. Chintan will advise you based on your individual case.' },
  { question: 'Do you treat male infertility?', answer: 'Yes. Male factor infertility accounts for ~40% of cases. We offer semen analysis, ICSI, TESA/PESA sperm retrieval, and complete male fertility management.' },
  { question: 'Is the hospital open on weekends?', answer: 'Yes, we are open 7 days a week. Emergency care is available 24/7. Call +91 6354628168 to confirm specific consultation timings.' },
  { question: 'What is the difference between IVF and IUI?', answer: 'IUI is a simpler procedure where sperm is placed directly into the uterus. IVF involves fertilizing eggs in a lab. IUI is usually tried first; IVF is recommended for more complex cases.' },
  { question: 'Do you offer free consultation?', answer: 'Yes, we offer initial consultations. Contact us via phone or WhatsApp to schedule your visit with Dr. Chintan Thakkar.' },
]

function FAQItem({ faq, isOpen, toggle }) {
  return (
    <div className={`overflow-hidden rounded-2xl border-2 transition-all duration-200 ${isOpen ? 'border-primary-400 bg-primary-50' : 'border-slate-100 bg-white'} shadow-sm`}>
      <button type="button" className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left" onClick={toggle} aria-expanded={isOpen}>
        <span className={`font-heading text-base font-semibold ${isOpen ? 'text-primary-600' : 'text-slate-900'}`}>{faq.question}</span>
        <FiChevronDown className={`h-5 w-5 shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180 text-primary-500' : 'text-slate-400'}`} />
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.22 }} className="overflow-hidden">
            <p className="px-6 pb-5 text-sm leading-7 text-slate-600">{faq.answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function FAQ() {
  const [openIndex, setOpenIndex] = useState(0)
  const [faqs, setFaqs] = useState(defaultFaqs)

  useEffect(() => {
    supabase.from('faqs').select('*').eq('is_published', true).order('sort_order', { ascending: true })
      .then(({ data }) => { if (data && data.length > 0) setFaqs(data) })
  }, [])

  return (
    <MainLayout>
      <SEO title="FAQ | Drashti IVF Centre Visnagar" description="Frequently asked questions about IVF treatment, fertility, cost, and appointments at Drashti IVF Centre, Visnagar, Gujarat." path="/faq" />

      <section className="bg-gradient-to-br from-slate-950 to-slate-800 py-20 text-white text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <span className="mb-3 inline-block rounded-full bg-primary-500/20 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-primary-400">FAQ</span>
          <h1 className="font-heading text-4xl font-bold sm:text-5xl">Frequently Asked Questions</h1>
          <p className="mx-auto mt-4 max-w-xl text-slate-300">Everything you need to know about fertility treatment, IVF, and our services.</p>
        </motion.div>
      </section>

      <section className="section-padding bg-slate-50">
        <div className="section-container max-w-3xl">
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <FAQItem key={faq.question || i} faq={faq} isOpen={openIndex === i} toggle={() => setOpenIndex(openIndex === i ? -1 : i)} />
            ))}
          </div>
          <div className="mt-12 rounded-3xl border-2 border-primary-100 bg-white p-8 text-center shadow-md">
            <p className="font-heading text-lg font-bold text-slate-900">Still have questions?</p>
            <p className="mt-2 text-sm text-slate-500">Our team is happy to help you before your consultation. Call or WhatsApp us anytime.</p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
              <a href="tel:+916354628168" className="inline-flex items-center gap-2 rounded-xl bg-primary-500 px-6 py-3 text-sm font-bold text-white hover:bg-primary-600 transition-colors">
                <FiPhone /> Call: +91 6354628168
              </a>
              <a href="https://wa.me/919558165965" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl border-2 border-primary-400 px-6 py-3 text-sm font-bold text-primary-600 hover:bg-primary-50 transition-colors">
                <FaWhatsapp /> WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      </section>
    </MainLayout>
  )
}

export default FAQ
