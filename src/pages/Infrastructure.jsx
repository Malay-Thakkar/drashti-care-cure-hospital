import { motion } from 'framer-motion'
import MainLayout from '../layouts/MainLayout'
import SEO from '../components/SEO'

const images = Array.from({ length: 6 }, (_, i) => `/images/infra-${i + 1}.webp`)

function Infrastructure() {
  return (
    <MainLayout>
      <SEO title="Infrastructure | Drashti IVF Centre Visnagar" description="State-of-the-art IVF lab and hospital infrastructure at Drashti Gynec & IVF Centre, Visnagar, Gujarat." path="/infrastructure" />
      <section className="bg-gradient-to-br from-slate-950 to-slate-800 py-20 text-white text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <span className="mb-3 inline-block rounded-full bg-primary-500/20 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-primary-400">Our Facility</span>
          <h1 className="font-heading text-4xl font-bold sm:text-5xl">World-Class Infrastructure</h1>
          <p className="mx-auto mt-4 max-w-xl text-slate-300">State-of-the-art IVF lab, advanced OT, and modern diagnostic facilities — all under one roof in Visnagar.</p>
        </motion.div>
      </section>
      <section className="section-padding bg-white">
        <div className="section-container">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {images.map((src, i) => (
              <motion.div key={src} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.07 }}
                className="overflow-hidden rounded-2xl shadow-md hover:shadow-xl transition-shadow">
                <img src={src} alt={`Infrastructure ${i + 1}`} className="w-full object-cover h-56 hover:scale-105 transition-transform duration-500" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </MainLayout>
  )
}
export default Infrastructure
