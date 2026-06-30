import { motion } from 'framer-motion'
import { FiCheckCircle } from 'react-icons/fi'
import { FaFlask, FaBed, FaMicroscope, FaTooth, FaHandsHelping, FaWheelchair } from 'react-icons/fa'
import MainLayout from '../layouts/MainLayout'
import SectionHeading from '../components/SectionHeading'
import ReusableButton from '../components/ReusableButton'
import SEO from '../components/SEO'

const facilities = [
  {
    icon: FaMicroscope,
    title: 'Advanced IVF Laboratory',
    desc: 'State-of-the-art embryology lab with precise temperature and humidity controls for optimal results.',
    gradient: 'from-teal-500 to-teal-600',
  },
  {
    icon: FaFlask,
    title: 'Pregnancy Monitoring Suite',
    desc: 'Dedicated high-risk pregnancy monitoring with continuous fetal and maternal surveillance.',
    gradient: 'from-rose-400 to-rose-600',
  },
  {
    icon: FaHandsHelping,
    title: 'Laparoscopy OT',
    desc: 'Modern operating theatre with 4K laparoscopic equipment for minimally invasive procedures.',
    gradient: 'from-violet-500 to-violet-600',
  },
  {
    icon: FaBed,
    title: 'Comfort Patient Rooms',
    desc: 'Calm, private recovery rooms designed for rest, healing, and family comfort.',
    gradient: 'from-amber-400 to-amber-600',
  },
  {
    icon: FaTooth,
    title: 'Digital Dental Suite',
    desc: 'Digital X-ray, intraoral cameras, and modern dental chairs for precise, comfortable care.',
    gradient: 'from-blue-500 to-blue-600',
  },
  {
    icon: FaWheelchair,
    title: 'Accessible Environment',
    desc: 'Wheelchair-friendly access, lifts, and thoughtful design for all patients and visitors.',
    gradient: 'from-cyan-500 to-cyan-600',
  },
]

function Facilities() {
  return (
    <MainLayout>
      <SEO title="Facilities" description="See the modern facilities at Drashti Care & Cure Hospital designed for comfort, safety, and advanced care." path="/facilities" />

      {/* Hero */}
      <section className="section-padding bg-gradient-to-br from-teal-700 to-teal-900 text-white">
        <div className="section-container text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <SectionHeading
              eyebrow="Our facilities"
              title="Designed for comfort, safety, and advanced treatment."
              description="Every facility is built to make your care experience feel seamless, calm, and reassuring."
              centered
              light
            />
          </motion.div>
        </div>
      </section>

      {/* Facility cards */}
      <section className="section-padding bg-slate-50">
        <div className="section-container">
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {facilities.map(({ icon: Icon, title, desc, gradient }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
                className="rounded-3xl border border-slate-100 bg-white p-8 shadow-soft hover:shadow-soft-md"
              >
                <div className={`inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${gradient} text-white shadow-sm`}>
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 font-heading text-lg font-bold text-slate-900">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-500">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-white">
        <div className="section-container text-center">
          <h2 className="font-heading text-3xl font-bold text-slate-900">Experience the difference in person.</h2>
          <p className="mt-4 text-slate-500">Book a visit or consultation and see our facilities for yourself.</p>
          <div className="mt-8">
            <ReusableButton href="/contact" variant="primary">Book a Visit</ReusableButton>
          </div>
        </div>
      </section>
    </MainLayout>
  )
}

export default Facilities
