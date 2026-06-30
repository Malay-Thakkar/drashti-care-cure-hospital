import { motion } from 'framer-motion'
import { FiArrowRight } from 'react-icons/fi'
import MainLayout from '../layouts/MainLayout'
import SectionHeading from '../components/SectionHeading'
import ReusableButton from '../components/ReusableButton'
import SEO from '../components/SEO'

const doctors = [
  {
    name: 'Dr. Chintan Thakkar',
    qualifications: 'MBBS, DGO',
    role: 'IVF Specialist & Gynecologist',
    experience: '11+ years',
    specializations: ['Gynecology', 'IVF Specialist', 'Laparoscopic Surgeon', 'High Risk Pregnancy'],
    description: 'Dr. Chintan Thakkar is a renowned gynecologist and IVF specialist with over 11 years of clinical experience. He has guided thousands of families through complex fertility journeys and high-risk pregnancies with precision and empathy.',
    img: '/images/dr_chintan_thakkar.jpg',
  },
  {
    name: 'Dr. Drashti Thakkar',
    qualifications: 'BDS',
    role: 'Dental Surgeon',
    experience: 'Specialized dental care',
    specializations: ['Dental Implants', 'Cosmetic Dentistry', 'General Dentistry'],
    description: 'Dr. Drashti Thakkar brings artistry and precision to every dental procedure. Her focus on patient comfort and aesthetic outcomes has earned her the trust of thousands of patients across Gujarat.',
    img: '/images/dr_drashti_thakkar.jpeg',
  },
]

function Doctors() {
  return (
    <MainLayout>
      <SEO title="Doctors" description="Meet the experienced specialists at Drashti Care & Cure Hospital and explore their areas of expertise." path="/doctors" />

      {/* Hero */}
      <section className="section-padding bg-gradient-to-br from-teal-700 to-teal-900 text-white">
        <div className="section-container text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <SectionHeading
              eyebrow="Our doctors"
              title="A skilled team committed to advanced, thoughtful care."
              description="Our physicians combine clinical excellence with genuine empathy for every patient."
              centered
              light
            />
          </motion.div>
        </div>
      </section>

      {/* Doctor cards */}
      <section className="section-padding bg-white">
        <div className="section-container grid gap-10 lg:grid-cols-2">
          {doctors.map((doctor, i) => (
            <motion.div
              key={doctor.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: i * 0.15 }}
              className="overflow-hidden rounded-4xl border border-slate-100 bg-white shadow-soft-md"
            >
              {/* Photo */}
              <div className="relative h-72 overflow-hidden bg-slate-100">
                <img
                  src={doctor.img}
                  alt={doctor.name}
                  className="h-full w-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-5">
                  <p className="font-heading text-xl font-bold text-white">{doctor.name}</p>
                  <p className="text-sm text-teal-300 font-medium">{doctor.role}</p>
                </div>
              </div>
              {/* Content */}
              <div className="p-7">
                <div className="flex flex-wrap items-center gap-2 mb-4">
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">{doctor.qualifications}</span>
                  <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-700">{doctor.experience}</span>
                </div>
                <p className="text-sm leading-7 text-slate-600">{doctor.description}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {doctor.specializations.map((s) => (
                    <span key={s} className="rounded-full border border-teal-100 bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-700">{s}</span>
                  ))}
                </div>
                <div className="mt-6">
                  <ReusableButton href="/contact" variant="primary">
                    Book Appointment <FiArrowRight />
                  </ReusableButton>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </MainLayout>
  )
}

export default Doctors
