import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiArrowRight, FiX, FiPhone, FiChevronLeft, FiChevronRight, FiPlay } from 'react-icons/fi'
import { FaWhatsapp, FaMicroscope, FaBaby, FaAward } from 'react-icons/fa'
import MainLayout from '../layouts/MainLayout'
import StatCard from '../components/StatCard'
import SEO from '../components/SEO'
import { supabase } from '../lib/supabase'

// ── Data ──────────────────────────────────────────────────────────────────────
const stats = [
  { value: '7500+', label: 'IVF Cycles', icon: FaMicroscope },
  { value: '15000+', label: 'Patient Consultations', icon: FiPhone },
  { value: '4800+', label: 'Safe Deliveries', icon: FaBaby },
  { value: '85%', label: 'IVF Success Rate', icon: FaAward },
]

const treatmentCards = [
  {
    title: 'Evaluation',
    icon: '🔬',
    text: 'We begin with a thorough evaluation including hormonal tests, ultrasound, semen analysis, and medical history review to understand the root cause of infertility and design the best-fit treatment plan for you.',
    link: '/ivf-centre',
  },
  {
    title: 'Fertility Treatments',
    icon: '🌱',
    text: 'We offer IUI, IVF, ICSI, and other evidence-based fertility treatments tailored to each couple. Our expert team guides you through every step with transparency and compassion.',
    link: '/ivf-centre',
  },
  {
    title: 'Advanced Treatments',
    icon: '🧬',
    text: 'Advanced procedures like TESA, PESA, Blastocyst Transfer, PGT, and Laser-Assisted Hatching are available at our state-of-the-art IVF lab to maximize your chances of success.',
    link: '/ivf-centre',
  },
  {
    title: 'Male Infertility',
    icon: '👨‍⚕️',
    text: 'Male factor infertility accounts for nearly 40% of cases. We offer complete male fertility evaluation and treatments including ICSI, sperm retrieval procedures, and lifestyle counseling.',
    link: '/ivf-centre',
  },
  {
    title: 'Surgery',
    icon: '🏥',
    text: 'Dr. Chintan Thakkar has performed 5000+ laparoscopic surgeries. We offer minimally invasive surgical solutions for endometriosis, fibroids, PCOD, and other conditions affecting fertility.',
    link: '/laparoscopy',
  },
]

const superiorReasons = [
  { title: 'State of the Art IVF Lab', icon: '🔬', text: 'Our modern IVF lab uses the latest technology for embryo culture, monitoring, and cryopreservation — ensuring the best conditions for your embryos.' },
  { title: 'High Success Rate', icon: '🏆', text: '80–85% IVF success rate achieved through personalized protocols, advanced techniques, and experienced embryology team.' },
  { title: 'Personalized Treatments', icon: '💊', text: 'No two patients are the same. We create individualized treatment plans based on your specific diagnosis, age, and medical history.' },
  { title: 'Complete Transparency', icon: '📋', text: 'We believe in honest communication. Every step of treatment is explained clearly — no hidden costs, no false promises.' },
  { title: 'Best IVF Specialists', icon: '👨‍⚕️', text: 'Led by Dr. Chintan Thakkar with 7+ years of dedicated IVF practice and 7500+ successful IVF cycles in Visnagar, Gujarat.' },
  { title: 'Uncompromised Ethics', icon: '⚖️', text: 'We follow the highest ethical standards in fertility medicine. Your health and dignity are always our top priorities.' },
  { title: 'Best IVF Centre in Visnagar', icon: '🌟', text: 'Drashti IVF Centre is recognized as the most trusted fertility hospital in Visnagar and North Gujarat.' },
]

const doctors = [
  { name: 'Dr. Chintan Thakkar', role: 'Infertility Specialist & Laparoscopic Surgeon', img: '/images/dr_chintan_thakkar.jpg', path: '/doctors/chintan' },
  { name: 'Dr. Drashti Thakkar', role: 'Dental Surgeon', img: '/images/dr_drashti_thakkar.webp', path: '/doctors/drashti' },
  { name: 'Dr. Dharmendra Patel', role: 'Visiting Anesthesiologist', img: '/images/dr_anesthesia.jpeg', path: '#' },
  { name: 'Our Embryologist', role: '25 Years Of Experience', img: '/images/dr_embryologist.jpeg', path: '#' },
]

