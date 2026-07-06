import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiX, FiChevronLeft, FiChevronRight } from 'react-icons/fi'
import MainLayout from '../layouts/MainLayout'
import SEO from '../components/SEO'

const images = [
  { src: '/images/gallery-1.webp', alt: 'Drashti IVF Centre' },
  { src: '/images/gallery-2.webp', alt: 'IVF Lab' },
  { src: '/images/gallery-3.webp', alt: 'Operation Theatre' },
  { src: '/images/gallery-4.webp', alt: 'Patient Room' },
  { src: '/images/gallery-5.webp', alt: 'Consultation Room' },
  { src: '/images/infra-1.webp', alt: 'Infrastructure' },
  { src: '/images/infra-2.webp', alt: 'IVF Lab Equipment' },
  { src: '/images/infra-3.webp', alt: 'Hospital Facility' },
  { src: '/images/infra-4.webp', alt: 'Waiting Area' },
  { src: '/images/infra-5.webp', alt: 'Reception' },
  { src: '/images/infra-6.webp', alt: 'Doctor Cabin' },
  { src: '/images/hospital-team.jpg', alt: 'Our Hospital Team' },
]

function Gallery() {
  const [lightbox, setLightbox] = useState(null)

  const prev = () => setLightbox((i) => (i > 0 ? i - 1 : images.length - 1))
  const next = () => setLightbox((i) => (i < images.length - 1 ? i + 1 : 0))

  return (
    <MainLayout>
      <SEO title="Gallery | Drashti IVF Centre Visnagar" description="Photos of Drashti Gynec & IVF Centre — IVF lab, infrastructure, hospital team and facilities in Visnagar, Gujarat." path="/gallery" />

      <section className="bg-gradient-to-br from-slate-950 to-slate-800 py-20 text-white text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <span className="mb-3 inline-block rounded-full bg-primary-500/20 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-primary-400">Our Gallery</span>
          <h1 className="font-heading text-4xl font-bold sm:text-5xl">A Glimpse Inside<br /><span className="text-primary-400">Drashti IVF Centre</span></h1>
          <p className="mx-auto mt-4 max-w-xl text-slate-300">Our world-class infrastructure, state-of-the-art IVF lab, and compassionate team.</p>
        </motion.div>
      </section>

      <section className="section-padding bg-slate-50">
        <div className="section-container">
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {images.map((img, i) => (
              <motion.div
                key={img.src}
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.05 }}
                onClick={() => setLightbox(i)}
                className="group cursor-pointer overflow-hidden rounded-2xl border-2 border-transparent shadow-md hover:border-primary-400 hover:shadow-orange-100 hover:shadow-lg transition-all"
              >
                <img src={img.src} alt={img.alt} className="w-full object-cover h-48 group-hover:scale-105 transition-transform duration-500" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{ background: 'rgba(0,0,0,0.9)' }}
            onClick={() => setLightbox(null)}
          >
            <button onClick={(e) => { e.stopPropagation(); prev() }} className="absolute left-4 top-1/2 -translate-y-1/2 flex h-12 w-12 items-center justify-center rounded-full bg-white/20 text-white hover:bg-white/40 transition-colors">
              <FiChevronLeft className="h-6 w-6" />
            </button>
            <motion.img
              key={lightbox}
              initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
              src={images[lightbox].src} alt={images[lightbox].alt}
              className="max-h-[85vh] max-w-[90vw] rounded-2xl object-contain"
              onClick={(e) => e.stopPropagation()}
            />
            <button onClick={(e) => { e.stopPropagation(); next() }} className="absolute right-4 top-1/2 -translate-y-1/2 flex h-12 w-12 items-center justify-center rounded-full bg-white/20 text-white hover:bg-white/40 transition-colors">
              <FiChevronRight className="h-6 w-6" />
            </button>
            <button onClick={() => setLightbox(null)} className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/20 text-white hover:bg-white/40 transition-colors">
              <FiX className="h-5 w-5" />
            </button>
            <p className="absolute bottom-4 text-sm text-white/60">{lightbox + 1} / {images.length}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </MainLayout>
  )
}

export default Gallery
