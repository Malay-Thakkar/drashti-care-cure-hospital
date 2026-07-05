import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiChevronLeft, FiChevronRight, FiX, FiPlay } from 'react-icons/fi'
import MainLayout from '../layouts/MainLayout'
import SEO from '../components/SEO'
import { supabase } from '../lib/supabase'

// Default YouTube success story videos
const defaultVideos = [
  { id: 1, title: 'IVF Success Story - Happy Family', youtube_id: 'dQw4w9WgXcQ', description: 'A couple shares their emotional journey through IVF treatment at Drashti IVF Centre, Visnagar.' },
  { id: 2, title: 'Twins After IVF - Patient Experience', youtube_id: 'dQw4w9WgXcQ', description: 'Parents of twins share their heartfelt experience with Dr. Chintan Thakkar and the team.' },
  { id: 3, title: 'IUI Success - Blessed with Baby Boy', youtube_id: 'dQw4w9WgXcQ', description: 'After IUI treatment, this family is now blessed with a beautiful baby boy.' },
  { id: 4, title: 'Our Fertility Journey - Patient Couple', youtube_id: 'dQw4w9WgXcQ', description: 'Real story of patience, hope, and ultimate success at Drashti IVF Centre.' },
  { id: 5, title: 'Dr. Chintan Changed Our Lives', youtube_id: 'dQw4w9WgXcQ', description: 'A patient couple expresses gratitude for the transparent, compassionate care they received.' },
]

function VideoCard({ video, onClick }) {
  const thumbUrl = `https://img.youtube.com/vi/${video.youtube_id}/hqdefault.jpg`
  return (
    <div
      onClick={() => onClick(video)}
      className="group relative cursor-pointer overflow-hidden rounded-2xl shadow-md hover:shadow-xl transition-all flex-shrink-0 w-72"
    >
      <div className="relative overflow-hidden">
        <img src={thumbUrl} alt={video.title} className="w-full h-44 object-cover group-hover:scale-105 transition-transform duration-500" />
        <div className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition-colors" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/90 shadow-lg group-hover:scale-110 transition-transform duration-300">
            <FiPlay className="h-6 w-6 text-orange-600 ml-1" />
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

function SuccessStory() {
  const [videos, setVideos] = useState(defaultVideos)
  const [activeVideo, setActiveVideo] = useState(null)
  const scrollRef = useRef(null)

  useEffect(() => {
    supabase.from('success_stories').select('*').eq('is_published', true).order('created_at', { ascending: false })
      .then(({ data }) => { if (data && data.length > 0) setVideos(data) })
  }, [])

  const scroll = (dir) => {
    if (scrollRef.current) scrollRef.current.scrollBy({ left: dir * 300, behavior: 'smooth' })
  }

  const getYouTubeId = (url) => {
    if (!url) return null
    const match = url.match(/(?:v=|youtu\.be\/|embed\/)([^&?/]+)/)
    return match ? match[1] : url
  }

  return (
    <MainLayout>
      <SEO
        title="Success Stories | Drashti IVF Centre Visnagar"
        description="Watch real IVF success stories from patients at Drashti Gynec & IVF Centre, Visnagar. 7500+ happy families."
        path="/success-story"
      />

      <section className="bg-gradient-to-br from-slate-950 to-slate-800 py-20 text-white text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <span className="mb-3 inline-block rounded-full bg-orange-500/20 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-orange-400">Video Stories</span>
          <h1 className="font-heading text-4xl font-bold sm:text-5xl">
            Happy Families Sharing<br /><span className="text-orange-400">Their Experiences</span>
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-slate-300">The leading IVF Centre in Visnagar, Gujarat — watch real families share their journeys.</p>
        </motion.div>
      </section>

      <section className="section-padding" style={{ background: '#fff5f0' }}>
        <div className="section-container">
          <div className="relative">
            {/* Scroll buttons */}
            <button onClick={() => scroll(-1)} className="absolute -left-5 top-1/2 -translate-y-1/2 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white border-2 border-orange-200 text-orange-600 shadow-md hover:bg-orange-500 hover:text-white hover:border-orange-500 transition-all">
              <FiChevronLeft className="h-5 w-5" />
            </button>

            <div ref={scrollRef} className="flex gap-5 overflow-x-auto pb-4 scroll-smooth" style={{ scrollbarWidth: 'none' }}>
              {videos.map((video) => (
                <VideoCard key={video.id} video={{ ...video, youtube_id: video.youtube_url ? getYouTubeId(video.youtube_url) : video.youtube_id }} onClick={setActiveVideo} />
              ))}
            </div>

            <button onClick={() => scroll(1)} className="absolute -right-5 top-1/2 -translate-y-1/2 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white border-2 border-orange-200 text-orange-600 shadow-md hover:bg-orange-500 hover:text-white hover:border-orange-500 transition-all">
              <FiChevronRight className="h-5 w-5" />
            </button>
          </div>

          <div className="mt-8 text-center">
            <a href="https://www.youtube.com/@drchintanthakkar" target="_blank" rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border-2 border-orange-500 px-6 py-3 text-sm font-bold text-orange-600 hover:bg-orange-500 hover:text-white transition-all">
              View More Videos →
            </a>
          </div>
        </div>
      </section>

      {/* Written testimonials preview */}
      <section className="section-padding bg-white">
        <div className="section-container text-center">
          <h2 className="font-heading text-2xl font-bold text-slate-900">Read Written Stories Too</h2>
          <p className="mt-2 text-slate-500">Our patients also share heartfelt written testimonials</p>
          <a href="/testimonials" className="mt-6 inline-flex items-center gap-2 rounded-xl bg-orange-500 px-6 py-3 text-sm font-bold text-white hover:bg-orange-600 transition-colors">
            View All Testimonials
          </a>
        </div>
      </section>

      {/* Video modal */}
      <AnimatePresence>
        {activeVideo && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{ background: 'rgba(0,0,0,0.85)' }}
            onClick={() => setActiveVideo(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-3xl rounded-3xl overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button onClick={() => setActiveVideo(null)} className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-white hover:bg-black/80 transition-colors">
                <FiX className="h-5 w-5" />
              </button>
              <div className="relative" style={{ paddingBottom: '56.25%' }}>
                <iframe
                  src={`https://www.youtube.com/embed/${activeVideo.youtube_url ? (activeVideo.youtube_url.match(/(?:v=|youtu\.be\/|embed\/)([^&?/]+)/)?.[1] || activeVideo.youtube_id) : activeVideo.youtube_id}?autoplay=1`}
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
    </MainLayout>
  )
}

export default SuccessStory
