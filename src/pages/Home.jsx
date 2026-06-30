import { motion } from 'framer-motion'
import { FiArrowRight, FiCheckCircle, FiHeart, FiShield, FiPhoneCall, FiStar, FiAward } from 'react-icons/fi'
import { FaStethoscope, FaTooth, FaBaby, FaMicroscope, FaWhatsapp } from 'react-icons/fa'
import MainLayout from '../layouts/MainLayout'
import SectionHeading from '../components/SectionHeading'
import ReusableButton from '../components/ReusableButton'
import StatCard from '../components/StatCard'
import SEO from '../components/SEO'
import ResponsiveImage from '../components/ResponsiveImage'

const stats = [
  { value: '11+', label: 'Years Experience', icon: FiAward },
  { value: '7000+', label: 'Safe Deliveries', icon: FaWhatsapp },
  { value: '5000+', label: 'IVF Cases', icon: FaMicroscope },
  { value: '98%', label: 'Patient Satisfaction', icon: FiStar },
]

const services = [
  {
    title: 'IVF & ICSI',
    description: 'Advanced fertility treatment tailored to your journey with compassionate support.',
    icon: FaMicroscope,
    color: 'from-teal-500 to-teal-600',
    bg: 'bg-teal-50',
    text: 'text-teal-700',
  },
  {
    title: 'High Risk Pregnancy',
    description: 'Skilled obstetric care for complex pregnancies and maternal wellness.',
    icon: FaBaby,
    color: 'from-rose-400 to-rose-500',
    bg: 'bg-rose-50',
    text: 'text-rose-700',
  },
  {
    title: 'Dental Implants',
    description: 'Modern implant solutions for confident, durable smiles and oral health.',
    icon: FaTooth,
    color: 'from-blue-500 to-blue-600',
    bg: 'bg-blue-50',
    text: 'text-blue-700',
  },
  {
    title: 'Laparoscopy',
    description: 'Minimally invasive surgical care with faster recovery and minimal scarring.',
    icon: FaStethoscope,
    color: 'from-violet-500 to-violet-600',
    bg: 'bg-violet-50',
    text: 'text-violet-700',
  },
]

const doctors = [
  {
    name: 'Dr. Chintan Thakkar',
    role: 'IVF Specialist & Gynecologist',
    description: 'A renowned specialist in gynecology, high-risk pregnancies, IVF, and laparoscopic surgery.',
    qualifications: 'MBBS, DGO',
    img: '/images/dr_chintan_thakkar.jpg',
    tags: ['IVF', 'Gynecology', 'Laparoscopy'],
  },
  {
    name: 'Dr. Drashti Thakkar',
    role: 'Dental Surgeon',
    description: 'Focused on implants, cosmetic dentistry, and comprehensive dental care with precision.',
    qualifications: 'BDS',
    img: '/images/dr_drashti_thakkar.jpeg',
    tags: ['Dental Implants', 'Cosmetic', 'General'],
  },
]

const testimonials = [
  {
    quote: 'The care felt warm, professional, and reassuring from the first appointment. We felt in safe hands throughout our IVF journey.',
    author: 'Priya & Rahul Shah',
    label: 'IVF Patient Family',
  },
  {
    quote: 'Dr. Drashti explained everything so clearly. The dental implant procedure was painless and the result is amazing.',
    author: 'Meena Patel',
    label: 'Dental Patient',
  },
]

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.55, delay: i * 0.1 } }),
}

