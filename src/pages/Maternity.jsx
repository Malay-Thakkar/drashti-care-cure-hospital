import { motion } from 'framer-motion'
import MainLayout from '../layouts/MainLayout'
import SEO from '../components/SEO'

function Maternity() {
  return (
    <MainLayout>
      <SEO title="Maternity Services | Drashti IVF Centre Visnagar" description="Safe maternity and delivery services at Drashti Gynec & IVF Centre, Visnagar, Gujarat. Expert care for normal and high-risk pregnancies." path="/maternity" />
      <section className="bg-gradient-to-br from-slate-950 to-slate-800 py-20 text-white text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <span className="mb-3 inline-block rounded-full bg-primary-500/20 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-primary-400">Maternity Care</span>
          <h1 className="font-heading text-4xl font-bold sm:text-5xl">Safe & Compassionate<br />Maternity Services</h1>
          <p className="mx-auto mt-4 max-w-xl text-slate-300">4800+ safe deliveries. Expert care for every stage of your pregnancy journey.</p>
        </motion.div>
      </section>
      <section className="section-padding bg-white">
        <div className="section-container grid gap-10 lg:grid-cols-2 lg:items-center">
          <img src="/images/maternity-service.webp" alt="Maternity Services" className="w-full rounded-3xl shadow-xl object-cover" />
          <div>
            <h2 className="font-heading text-2xl font-bold text-slate-900">Expert Maternity & Delivery Care</h2>
            <p className="mt-4 text-slate-600 leading-8">At Drashti IVF Centre, our maternity team provides comprehensive care from early pregnancy to delivery. With 4800+ safe deliveries, we are the most trusted maternity hospital in Visnagar, Gujarat.</p>
            <ul className="mt-6 space-y-3">
              {['Regular antenatal check-ups & monitoring', 'High-risk pregnancy management', 'Normal and cesarean deliveries', 'Postnatal mother & baby care', 'Fetal well-being assessment', 'Nutritional counseling during pregnancy'].map(item => (
                <li key={item} className="flex items-center gap-3 text-sm text-slate-700">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-orange-100 text-primary-600 text-xs font-bold">✓</span>
                  {item}
                </li>
              ))}
            </ul>
            <a href="tel:+916354628168" className="mt-8 inline-flex items-center gap-2 rounded-xl bg-primary-500 px-6 py-3 text-sm font-bold text-white hover:bg-primary-600 transition-colors">Book Consultation</a>
          </div>
        </div>
      </section>
    </MainLayout>
  )
}
export default Maternity
