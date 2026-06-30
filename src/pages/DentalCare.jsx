import { motion } from 'framer-motion'
import { FiArrowRight, FiCheckCircle } from 'react-icons/fi'
import { FaTooth } from 'react-icons/fa'
import MainLayout from '../layouts/MainLayout'
import SectionHeading from '../components/SectionHeading'
import ReusableButton from '../components/ReusableButton'
import SEO from '../components/SEO'

const specialties = [
  { name: 'Dental Implants', desc: 'Titanium implants that look and feel like natural teeth for a lasting smile.' },
  { name: 'Cosmetic Dentistry', desc: 'Veneers, whitening, and smile makeovers for a confident appearance.' },
  { name: 'General Dentistry', desc: 'Regular cleanings, fillings, and preventive care for lifelong oral health.' },
  { name: 'Orthodontics', desc: 'Braces and aligners to straighten teeth for better function and aesthetics.' },
]

function DentalCare() {
  return (
    <MainLayout>
      <SEO title="Dental Care" description="Implants, cosmetic dentistry, and preventive dental care at Drashti Care & Cure Hospital." path="/dental-care" />

      {/* Hero */}
      <section className="section-padding bg-gradient-to-br from-blue-700 to-blue-900 text-white">
        <div className="section-container grid gap-12 lg:grid-cols-[1fr_1fr] lg:items-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <SectionHeading
              eyebrow="Dental care"
              title="Precision dentistry with a luxury, comfort-first experience."
              description="Advanced treatment planning combined with gentle, patient-centered care for long-lasting results."
              light
            />
            <p className="mt-6 text-blue-200 leading-7">
              From implants and cosmetic procedures to general dental care, we focus on health, aesthetics, and restoring your confidence.
            </p>
            <div className="mt-8">
              <ReusableButton href="/contact" variant="primary" className="text-blue-700 hover:bg-blue-50">
                Book Dental Consultation <FiArrowRight />
              </ReusableButton>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.1 }}>
            <div className="rounded-4xl border border-white/15 bg-white/10 p-8 backdrop-blur">
              <div className="flex items-center gap-3 mb-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-400/20">
                  <FaTooth className="h-5 w-5 text-blue-200" />
                </div>
                <h3 className="font-heading text-xl font-bold text-white">Our Specialties</h3>
              </div>
              <ul className="space-y-4">
                {specialties.map((s) => (
                  <li key={s.name} className="flex items-start gap-3">
                    <FiCheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-blue-300" />
                    <div>
                      <p className="font-semibold text-white text-sm">{s.name}</p>
                      <p className="text-xs text-blue-200 mt-0.5">{s.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Why choose */}
      <section className="section-padding bg-white">
        <div className="section-container">
          <SectionHeading eyebrow="Our approach" title="Dental care that puts you at ease." centered />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              { title: 'Pain-Free Procedures', desc: 'Modern anaesthesia and gentle techniques for a comfortable visit.' },
              { title: 'Expert Surgeon', desc: 'Dr. Drashti Thakkar brings precision and artistry to every case.' },
              { title: 'Lasting Results', desc: 'High-quality materials and careful planning for durable outcomes.' },
            ].map(({ title, desc }) => (
              <div key={title} className="rounded-3xl border border-slate-100 bg-slate-50 p-7 shadow-soft text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50">
                  <FaTooth className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="mt-5 font-heading text-lg font-bold text-slate-900">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-500">{desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <ReusableButton href="/contact" variant="primary">Book Your Appointment</ReusableButton>
          </div>
        </div>
      </section>
    </MainLayout>
  )
}

export default DentalCare
