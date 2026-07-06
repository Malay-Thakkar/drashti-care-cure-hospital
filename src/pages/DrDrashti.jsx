import { motion } from 'framer-motion'
import MainLayout from '../layouts/MainLayout'
import SEO from '../components/SEO'

function DrDrashti() {
  return (
    <MainLayout>
      <SEO title="Dr. Drashti Thakkar – Dental Surgeon | Drashti IVF Centre Visnagar" description="Dr. Drashti Thakkar – Expert Dental Surgeon at Drashti Gynec & IVF Centre, Visnagar, Gujarat." path="/doctors/drashti" />
      <section className="bg-gradient-to-br from-slate-950 to-slate-800 py-20 text-white text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <span className="mb-3 inline-block rounded-full bg-primary-500/20 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-primary-400">Dental Surgeon</span>
          <h1 className="font-heading text-4xl font-bold sm:text-5xl">Dr. Drashti Thakkar</h1>
          <p className="mt-4 text-slate-300">BDS · Dental Surgeon · Visnagar, Gujarat</p>
        </motion.div>
      </section>
      <section className="section-padding bg-white">
        <div className="section-container grid gap-12 lg:grid-cols-2 lg:items-start">
          <img src="/images/dr_drashti_thakkar.webp" alt="Dr. Drashti Thakkar" className="w-full rounded-3xl shadow-xl object-cover" />
          <div>
            <h2 className="font-heading text-2xl font-bold text-slate-900">About Dr. Drashti Thakkar</h2>
            <p className="mt-4 text-slate-600 leading-8">Dr. Drashti Thakkar is an experienced Dental Surgeon at Drashti Gynec & IVF Centre, Visnagar. She is focused on delivering high-quality dental care with a patient-first approach.</p>
            <p className="mt-4 text-slate-600 leading-8">She offers a comprehensive range of dental services including general dentistry, cosmetic treatments, and dental implants — all with precision and care.</p>
            <div className="mt-6 flex gap-4">
              <a href="tel:+916354628168" className="rounded-xl bg-primary-500 px-6 py-3 text-sm font-bold text-white hover:bg-primary-600 transition-colors">Call Now</a>
              <a href="https://wa.me/919558165965" target="_blank" rel="noreferrer" className="rounded-xl border-2 border-primary-500 px-6 py-3 text-sm font-bold text-primary-600 hover:bg-primary-50 transition-colors">WhatsApp</a>
            </div>
          </div>
        </div>
      </section>
    </MainLayout>
  )
}
export default DrDrashti
