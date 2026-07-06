import { motion } from 'framer-motion'
import MainLayout from '../layouts/MainLayout'
import SEO from '../components/SEO'

function Laparoscopy() {
  return (
    <MainLayout>
      <SEO title="Laparoscopy in Visnagar | Drashti IVF Centre" description="5000+ laparoscopic surgeries by Dr. Chintan Thakkar. Minimally invasive gynecological surgery at Drashti IVF Centre, Visnagar." path="/laparoscopy" />
      <section className="bg-gradient-to-br from-slate-950 to-slate-800 py-20 text-white text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <span className="mb-3 inline-block rounded-full bg-primary-500/20 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-primary-400">Advanced Surgery</span>
          <h1 className="font-heading text-4xl font-bold sm:text-5xl">Laparoscopic Surgery</h1>
          <p className="mx-auto mt-4 max-w-xl text-slate-300">5000+ surgeries by Dr. Chintan Thakkar. Minimally invasive, faster recovery.</p>
        </motion.div>
      </section>
      <section className="section-padding bg-white">
        <div className="section-container grid gap-10 lg:grid-cols-2 lg:items-center">
          <img src="/images/why-ivf.webp" alt="Laparoscopy" className="w-full rounded-3xl shadow-xl object-cover" />
          <div>
            <h2 className="font-heading text-2xl font-bold text-slate-900">Minimally Invasive Gynecological Surgery</h2>
            <p className="mt-4 text-slate-600 leading-8">Dr. Chintan Thakkar has performed over 5000+ laparoscopic surgeries. Our advanced center uses the latest equipment for minimally invasive procedures with faster recovery times and minimal scarring.</p>
            <div className="mt-6 grid grid-cols-2 gap-3">
              {['Endometriosis', 'Fibroid Removal', 'PCOD / PCOS', 'Ovarian Cyst', 'Tubal Factor Infertility', 'Diagnostic Laparoscopy'].map(item => (
                <div key={item} className="flex items-center gap-2 rounded-xl border border-primary-100 bg-primary-50 px-3 py-2.5">
                  <span className="text-primary-500 font-bold text-sm">✓</span>
                  <span className="text-sm font-medium text-slate-700">{item}</span>
                </div>
              ))}
            </div>
            <a href="tel:+916354628168" className="mt-8 inline-flex items-center gap-2 rounded-xl bg-primary-500 px-6 py-3 text-sm font-bold text-white hover:bg-primary-600 transition-colors">Book Consultation</a>
          </div>
        </div>
      </section>
    </MainLayout>
  )
}
export default Laparoscopy
