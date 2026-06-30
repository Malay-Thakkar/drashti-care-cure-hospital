import { motion } from 'framer-motion'
import { FiArrowRight, FiHeart, FiShield, FiCheckCircle } from 'react-icons/fi'
import { FaMicroscope } from 'react-icons/fa'
import MainLayout from '../layouts/MainLayout'
import SectionHeading from '../components/SectionHeading'
import ReusableButton from '../components/ReusableButton'
import SEO from '../components/SEO'

const treatments = [
  { name: 'In Vitro Fertilisation (IVF)', desc: 'Eggs retrieved, fertilised in lab, and best embryo transferred.' },
  { name: 'ICSI', desc: 'Single sperm injected directly into egg for improved fertilization.' },
  { name: 'IUI', desc: 'Washed sperm placed directly into uterus around ovulation.' },
  { name: 'High Risk Pregnancy Support', desc: 'Specialist monitoring throughout complex or high-risk pregnancies.' },
]

const steps = [
  { step: '01', title: 'Initial Consultation', desc: 'Detailed assessment of your medical history and fertility status.' },
  { step: '02', title: 'Personalised Plan', desc: 'A tailored treatment protocol designed specifically for you.' },
  { step: '03', title: 'Treatment & Monitoring', desc: 'Regular ultrasounds and blood tests throughout the cycle.' },
  { step: '04', title: 'Ongoing Support', desc: 'Care and guidance through every stage of your journey.' },
]

function IVFCentre() {
  return (
    <MainLayout>
      <SEO title="IVF Centre" description="Advanced IVF, ICSI, and IUI care in a calm, supportive environment at Drashti Care & Cure Hospital." path="/ivf-centre" />

      {/* Hero */}
      <section className="section-padding bg-gradient-to-br from-teal-700 to-teal-900 text-white">
        <div className="section-container grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <SectionHeading
              eyebrow="IVF Centre"
              title="Advanced fertility care with a calm, supportive journey."
              description="Our IVF centre offers tailored treatment plans, detailed counseling, and careful monitoring to support successful outcomes."
              light
            />
            <p className="mt-6 text-slate-300 leading-7">
              From initial consultation to planning your next steps, our specialists help you move forward with confidence and clarity.
            </p>
            <div className="mt-8">
              <ReusableButton href="/contact" variant="primary" className="text-teal-700 hover:bg-teal-50">
                Consult Our IVF Team <FiArrowRight />
              </ReusableButton>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.1 }}
            className="rounded-4xl border border-white/15 bg-white/10 p-8 backdrop-blur"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-teal-400/20">
                <FaMicroscope className="h-5 w-5 text-teal-200" />
              </div>
              <h3 className="font-heading text-xl font-bold text-white">Treatments Offered</h3>
            </div>
            <ul className="space-y-4">
              {treatments.map((t) => (
                <li key={t.name} className="flex items-start gap-3">
                  <FiCheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-teal-300" />
                  <div>
                    <p className="font-semibold text-white text-sm">{t.name}</p>
                    <p className="text-xs text-slate-300 mt-0.5">{t.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>

      {/* Process steps */}
      <section className="section-padding bg-white">
        <div className="section-container">
          <SectionHeading eyebrow="Our process" title="Your IVF journey, step by step." centered />
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {steps.map(({ step, title, desc }, i) => (
              <motion.div
                key={step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="rounded-3xl border border-slate-100 bg-slate-50 p-7 shadow-soft"
              >
                <span className="font-heading text-4xl font-black text-teal-100">{step}</span>
                <h3 className="mt-3 font-heading text-base font-bold text-slate-900">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-500">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="section-padding bg-slate-50">
        <div className="section-container grid gap-8 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeading eyebrow="Why choose us" title="Trusted by thousands of families in Visnagar." />
            <div className="mt-8 space-y-4">
              {[
                { icon: FiShield, text: '5000+ successful IVF cases with excellent safety record' },
                { icon: FiHeart, text: 'Emotional support throughout your entire fertility journey' },
                { icon: FiCheckCircle, text: 'Transparent pricing with no hidden consultation costs' },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-4 rounded-2xl border border-slate-100 bg-white p-4 shadow-soft">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-50">
                    <Icon className="h-5 w-5 text-teal-600" />
                  </div>
                  <p className="text-sm font-medium text-slate-700">{text}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-4xl bg-gradient-to-br from-teal-50 to-white border border-teal-100 p-10 text-center shadow-soft">
            <p className="font-heading text-6xl font-black text-teal-600">5000+</p>
            <p className="mt-2 font-semibold text-slate-900">IVF Cases Successfully Handled</p>
            <p className="mt-3 text-sm text-slate-500">Across 11+ years of dedicated fertility care in Visnagar, Gujarat.</p>
            <div className="mt-8">
              <ReusableButton href="/contact" variant="primary">Book Consultation</ReusableButton>
            </div>
          </div>
        </div>
      </section>
    </MainLayout>
  )
}

export default IVFCentre