const defaultVideos = [
  { id: 1, title: 'IVF Success Story – Happy Family', youtube_id: 'dQw4w9WgXcQ', description: 'A couple shares their emotional journey through IVF at Drashti IVF Centre.' },
  { id: 2, title: 'Twins After IVF – Patient Experience', youtube_id: 'dQw4w9WgXcQ', description: 'Parents of twins share their heartfelt experience with Dr. Chintan Thakkar.' },
  { id: 3, title: 'IUI Success – Blessed with Baby Boy', youtube_id: 'dQw4w9WgXcQ', description: 'After IUI treatment, this family is now blessed with a beautiful baby boy.' },
  { id: 4, title: 'Our Fertility Journey – Patient Couple', youtube_id: 'dQw4w9WgXcQ', description: 'Real story of patience, hope, and success at Drashti IVF Centre.' },
  { id: 5, title: 'Dr. Chintan Changed Our Lives', youtube_id: 'dQw4w9WgXcQ', description: 'A couple expresses gratitude for the transparent, compassionate care received.' },
]

const awards = [
  { img: '/images/award-1.jpg', title: 'Healthcare Excellence Award', desc: 'Dr. Chintan Thakkar recognized for outstanding contribution as Best IVF Specialist & Laparoscopic Surgeon in North Gujarat.' },
  { img: '/images/award-2.jpg', title: 'Best IVF Centre Award', desc: 'Drashti IVF Centre awarded for exceptional patient care, high success rates, and ethical fertility treatment practices.' },
]

// ── Treatment Popup ───────────────────────────────────────────────────────────
function TreatmentPopup({ card, onClose }) {
  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(0,0,0,0.55)', backdropFilter: 'blur(4px)' }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.92, y: 20 }}
        transition={{ duration: 0.28 }}
        className="relative w-full max-w-md rounded-3xl bg-white p-8 shadow-2xl"
      >
        <button onClick={onClose} className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200">
          <FiX className="h-4 w-4" />
        </button>
        <div className="mb-4 text-4xl">{card.icon}</div>
        <h3 className="mb-3 text-xl font-bold text-slate-900">{card.title}</h3>
        <p className="text-sm leading-7 text-slate-600">{card.text}</p>
        <a href={card.link} className="mt-6 inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-bold text-white shadow-md" style={{background:'linear-gradient(135deg,#e61b72,#c9155f)'}}>
          Learn More <FiArrowRight />
        </a>
      </motion.div>
    </motion.div>
  )
}

