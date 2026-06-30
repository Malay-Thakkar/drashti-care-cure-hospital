import { motion } from 'framer-motion'
import { FiCheckCircle, FiArrowRight } from 'react-icons/fi'
import MainLayout from '../layouts/MainLayout'
import SectionHeading from '../components/SectionHeading'
import ReusableButton from '../components/ReusableButton'
import SEO from '../components/SEO'
import ResponsiveImage from '../components/ResponsiveImage'

const milestones = [
  { year: '2013', event: 'Hospital founded in Visnagar by Dr. Chintan Thakkar' },
  { year: '2015', event: 'Launched dedicated IVF & fertility centre' },
  { year: '2018', event: 'Expanded with advanced laparoscopy suite' },
  { year: '2020', event: 'Introduced premium dental care department' },
  { year: '2024', event: 'Crossed 5000+ successful IVF cases' },
]

function About() {
  return (
    <MainLayout>
      <SEO
        title="About"
        description="Learn about Drashti Care & Cure Hospital's trusted experience in IVF, women's health, and advanced dental treatment."
        path="/about"
      />

      {/* Hero */}
      <section className="section-padding bg-gradient-to-br from-teal-700 to-teal-900">
        <div className="section-container grid gap-12 lg:grid-cols-2 lg:items-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <SectionHeading
              eyebrow="About us"
              title="A trusted centre for advanced fertility, women's health & dental care."
              description="Drashti Care & Cure Hospital was built around the idea that healthcare should feel calm, personalized, and clinically excellent."
              light
            />
            <p className="mt-6 text-slate-200 leading-7">
              With more than a decade of experience, we support patients with evidence-based IVF, laparoscopic surgery, high-risk pregnancy care, and premium dental treatments.
            </p>
            <div className="mt-8">
              <ReusableButton href="/contact" variant="white">
                Schedule a Consultation <FiArrowRight />
              </ReusableButton>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.1 }}>
            <div className="overflow-hidden rounded-4xl border border-white/15 shadow-soft-xl">
              <ResponsiveImage
                src="/images/hospital-building.jpg"
                alt="Hospital building"
                containerClassName="w-full"
                roundedClassName="rounded-4xl"
                aspectRatio="16 / 10"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="section-padding bg-white">
        <div className="section-container grid gap-6 md:grid-cols-3">
          {[
            { value: '11+', label: 'Years of Excellence', desc: 'Trusted experience in women\'s health and fertility' },
            { value: '7000+', label: 'Safe Deliveries', desc: 'Monitored childbirth journeys, safely done' },
            { value: '5000+', label: 'IVF Cases', desc: 'Fertility expertise that families rely on' },
          ].map(({ value, label, desc }) => (
            <div key={label} className="rounded-3xl border border-slate-100 bg-slate-50 p-8 text-center shadow-soft">
              <p className="font-heading text-4xl font-bold text-teal-600">{value}</p>
              <p className="mt-2 font-semibold text-slate-900">{label}</p>
              <p className="mt-2 text-sm text-slate-500">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-slate-50">
        <div className="section-container">
          <SectionHeading eyebrow="Our values" title="What makes us different." centered />
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              { title: 'Patient First', desc: 'Every decision is made with your comfort and safety as the top priority.' },
              { title: 'Clinical Excellence', desc: 'Evidence-based protocols and expert hands in every procedure.' },
              { title: 'Transparent Care', desc: 'We explain every step — no jargon, no surprises.' },
              { title: 'Modern Facilities', desc: 'State-of-the-art equipment in a calm, welcoming environment.' },
              { title: 'Compassionate Team', desc: 'From consultation to recovery, our staff is with you at every step.' },
              { title: 'Affordable Care', desc: 'Premium quality without compromise on accessibility.' },
            ].map(({ title, desc }) => (
              <div key={title} className="rounded-3xl border border-slate-100 bg-white p-7 shadow-soft">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50">
                  <FiCheckCircle className="h-5 w-5 text-teal-600" />
                </div>
                <h3 className="mt-4 font-heading text-lg font-bold text-slate-900">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-500">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-padding bg-white">
        <div className="section-container max-w-3xl">
          <SectionHeading eyebrow="Our journey" title="A decade of growing with our patients." centered />
          <div className="mt-12 space-y-0">
            {milestones.map((m, i) => (
              <div key={m.year} className="relative flex gap-6 pb-8 last:pb-0">
                <div className="flex flex-col items-center">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-teal-600 font-heading text-xs font-bold text-white shadow-glow-teal-sm">
                    {m.year.slice(2)}
                  </div>
                  {i < milestones.length - 1 && <div className="mt-2 w-px flex-1 bg-teal-100" />}
                </div>
                <div className="pb-2 pt-1.5">
                  <p className="text-xs font-bold text-teal-600 uppercase tracking-widest">{m.year}</p>
                  <p className="mt-1 text-sm font-medium text-slate-700">{m.event}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </MainLayout>
  )
}

export default About
