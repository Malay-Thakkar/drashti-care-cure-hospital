import { motion } from 'framer-motion'
import MainLayout from '../layouts/MainLayout'
import SEO from '../components/SEO'
import { FiPhone } from 'react-icons/fi'
import { FaWhatsapp } from 'react-icons/fa'

const packages = [
  { name: 'Basic IVF Package', price: 'Contact Us', includes: ['Ovarian Stimulation', 'Egg Retrieval', 'Fertilization (IVF)', 'Embryo Transfer', 'Basic Lab Charges'] },
  { name: 'IVF + ICSI Package', price: 'Contact Us', includes: ['All Basic IVF', 'ICSI Procedure', 'Embryo Monitoring', 'Blastocyst Culture', 'Vitrification if needed'] },
  { name: 'IUI Package', price: 'Contact Us', includes: ['Ovulation Induction', 'Follicular Monitoring', 'Semen Preparation', 'IUI Procedure', 'Post IUI Support'] },
]

function IVFCost() {
  return (
    <MainLayout>
      <SEO title="IVF Cost in Visnagar | Drashti IVF Centre" description="Affordable IVF cost in Visnagar, Gujarat. Transparent pricing with no hidden charges at Drashti Gynec & IVF Centre." path="/ivf-cost" />
      <section className="bg-gradient-to-br from-slate-950 to-slate-800 py-20 text-white text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <span className="mb-3 inline-block rounded-full bg-primary-500/20 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-primary-400">Transparent Pricing</span>
          <h1 className="font-heading text-4xl font-bold sm:text-5xl">IVF Cost in Visnagar</h1>
          <p className="mx-auto mt-4 max-w-xl text-slate-300">We believe in complete transparency. Call us for exact pricing tailored to your specific needs.</p>
        </motion.div>
      </section>
      <section className="section-padding bg-white">
        <div className="section-container">
          <div className="grid gap-6 md:grid-cols-3">
            {packages.map((pkg, i) => (
              <motion.div key={pkg.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.1 }}
                className="rounded-3xl border-2 border-primary-100 bg-white p-7 shadow-md hover:border-primary-400 hover:shadow-orange-100 hover:shadow-lg transition-all">
                <h3 className="font-heading text-xl font-bold text-slate-900">{pkg.name}</h3>
                <p className="mt-2 text-primary-500 font-semibold">{pkg.price}</p>
                <ul className="mt-5 space-y-2">
                  {pkg.includes.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm text-slate-600">
                      <span className="text-primary-500">✓</span> {item}
                    </li>
                  ))}
                </ul>
                <a href="tel:+916354628168" className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-primary-500 py-3 text-sm font-bold text-white hover:bg-primary-600 transition-colors">
                  <FiPhone /> Get Exact Price
                </a>
              </motion.div>
            ))}
          </div>
          <div className="mt-10 rounded-3xl bg-primary-50 border border-primary-100 p-8 text-center">
            <h2 className="font-heading text-2xl font-bold text-slate-900">Cost Depends On Your Condition</h2>
            <p className="mt-3 text-slate-600 max-w-xl mx-auto leading-7">IVF cost varies based on age, diagnosis, number of cycles, and medications required. We offer honest, transparent pricing with no hidden charges. Contact us for a personalized quote.</p>
            <div className="mt-6 flex flex-wrap justify-center gap-4">
              <a href="tel:+916354628168" className="inline-flex items-center gap-2 rounded-xl bg-primary-500 px-6 py-3 text-sm font-bold text-white hover:bg-primary-600 transition-colors"><FiPhone /> Call Now</a>
              <a href="https://wa.me/919558165965" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl border-2 border-primary-500 px-6 py-3 text-sm font-bold text-primary-600 hover:bg-primary-50 transition-colors"><FaWhatsapp /> WhatsApp</a>
            </div>
          </div>
        </div>
      </section>
    </MainLayout>
  )
}
export default IVFCost