// ── Flip Card ─────────────────────────────────────────────────────────────────
function FlipCard({ item }) {
  const [flipped, setFlipped] = useState(false)
  return (
    <div
      className="relative h-52 cursor-pointer"
      style={{ perspective: '1000px' }}
      onMouseEnter={() => setFlipped(true)}
      onMouseLeave={() => setFlipped(false)}
    >
      <div
        className="absolute inset-0 transition-all duration-500"
        style={{ transformStyle: 'preserve-3d', transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)' }}
      >
        {/* Front */}
        <div className="absolute inset-0 flex flex-col items-center justify-center rounded-2xl border-2 bg-white p-4 text-center shadow-md"
          style={{ backfaceVisibility: 'hidden', borderColor:'#fbd5e8' }}>
          <div className="mb-3 text-4xl">{item.icon}</div>
          <h4 className="text-sm font-bold text-slate-800">{item.title}</h4>
        </div>
        {/* Back */}
        <div className="absolute inset-0 flex flex-col items-center justify-center rounded-2xl p-4 text-center shadow-md"
          style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)', background:'linear-gradient(135deg,#e61b72,#1e3a6e)' }}>
          <p className="text-xs leading-5 text-white font-medium">{item.text}</p>
        </div>
      </div>
    </div>
  )
}

// ── Home Page ─────────────────────────────────────────────────────────────────
function VideoCard({ video, onClick }) {
  const getYtId = (v) => v.youtube_url
    ? (v.youtube_url.match(/(?:v=|youtu\.be\/|embed\/)([^&?/]+)/)?.[1] || v.youtube_id)
    : v.youtube_id
  const ytId = getYtId(video)
  return (
    <div onClick={() => onClick({ ...video, _ytId: ytId })}
      className="group relative flex-shrink-0 w-72 cursor-pointer overflow-hidden rounded-2xl shadow-md hover:shadow-xl transition-all">
      <div className="relative overflow-hidden">
        <img src={`https://img.youtube.com/vi/${ytId}/hqdefault.jpg`} alt={video.title}
          className="w-full h-44 object-cover group-hover:scale-105 transition-transform duration-500" />
        <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/90 shadow-lg group-hover:scale-110 transition-transform duration-300">
            <FiPlay className="h-6 w-6 ml-1" style={{color:'#e61b72'}} />
          </div>
        </div>
      </div>
      <div className="bg-white p-4">
        <p className="font-semibold text-slate-900 text-sm line-clamp-2">{video.title}</p>
        {video.description && <p className="mt-1 text-xs text-slate-500 line-clamp-2">{video.description}</p>}
      </div>
    </div>
  )
}

function Home() {
  const [activeTreatment, setActiveTreatment] = useState(null)
  const [awardIdx, setAwardIdx] = useState(0)
  const [videos, setVideos] = useState(defaultVideos)
  const [activeVideo, setActiveVideo] = useState(null)
  const [videoPaused, setVideoPaused] = useState(false)

  useEffect(() => {
    supabase.from('success_stories').select('*').eq('is_published', true).order('created_at', { ascending: false })
      .then(({ data }) => { if (data && data.length > 0) setVideos(data) })
  }, [])

  return (
    <MainLayout>
      <SEO
        title="Best IVF & Fertility Hospital in Visnagar, Gujarat | Drashti IVF Centre"
        description="Drashti Gynec & IVF Centre - Led by Dr. Chintan Thakkar. 7500+ IVF Cycles, 80-85% success rate. Advanced fertility, IUI, ICSI, Laparoscopy in Visnagar."
        path="/"
      />

      {/* ── Hero ── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800">
        <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden>
          <div className="absolute -top-32 -right-32 h-96 w-96 rounded-full blur-3xl" style={{background:'rgba(230,27,114,0.12)'}} />
          <div className="absolute top-1/2 -left-24 h-72 w-72 rounded-full blur-3xl" style={{background:'rgba(30,58,110,0.15)'}} />
        </div>
        <div className="section-container relative grid items-center gap-12 py-20 lg:grid-cols-[1.1fr_0.9fr] lg:py-28">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold text-white/90 backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full animate-pulse" style={{background:'#e61b72'}} />
              Best IVF Centre · Visnagar, Gujarat
            </span>
            <h1 className="font-heading text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
              Your Dream of<br />
              <span style={{background:'linear-gradient(90deg,#f27db8,#ec4f9e)',WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent'}}>Parenthood</span><br />
              Starts Here
            </h1>
            <p className="mt-6 text-lg leading-8 text-slate-300">
              Led by Dr. Chintan Thakkar — 7500+ IVF cycles, 80–85% success rate. Personalized fertility care with compassion and advanced technology.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href="tel:+916354628168" className="inline-flex items-center gap-2 rounded-xl px-7 py-3.5 text-base font-bold text-white shadow-lg transition-all" style={{background:'linear-gradient(135deg,#e61b72,#c9155f)',boxShadow:'0 4px 20px rgba(230,27,114,0.4)'}}>
                <FiPhone /> Call Now
              </a>
              <a href="https://wa.me/919558165965" target="_blank" rel="noreferrer"
                className="inline-flex items-center gap-2.5 rounded-xl border border-white/25 bg-white/10 px-6 py-3.5 text-base font-semibold text-white backdrop-blur transition-all hover:bg-white/20">
                <FaWhatsapp className="h-5 w-5 text-green-400" /> WhatsApp Us
              </a>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              {['7500+ IVF Cycles', '80-85% Success Rate', '12+ Years Experience', 'Visnagar, Gujarat'].map((b) => (
                <span key={b} className="rounded-full border border-white/15 bg-white/8 px-3.5 py-1.5 text-xs font-medium text-white/80 backdrop-blur">{b}</span>
              ))}
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, delay: 0.15 }} className="relative">
            <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-white/10 p-3 shadow-2xl backdrop-blur-xl">
              <img src="/images/hospital-building.jpg" alt="Drashti IVF Centre" className="w-full rounded-2xl object-cover" style={{ aspectRatio: '4/5' }} />
            </div>
            <div className="absolute -bottom-5 left-4 rounded-2xl border border-slate-100 bg-white px-5 py-4 shadow-xl">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl text-white text-lg" style={{background:'#e61b72'}}>🏥</div>
                <div>
                  <p className="text-sm font-bold text-slate-900">Drashti IVF Centre</p>
                  <p className="text-xs text-slate-500">Visnagar · Est. 2019</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Stats ── */}
      <section className="relative z-10 -mt-6 section-padding pb-16">
        <div className="section-container">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((s, i) => (
              <motion.div key={s.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }}>
                <StatCard value={s.value} label={s.label} icon={s.icon} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Treatment Category Cards ── */}
      <section className="section-padding bg-white">
        <div className="section-container">
          <div className="mb-10 text-center">
            <span className="text-xs font-bold uppercase tracking-widest" style={{color:'#e61b72'}}>Our Specializations</span>
            <h2 className="mt-2 font-heading text-3xl font-bold text-slate-900 sm:text-4xl">What We Treat</h2>
            <p className="mt-3 text-slate-500">Click "Read more" to learn about each treatment area</p>
          </div>
          <div className="flex flex-wrap justify-center gap-5">
            {treatmentCards.map((card) => (
              <motion.div
                key={card.title}
                whileHover={{ y: -4 }}
                className="flex w-44 flex-col items-center rounded-2xl border-2 bg-white p-5 shadow-md transition-all hover:shadow-lg cursor-pointer"
              style={{borderColor:'#fbd5e8'}}
              onMouseEnter={e=>e.currentTarget.style.borderColor='#e61b72'}
              onMouseLeave={e=>e.currentTarget.style.borderColor='#fbd5e8'}
              >
                <div className="mb-3 text-4xl">{card.icon}</div>
                <h3 className="mb-3 text-center text-sm font-bold text-slate-800">{card.title}</h3>
                <button
                  onClick={() => setActiveTreatment(card)}
                  className="flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-bold text-white transition-colors"
                  style={{background:'#e61b72'}}
                >
                  Read more <FiArrowRight />
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      <AnimatePresence>{activeTreatment && <TreatmentPopup card={activeTreatment} onClose={() => setActiveTreatment(null)} />}</AnimatePresence>

      {/* ── Reasons for Superior Results ── */}
      <section className="section-padding bg-slate-50">
        <div className="section-container">
          <div className="mb-10 text-center">
            <h2 className="font-heading text-3xl font-bold sm:text-4xl" style={{color:'#1e3a6e'}}>Reasons for Our Superior Results</h2>
            <p className="mt-2 font-semibold text-slate-700">High IVF Success Rate</p>
            <p className="mt-1 text-sm text-slate-500">Hover over each card to know more</p>
          </div>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
            {superiorReasons.map((item, i) => (
              <motion.div key={item.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.07 }}>
                <FlipCard item={item} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Best IVF Doctors ── */}
      <section className="section-padding bg-blue-50">
        <div className="section-container">
          <div className="mb-4">
            <h2 className="font-heading text-3xl font-bold text-slate-900">Our Specialist</h2>
            <p className="mt-3 max-w-2xl text-slate-600 text-sm leading-7">
              At Drashti Gynec Hospital, Visnagar, we are proud to be led by Dr. Chintan Thakkar, a renowned IVF specialist dedicated to helping couples achieve their dream of parenthood. With advanced expertise in fertility treatments and a compassionate approach to care, Dr. Thakkar and our experienced medical team provide personalized, high-quality solutions in a supportive environment.
            </p>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {doctors.map((doc, i) => (
              <motion.div
                key={doc.name}
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-md transition-all hover:shadow-lg hover:-translate-y-1 text-center"
              >
                <div className="mx-auto mb-4 h-32 w-32 overflow-hidden rounded-2xl border-2 bg-slate-100" style={{borderColor:'#fbd5e8'}}>
                  <img src={doc.img} alt={doc.name} className="h-full w-full object-cover" />
                </div>
                <h3 className="font-bold text-slate-900">{doc.name}</h3>
                <p className="mt-1 text-xs text-slate-500 leading-5">{doc.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Awards ── */}
      <section className="section-padding bg-white">
        <div className="section-container">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div className="relative">
              <AnimatePresence mode="wait">
                <motion.img
                  key={awardIdx}
                  src={awards[awardIdx].img}
                  alt={awards[awardIdx].title}
                  initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.4 }}
                  className="w-full max-w-sm mx-auto rounded-2xl shadow-xl object-cover"
                  style={{ maxHeight: '350px' }}
                />
              </AnimatePresence>
              <div className="mt-4 flex justify-center gap-3">
                {awards.map((_, i) => (
                  <button key={i} onClick={() => setAwardIdx(i)}
                    className="h-2.5 w-8 rounded-full transition-all"
                    style={{background: i === awardIdx ? '#e61b72' : '#e2e8f0'}} />
                ))}
              </div>
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-widest" style={{color:'#e61b72'}}>Recognition</span>
              <h2 className="mt-2 font-heading text-3xl font-bold text-slate-900">Awards</h2>
              <p className="mt-4 text-slate-600 leading-7">
                Dr. Chintan Thakkar, a prominent figure at Drashti IVF Centre, has been recognized for his exceptional contributions. He has garnered numerous awards, solidifying his reputation as a leading medical professional in the field of fertility treatment.
              </p>
              <div className="mt-6 rounded-2xl border p-5" style={{borderColor:'#fbd5e8',background:'#fdf0f6'}}>
                <h3 className="font-bold text-slate-900">{awards[awardIdx].title}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-6">{awards[awardIdx].desc}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Success Stories – Auto Scroll Marquee ── */}
      <section className="section-padding" style={{ background: '#fdf0f6' }}>
        <div className="section-container">
          <div className="mb-8 text-center">
            <h2 className="font-heading text-3xl font-bold sm:text-4xl" style={{color:'#1e3a6e'}}>Happy Families Sharing Their Experiences</h2>
            <p className="mt-2 text-slate-600">The leading IVF Centre in Visnagar, Gujarat · <span className="text-sm text-slate-400">Hover to pause</span></p>
          </div>

          {/* Marquee */}
          <div
            className="overflow-hidden relative"
            onMouseEnter={() => setVideoPaused(true)}
            onMouseLeave={() => setVideoPaused(false)}
          >
            <div className="absolute left-0 top-0 bottom-0 w-16 z-10 pointer-events-none" style={{background:'linear-gradient(to right,#fdf0f6,transparent)'}} />
            <div className="absolute right-0 top-0 bottom-0 w-16 z-10 pointer-events-none" style={{background:'linear-gradient(to left,#fdf0f6,transparent)'}} />
            <div
              className="flex gap-5 pb-4"
              style={{
                width:'max-content',
                animation: videoPaused ? 'none' : `marqueeScroll ${videos.length * 4}s linear infinite`,
              }}
            >
              {[...videos,...videos,...videos].map((v,i) => <VideoCard key={`${v.id}-${i}`} video={v} onClick={setActiveVideo} />)}
            </div>
          </div>

          <div className="mt-8 text-center">
            <a href="/success-story" className="inline-flex items-center gap-2 rounded-xl border-2 px-6 py-3 text-sm font-bold transition-all"
              style={{borderColor:'#e61b72',color:'#e61b72'}}
              onMouseEnter={e=>{e.currentTarget.style.background='#e61b72';e.currentTarget.style.color='#fff'}}
              onMouseLeave={e=>{e.currentTarget.style.background='transparent';e.currentTarget.style.color='#e61b72'}}
            >
              View More Videos <FiArrowRight />
            </a>
          </div>
        </div>
      </section>

      {/* Video Modal */}
      <AnimatePresence>
        {activeVideo && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{ background: 'rgba(0,0,0,0.85)' }}
            onClick={() => setActiveVideo(null)}>
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-3xl rounded-3xl overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}>
              <button onClick={() => setActiveVideo(null)}
                className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-white hover:bg-black/80">
                <FiX className="h-5 w-5" />
              </button>
              <div className="relative" style={{ paddingBottom: '56.25%' }}>
                <iframe
                  src={`https://www.youtube.com/embed/${activeVideo._ytId}?autoplay=1`}
                  title={activeVideo.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="absolute inset-0 h-full w-full"
                />
              </div>
              <div className="bg-white px-6 py-4">
                <p className="font-bold text-slate-900">{activeVideo.title}</p>
                {activeVideo.description && <p className="mt-1 text-sm text-slate-500">{activeVideo.description}</p>}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── CTA ── */}
      <section className="section-padding" style={{background:'linear-gradient(135deg,#1e3a6e 0%,#2d59bc 50%,#e61b72 100%)'}}>
        <div className="section-container text-center">
          <h2 className="font-heading text-3xl font-bold text-white sm:text-4xl">Ready to Start Your Journey?</h2>
          <p className="mt-4 text-white/80">Schedule your consultation today. We're here to help every step of the way.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a href="tel:+916354628168"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-7 py-3.5 text-base font-bold shadow-lg transition-all hover:bg-pink-50"
              style={{color:'#e61b72'}}>
              <FiPhone /> Call Now
            </a>
            <a href="https://wa.me/919558165965" target="_blank" rel="noreferrer"
              className="inline-flex items-center gap-2.5 rounded-xl border border-white/40 bg-white/15 px-6 py-3.5 text-base font-semibold text-white backdrop-blur transition-all hover:bg-white/25">
              <FaWhatsapp className="h-5 w-5" /> WhatsApp Us
            </a>
          </div>
        </div>
      </section>
      <style>{`
        @keyframes marqueeScroll {
          0%   { transform: translateX(0); }
          100% { transform: translateX(calc(-100% / 3)); }
        }
      `}</style>
    </MainLayout>
  )
}

export default Home
