import { motion } from 'framer-motion'
import { FiArrowRight } from 'react-icons/fi'
import { FaStethoscope, FaTooth, FaBaby, FaMicroscope, FaVial, FaHeartbeat } from 'react-icons/fa'
import MainLayout from '../layouts/MainLayout'
import SectionHeading from '../components/SectionHeading'
import ReusableButton from '../components/ReusableButton'
import SEO from '../components/SEO'

const services = [
  {
    title: 'IVF & ICSI',
    description: 'Evidence-based fertility care with compassionate guidance and advanced lab support for the best outcomes.',
    icon: FaMicroscope,
    gradient: 'from-teal-500 to-teal-600',
    href: '/ivf-centre',
  },
  {
    title: 'IUI',
    description: 'Less invasive fertility treatments with tailored protocols and careful cycle monitoring.',
    icon: FaVial,
    gradient: 'from-cyan-500 to-cyan-600',
    href: '/ivf-centre',
  },
  {
    title: 'High Risk Pregnancy',
    description: 'Specialist monitoring and care plans for complex pregnancies ensuring safe maternal and fetal outcomes.',
    icon: FaBaby,
    gradient: 'from-rose-400 to-rose-600',
    href: '/services',
  },
  {
    title: 'Laparoscopy',
    description: 'Minimally invasive keyhole surgery with significantly quicker recovery and reduced post-op discomfort.',
    icon: FaStethoscope,
    gradient: 'from-violet-500 to-violet-600',
    href: '/services',
  },
  {
    title: 'Dental Implants',
    description: 'Modern titanium implants that restore function, aesthetics, and confidence in your smile.',
    icon: FaTooth,
    gradient: 'from-blue-500 to-blue-600',
    href: '/dental-care',
  },
  {
    title: 'Multi-Speciality Care',
    description: 'Integrated treatment pathways combining gynecology and dental care for lasting wellness.',
    icon: FaHeartbeat,
    gradient: 'from-amber-500 to-amber-600',
    href: '/services',
  },
]

function Services() {
  return (
    <MainLayout>
      <SEO
        title="Services"
        description="Explore fertility, laparoscopy, high-risk pregnancy, and dental services at Drashti Care & Cure Hospital."
        path="/services"
      />

      {/* Hero */}
      <section className="section-padding bg-gradient-to-br from-teal-700 to-teal-900 text-white">
        <div className="section-container text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <SectionHeading
              eyebrow="Our services"
              title="Specialized treatment designed around your needs."
              description="From fertility care to dentistry, our services deliver comfort, confidence, and clinical excellence."
              centered
              light
            />
          </motion.div>
        </div>
      </section>

      {/* Services grid */}
      <section className="section-padding bg-slate-50">
        <div className="section-container">
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {services.map(({ title, description, icon: Icon, gradient, href }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
                className="group flex flex-col rounded-3xl border border-slate-100 bg-white p-8 shadow-soft hover:shadow-soft-md"
              >
                <div className={`inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${gradient} text-white shadow-sm`}>
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 font-heading text-xl font-bold text-slate-900">{title}</h3>
                <p className="mt-3 flex-1 text-sm leading-7 text-slate-500">{description}</p>
                <div className="mt-6">
                  <ReusableButton href={href} variant="ghost" className="px-0 text-teal-600 font-semibold text-sm">
                    Learn more <FiArrowRight />
                  </ReusableButton>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-white">
        <div className="section-container text-center">
          <h2 className="font-heading text-3xl font-bold text-slate-900">Ready to take the next step?</h2>
          <p className="mt-4 text-slate-500">Our team is here to guide you through every treatment option.</p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <ReusableButton href="/contact" variant="primary">Book a Consultation <FiArrowRight /></ReusableButton>
            <ReusableButton href="/doctors" variant="outline">Meet Our Doctors</ReusableButton>
          </div>
        </div>
      </section>
    </MainLayout>
  )
}

export default Services