function Home() {
  return (
    <MainLayout>
      <SEO
        title="Home"
        description="Premium IVF, gynecology, laparoscopy, and dental care at Drashti Care & Cure Hospital in Visnagar."
        path="/"
      />

      {/* ─── Hero ─── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-teal-900 to-teal-700">
        {/* Decorative blobs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
          <div className="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-teal-400/10 blur-3xl" />
          <div className="absolute top-1/2 -left-24 h-72 w-72 rounded-full bg-teal-300/10 blur-3xl" />
          <div className="absolute bottom-0 right-1/4 h-64 w-64 rounded-full bg-cyan-400/10 blur-3xl" />
        </div>

        <div className="section-container relative grid items-center gap-12 py-20 lg:grid-cols-[1.1fr_0.9fr] lg:py-28">
          {/* Left */}
          <motion.div initial="hidden" animate="show" variants={fadeUp} className="max-w-2xl">
            <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold text-white/90 backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-teal-300 animate-pulse" />
              Premium IVF & Multi-Speciality Care · Visnagar
            </span>

            <h1 className="font-heading text-4xl font-bold leading-[1.15] text-white sm:text-5xl lg:text-6xl">
              Compassionate care <br />
              <span className="bg-gradient-to-r from-teal-300 to-cyan-300 bg-clip-text text-transparent">
                for every stage of life.
              </span>
            </h1>

            <p className="mt-6 text-lg leading-8 text-slate-300">
              Discover modern fertility, gynecology, and dental care at Drashti Care & Cure Hospital — delivered with warmth, luxury, and clinical precision.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <ReusableButton href="/contact" variant="primary" className="px-8 py-3.5 text-base shadow-glow-teal">
                Book Appointment <FiArrowRight />
              </ReusableButton>
              <a
                href="https://wa.me/919558165965"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2.5 rounded-xl border border-white/25 bg-white/10 px-6 py-3.5 text-base font-semibold text-white backdrop-blur transition-all hover:bg-white/20"
              >
                <FaWhatsapp className="h-5 w-5 text-green-400" /> WhatsApp Us
              </a>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              {['11+ Years', '7000+ Deliveries', '5000+ IVF Cases', 'NABH Quality Care'].map((badge) => (
                <span key={badge} className="rounded-full border border-white/15 bg-white/8 px-3.5 py-1.5 text-xs font-medium text-white/80 backdrop-blur">
                  {badge}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Right — hospital image card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="relative"
          >
            <div className="relative overflow-hidden rounded-4xl border border-white/15 bg-white/10 p-4 shadow-soft-xl backdrop-blur-xl sm:p-5">
              <ResponsiveImage
                src="/images/hospital-building.jpg"
                alt="Drashti Care & Cure Hospital building"
                containerClassName="w-full"
                roundedClassName="rounded-3xl"
                aspectRatio="4 / 5"
              />
            </div>
            {/* Floating card */}
            <div className="absolute -bottom-5 left-4 rounded-2xl border border-slate-100 bg-white px-5 py-4 shadow-soft-lg sm:left-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-600 text-white">
                  <FiHeart className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900">IVF & Laparoscopy Centre</p>
                  <p className="text-xs text-slate-500">Visnagar · Trusted since 2013</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─── Stats ─── */}
      <section className="relative -mt-5 z-10 section-padding pb-16">
        <div className="section-container">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <StatCard value={stat.value} label={stat.label} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── About ─── */}
      <section className="section-padding bg-white">
        <div className="section-container grid gap-14 lg:grid-cols-2 lg:items-center">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative overflow-hidden rounded-4xl shadow-soft-lg">
              <ResponsiveImage
                src="/images/dr_chintan_thakkar.jpg"
                alt="Dr. Chintan Thakkar"
                containerClassName="w-full"
                roundedClassName="rounded-4xl"
                aspectRatio="4 / 5"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <SectionHeading
              eyebrow="About the hospital"
              title="A premium, patient-first approach to women's & dental healthcare."
              description="We bring together advanced medical care, a soothing environment, and thoughtful support at every visit."
            />
            <div className="mt-8 space-y-3">
              {[
                'Comprehensive IVF, ICSI, and IUI treatment plans',
                'High-risk pregnancy care with close monitoring',
                'Minimally invasive laparoscopy with fast recovery',
                'Advanced dental implants and cosmetic care',
              ].map((item) => (
                <div key={item} className="flex items-start gap-3 rounded-2xl border border-slate-100 bg-slate-50 p-4">
                  <FiCheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-teal-600" />
                  <p className="text-sm font-medium text-slate-700">{item}</p>
                </div>
              ))}
            </div>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl bg-slate-950 px-6 py-5 text-white">
                <p className="text-xs font-semibold uppercase tracking-widest text-teal-400">Trusted care</p>
                <p className="mt-2 font-heading text-base font-semibold">Modern facilities, compassionate team</p>
              </div>
              <div className="rounded-3xl border border-teal-100 bg-teal-50 px-6 py-5">
                <p className="text-xs font-semibold uppercase tracking-widest text-teal-600">Patient comfort</p>
                <p className="mt-2 font-heading text-base font-semibold text-slate-900">Attention to detail at every visit</p>
              </div>
            </div>
            <div className="mt-8">
              <ReusableButton href="/about" variant="outline">Learn More About Us <FiArrowRight /></ReusableButton>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─── Services ─── */}
      <section className="section-padding bg-slate-50">
        <div className="section-container">
          <SectionHeading
            eyebrow="Our services"
            title="Care that combines expertise, comfort, and innovation."
            description="Every service is shaped around precision medicine and a premium patient experience."
            centered
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {services.map(({ title, description, icon: Icon, color, bg, text }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                className="group flex flex-col rounded-3xl border border-slate-100 bg-white p-7 shadow-soft transition-shadow hover:shadow-soft-md"
              >
                <div className={`inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${color} text-white shadow-sm`}>
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 font-heading text-lg font-bold text-slate-900">{title}</h3>
                <p className="mt-3 flex-1 text-sm leading-7 text-slate-500">{description}</p>
                <div className="mt-5">
                  <ReusableButton href="/services" variant="ghost" className={`text-sm font-semibold ${text} hover:${bg} px-0`}>
                    Learn more <FiArrowRight className="h-4 w-4" />
                  </ReusableButton>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <ReusableButton href="/services" variant="outline">View All Services</ReusableButton>
          </div>
        </div>
      </section>

      {/* ─── Doctors ─── */}
      <section className="section-padding bg-white">
        <div className="section-container">
          <SectionHeading
            eyebrow="Meet our doctors"
            title="Experienced clinicians with a premium, personalized touch."
            description="Our specialists combine deep clinical experience with warmth and a genuine patient-first philosophy."
            centered
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {doctors.map((doctor, i) => (
              <motion.div
                key={doctor.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="flex flex-col gap-6 rounded-3xl border border-slate-100 bg-slate-50 p-8 shadow-soft sm:flex-row sm:items-start"
              >
                <div className="relative shrink-0">
                  <div className="h-28 w-28 overflow-hidden rounded-2xl shadow-soft-md">
                    <img src={doctor.img} alt={doctor.name} className="h-full w-full object-cover" />
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="font-heading text-xl font-bold text-slate-900">{doctor.name}</h3>
                  <p className="mt-1 text-sm font-semibold text-teal-600">{doctor.role}</p>
                  <p className="mt-1 text-xs font-medium text-slate-500">{doctor.qualifications}</p>
                  <p className="mt-3 text-sm leading-6 text-slate-600">{doctor.description}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {doctor.tags.map((t) => (
                      <span key={t} className="rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-700">{t}</span>
                    ))}
                  </div>
                  <div className="mt-5">
                    <ReusableButton href="/contact" variant="outline" className="text-sm py-2.5">Book Appointment</ReusableButton>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Testimonials ─── */}
      <section className="section-padding bg-slate-50">
        <div className="section-container">
          <SectionHeading
            eyebrow="Patient stories"
            title="Thousands of families trust us."
            centered
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.author}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="rounded-3xl border border-slate-100 bg-white p-8 shadow-soft"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, j) => <FiStar key={j} className="h-4 w-4 fill-amber-400 text-amber-400" />)}
                </div>
                <p className="text-base leading-8 text-slate-700 italic">"{t.quote}"</p>
                <div className="mt-6">
                  <p className="font-semibold text-slate-900">{t.author}</p>
                  <p className="text-sm text-teal-600">{t.label}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA Banner ─── */}
      <section className="section-padding">
        <div className="section-container">
          <div className="relative overflow-hidden rounded-4xl bg-gradient-to-br from-slate-950 via-teal-900 to-teal-700 px-8 py-16 text-white sm:px-12 lg:px-16">
            <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
              <div className="absolute -top-20 -right-20 h-72 w-72 rounded-full bg-teal-400/10 blur-3xl" />
              <div className="absolute bottom-0 left-1/4 h-48 w-48 rounded-full bg-cyan-400/10 blur-3xl" />
            </div>
            <div className="relative grid gap-10 lg:grid-cols-[1fr_auto] lg:items-center">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-teal-300">Start your journey</p>
                <h2 className="mt-3 font-heading text-3xl font-bold sm:text-4xl">
                  Ready for a thoughtful consultation?
                </h2>
                <p className="mt-4 max-w-xl text-slate-300">
                  Schedule your appointment today for IVF, dental care, or women's health with our experienced team.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
                <ReusableButton href="/contact" variant="primary" className=" text-teal-700 hover:bg-teal-50 shadow-none">
                  Book Appointment <FiArrowRight />
                </ReusableButton>
                <a
                  href="https://wa.me/919558165965"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur transition-all hover:bg-white/20"
                >
                  <FaWhatsapp className="h-4 w-4 text-green-400" /> WhatsApp Us
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </MainLayout>
  )
}

export default Home
