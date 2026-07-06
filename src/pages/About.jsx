import { motion } from 'framer-motion'
import { FiCheckCircle, FiTarget, FiEye, FiShield } from 'react-icons/fi'
import MainLayout from '../layouts/MainLayout'
import SEO from '../components/SEO'

const fadeUp = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.55 } } }

function About() {
  return (
    <MainLayout>
      <SEO
        title="About Us | Drashti Gynec & IVF Centre Visnagar"
        description="Drashti Gynec & IVF Centre is one of the leading fertility hospitals in Visnagar, Gujarat. Led by Dr. Chintan Thakkar with 80-85% IVF success rate."
        path="/about"
      />

      {/* Hero Banner */}
      <section className="bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 py-20 text-white">
        <div className="section-container text-center">
          <motion.div initial="hidden" animate="show" variants={fadeUp}>
            <span className="mb-4 inline-block rounded-full bg-primary-500/20 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-primary-400">About Us</span>
            <h1 className="font-heading text-4xl font-bold sm:text-5xl">Best IVF & Fertility Hospital<br /><span className="text-primary-400">in Visnagar, Gujarat</span></h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-300">
              Drashti Gynec & IVF Centre — a trusted destination for advanced infertility and women's healthcare services.
            </p>
          </motion.div>
        </div>
      </section>

      {/* About Hospital */}
      <section className="section-padding bg-white">
        <div className="section-container grid gap-14 lg:grid-cols-2 lg:items-center">
          <motion.div initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <img src="/images/hospital-building.jpg" alt="Drashti IVF Centre" className="w-full rounded-3xl shadow-xl object-cover" />
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <span className="text-xs font-bold uppercase tracking-widest text-primary-500">🏥 Our Hospital</span>
            <h2 className="mt-2 font-heading text-3xl font-bold text-slate-900">Drashti Gynec & IVF Centre</h2>
            <p className="mt-5 text-slate-600 leading-8">
              Drashti Gynec & IVF Centre is one of the leading fertility hospitals in Visnagar, Gujarat, offering advanced infertility and women's healthcare services. Led by experienced IVF specialist Dr. Chintan Thakkar, the centre is known for its high success rates, ethical approach, and personalized care.
            </p>
            <p className="mt-4 text-slate-600 leading-8">
              With over 12+ years of experience in gynecology and 7+ years of dedicated IVF practice, Drashti IVF Centre has become a trusted destination for couples seeking pregnancy solutions.
            </p>
            <p className="mt-4 text-slate-600 leading-8">
              Our hospital is equipped with modern IVF lab technology, in-house diagnostic facilities, and advanced operation theatre, ensuring high-quality treatment under one roof.
            </p>
            <div className="mt-6 space-y-3">
              {['Modern IVF Lab Technology', 'In-house Diagnostic Facilities', 'Advanced Operation Theatre', '80–85% IVF Success Rate'].map((item) => (
                <div key={item} className="flex items-center gap-3 rounded-xl border border-slate-100 bg-slate-50 px-4 py-3">
                  <FiCheckCircle className="h-5 w-5 shrink-0 text-primary-500" />
                  <p className="text-sm font-medium text-slate-700">{item}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Doctor Profile */}
      <section className="section-padding bg-slate-50">
        <div className="section-container grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-primary-500">👨‍⚕️ Doctor Profile</span>
            <h2 className="mt-2 font-heading text-3xl font-bold text-slate-900">Dr. Chintan Thakkar</h2>
            <p className="mt-1 text-sm font-semibold text-primary-600">IVF Specialist in Visnagar</p>
            <p className="mt-4 text-slate-600 leading-8">
              Dr. Chintan Thakkar is a highly experienced gynecologist and infertility specialist in Visnagar, Gujarat. He specializes in IVF (test tube baby treatment), IUI, ICSI, and advanced fertility procedures.
            </p>
            <div className="mt-6 grid grid-cols-2 gap-4">
              {[
                { num: '7500+', label: 'IVF Cycles' },
                { num: '15,000+', label: 'Consultations' },
                { num: '5000+', label: 'Laparoscopic Surgeries' },
                { num: '4800+', label: 'Safe Deliveries' },
              ].map((s) => (
                <div key={s.label} className="rounded-2xl border border-primary-100 bg-white p-4 text-center shadow-sm">
                  <p className="text-2xl font-bold text-primary-500">{s.num}</p>
                  <p className="mt-1 text-xs font-semibold text-slate-600">{s.label}</p>
                </div>
              ))}
            </div>
            <p className="mt-4 text-sm text-slate-500 italic">* Success rate may vary depending on patient age and condition</p>
          </div>
          <div>
            <img src="/images/dr_chintan_thakkar.jpg" alt="Dr. Chintan Thakkar" className="w-full max-w-sm mx-auto rounded-3xl shadow-xl object-cover" />
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="section-padding bg-white">
        <div className="section-container">
          <div className="grid gap-8 md:grid-cols-2">
            {/* Vision */}
            <motion.div whileInView={{ opacity: 1, y: 0 }} initial={{ opacity: 0, y: 20 }} viewport={{ once: true }} transition={{ duration: 0.5 }}
              className="rounded-3xl border border-primary-100 bg-primary-50 p-8">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-500 text-white">
                <FiEye className="h-6 w-6" />
              </div>
              <h2 className="font-heading text-2xl font-bold text-slate-900">Our Vision</h2>
              <p className="mt-4 text-slate-700 leading-8">
                At Drashti IVF & Fertility Centre, our vision is simple yet deeply meaningful — to bring the joy of parenthood into every home that is waiting for it.
              </p>
              <p className="mt-3 text-slate-600 leading-8">
                We understand that the journey to becoming parents is not always easy. Our vision is to make fertility treatment more hopeful, positive, and supportive — a place where couples feel safe, understood, and confident about their journey.
              </p>
              <p className="mt-3 text-slate-600 leading-8">
                By combining modern fertility treatments with genuine human care, we help couples move from uncertainty to happiness, and from waiting to welcoming their baby.
              </p>
            </motion.div>

            {/* Mission */}
            <motion.div whileInView={{ opacity: 1, y: 0 }} initial={{ opacity: 0, y: 20 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.1 }}
              className="rounded-3xl border border-slate-200 bg-slate-50 p-8">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-800 text-white">
                <FiTarget className="h-6 w-6" />
              </div>
              <h2 className="font-heading text-2xl font-bold text-slate-900">Our Mission</h2>
              <p className="mt-4 text-slate-700 leading-8">
                Our mission is to provide complete fertility care that is simple to understand, honest in approach, and effective in results.
              </p>
              <p className="mt-3 text-slate-600 leading-8">
                We believe every couple deserves clear answers and the right treatment — without confusion or unnecessary stress. Every case is different, so we create personalized treatment plans instead of a one-size-fits-all approach.
              </p>
              <p className="mt-3 text-slate-600 leading-8">
                We maintain transparency in treatment and cost, so patients feel secure and informed in every decision. Our mission is to stand by couples at every stage — providing emotional support, reassurance, and confidence throughout their journey.
              </p>
            </motion.div>
          </div>

          {/* Quality */}
          <motion.div whileInView={{ opacity: 1, y: 0 }} initial={{ opacity: 0, y: 20 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.15 }}
            className="mt-8 rounded-3xl bg-gradient-to-r from-primary-500 to-primary-600 p-8 text-white">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/20 text-white">
              <FiShield className="h-6 w-6" />
            </div>
            <h2 className="font-heading text-2xl font-bold">Quality & Care You Can Trust</h2>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <div>
                <p className="leading-8 text-orange-50">
                  At Drashti IVF Centre, we focus on providing safe, reliable, and high-quality care at every step of your journey. We follow strict medical standards and maintain a clean, advanced, and well-equipped environment.
                </p>
              </div>
              <div>
                <p className="leading-8 text-orange-50">
                  Every treatment is carefully planned and monitored. Our team regularly updates itself with the latest technology and treatment methods. We believe in honesty and transparency — your safety, trust, and results are always our top priorities.
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm font-semibold text-orange-100">👉 Your safety, trust, and results are always our top priorities.</p>
          </motion.div>
        </div>
      </section>
    </MainLayout>
  )
}

export default About
