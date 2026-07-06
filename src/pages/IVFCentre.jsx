import { motion } from 'framer-motion'
import { FiArrowRight, FiHeart, FiShield, FiCheckCircle, FiPhone } from 'react-icons/fi'
import { FaMicroscope, FaWhatsapp } from 'react-icons/fa'
import MainLayout from '../layouts/MainLayout'
import SEO from '../components/SEO'

const treatments = [
  { name: 'In Vitro Fertilisation (IVF)', desc: 'Eggs retrieved, fertilised in lab, and best embryo transferred to the uterus.' },
  { name: 'ICSI (Intracytoplasmic Sperm Injection)', desc: 'Single sperm injected directly into egg for improved fertilization success.' },
  { name: 'IUI (Intrauterine Insemination)', desc: 'Washed sperm placed directly into the uterus around ovulation time.' },
  { name: 'TESA / PESA', desc: 'Sperm retrieval procedures for azoospermia and male infertility cases.' },
  { name: 'Blastocyst Transfer', desc: 'Embryo grown to blastocyst stage for higher implantation success rates.' },
  { name: 'Embryo Freezing (Vitrification)', desc: 'Excess embryos frozen for future cycles, increasing overall success chances.' },
]

const steps = [
  { step: '01', title: 'Initial Consultation', desc: 'Detailed assessment of your medical history, hormonal profile, and fertility status.' },
  { step: '02', title: 'Personalised Plan', desc: 'A tailored treatment protocol designed specifically for your diagnosis and age.' },
  { step: '03', title: 'Treatment & Monitoring', desc: 'Regular ultrasounds and blood tests throughout the cycle with 24/7 support.' },
  { step: '04', title: 'Embryo Transfer', desc: 'Carefully selected best-quality embryo transferred with precision and care.' },
]

const whyUs = [
  { icon: FiShield, text: '7500+ successful IVF cycles with 80–85% success rate' },
  { icon: FiHeart, text: 'Emotional & psychological support throughout your journey' },
  { icon: FiCheckCircle, text: 'Complete transparency in pricing — no hidden charges' },
  { icon: FaMicroscope, text: 'State-of-the-art IVF lab with latest embryology equipment' },
]

function IVFCentre() {
  return (
    <MainLayout>
      <SEO
        title="IVF Treatment in Visnagar | Drashti IVF Centre"
        description="Advanced IVF, ICSI, and IUI treatment in Visnagar, Gujarat. Dr. Chintan Thakkar — 7500+ IVF cycles, 80-85% success rate at Drashti IVF Centre."
        path="/ivf-centre"
      />

      {/* Hero */}
      <section className="bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 py-20 text-white">
        <div className="section-container grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="mb-4 inline-block rounded-full bg-primary-500/20 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-primary-400">IVF Centre · Visnagar</span>
            <h1 className="font-heading text-4xl font-bold leading-tight sm:text-5xl">
              Best IVF Treatment<br /><span className="text-primary-400">in Visnagar, Gujarat</span>
            </h1>
            <p className="mt-5 text-lg text-slate-300 leading-8">
              Led by Dr. Chintan Thakkar with 7500+ IVF cycles and 80–85% success rate. Advanced fertility care with compassion and transparency.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href="tel:+916354628168" className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-primary-500 to-primary-600 px-6 py-3 text-sm font-bold text-white shadow-lg hover:from-primary-600 hover:to-primary-700">
                <FiPhone /> Call: +91 6354628168
              </a>
              <a href="https://wa.me/919558165965" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-3 text-sm font-semibold text-white hover:bg-white/20">
                <FaWhatsapp className="text-green-400" /> WhatsApp
              </a>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.1 }}
            className="rounded-3xl border border-white/15 bg-white/10 p-7 backdrop-blur">
            <div className="flex items-center gap-3 mb-5">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary-500/20">
                <FaMicroscope className="h-5 w-5 text-primary-400" />
              </div>
              <h3 className="font-heading text-xl font-bold text-white">Treatments Offered</h3>
            </div>
            <ul className="space-y-3">
              {treatments.map((t) => (
                <li key={t.name} className="flex items-start gap-3">
                  <FiCheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-primary-400" />
                  <div>
                    <p className="font-semibold text-white text-sm">{t.name}</p>
                    <p className="text-xs text-slate-400 mt-0.5">{t.desc}</p>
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
          <div className="mb-10 text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-primary-500">Our Process</span>
            <h2 className="mt-2 font-heading text-3xl font-bold text-slate-900">Your IVF Journey, Step by Step</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {steps.map(({ step, title, desc }, i) => (
              <motion.div key={step} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group rounded-3xl border-2 border-primary-100 bg-white p-7 shadow-md hover:border-primary-400 hover:shadow-orange-100 hover:shadow-lg transition-all">
                <span className="font-heading text-5xl font-black text-orange-100 group-hover:text-orange-200 transition-colors">{step}</span>
                <h3 className="mt-3 font-heading text-base font-bold text-slate-900">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-500">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="section-padding bg-slate-50">
        <div className="section-container grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-primary-500">Why Choose Us</span>
            <h2 className="mt-2 font-heading text-3xl font-bold text-slate-900">Trusted by Thousands of Families</h2>
            <p className="mt-3 text-slate-500">We combine advanced fertility technology with genuine human care to deliver the best possible outcomes.</p>
            <div className="mt-8 space-y-4">
              {whyUs.map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-4 rounded-2xl border border-primary-100 bg-white p-4 shadow-sm">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-50">
                    <Icon className="h-5 w-5 text-primary-500" />
                  </div>
                  <p className="text-sm font-medium text-slate-700">{text}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-3xl bg-gradient-to-br from-primary-500 to-primary-600 p-10 text-center text-white shadow-xl">
            <p className="font-heading text-7xl font-black">7500+</p>
            <p className="mt-2 text-xl font-bold text-orange-100">IVF Cycles</p>
            <p className="mt-1 text-3xl font-black">80–85%</p>
            <p className="mt-1 text-sm text-orange-100">Success Rate</p>
            <p className="mt-4 text-sm text-orange-200">Across 12+ years of dedicated fertility care in Visnagar, Gujarat.</p>
            <a href="tel:+916354628168" className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-bold text-primary-600 hover:bg-primary-50 transition-colors">
              <FiPhone /> Book Consultation
            </a>
          </div>
        </div>
      </section>

      {/* Doctor intro */}
      <section className="section-padding bg-white">
        <div className="section-container grid gap-10 lg:grid-cols-2 lg:items-center">
          <img src="/images/dr_chintan_thakkar.jpg" alt="Dr. Chintan Thakkar" className="w-full rounded-3xl shadow-xl object-cover max-h-96" />
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-primary-500">Your IVF Doctor</span>
            <h2 className="mt-2 font-heading text-3xl font-bold text-slate-900">Dr. Chintan Thakkar</h2>
            <p className="mt-1 text-primary-600 font-semibold">IVF Specialist & Gynecologist · Visnagar</p>
            <p className="mt-4 text-slate-600 leading-8">
              Dr. Chintan Thakkar is a highly experienced gynecologist and infertility specialist with 7500+ IVF cycles. He specializes in IVF, IUI, ICSI, and advanced fertility procedures, known for patient-friendly approach and transparent treatment planning.
            </p>
            <a href="/doctors/chintan" className="mt-6 inline-flex items-center gap-2 rounded-xl border-2 border-primary-500 px-6 py-3 text-sm font-bold text-primary-600 hover:bg-primary-50 transition-colors">
              View Full Profile <FiArrowRight />
            </a>
          </div>
        </div>
      </section>
    </MainLayout>
  )
}

export default IVFCentre
