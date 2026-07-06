import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import MainLayout from '../layouts/MainLayout'
import SEO from '../components/SEO'
import { supabase } from '../lib/supabase'

const defaultTestimonials = [
  { name: 'Priya & Rahul Shah', label: 'IVF Patient', quote: 'After 5 years of trying, Dr. Chintan Thakkar gave us our baby girl. The team was always supportive and professional. Forever grateful!', rating: 5 },
  { name: 'Kavita & Suresh Patel', label: 'IVF Patient', quote: 'We had failed IVF attempts elsewhere. At Drashti IVF, the personalized approach made all the difference. We are now proud parents of twins!', rating: 5 },
  { name: 'Meera Joshi', label: 'IUI Patient', quote: 'The transparency in treatment and costs was refreshing. No hidden surprises. Highly recommend Dr. Chintan for fertility treatment.', rating: 5 },
  { name: 'Bhavna & Kalpesh Patel', label: 'IVF Patient', quote: 'Excellent emotional support throughout our journey. The staff was always kind and responsive. Our baby boy is proof of their expertise.', rating: 5 },
  { name: 'Rina & Bhavesh Desai', label: 'High Risk Pregnancy', quote: 'High-risk pregnancy can be terrifying. Dr. Chintan and his team monitored everything closely and ensured a safe delivery.', rating: 5 },
  { name: 'Anjali Shah', label: 'IUI Patient', quote: 'Simple, clear explanations at every step. The doctor never made us feel rushed. Very professional clinic with a warm human touch.', rating: 5 },
]

function StarRating({ rating }) {
  return (
    <div className="flex gap-0.5">
      {[...Array(5)].map((_, i) => (
        <span key={i} className={`text-lg ${i < rating ? 'text-amber-400' : 'text-slate-200'}`}>★</span>
      ))}
    </div>
  )
}

function Testimonials() {
  const [testimonials, setTestimonials] = useState(defaultTestimonials)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    supabase.from('testimonials').select('*').eq('is_published', true).order('created_at', { ascending: false })
      .then(({ data }) => {
        if (data && data.length > 0) setTestimonials(data)
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  return (
    <MainLayout>
      <SEO
        title="Patient Testimonials | Drashti IVF Centre Visnagar"
        description="Read what patients say about Drashti Gynec & IVF Centre, Visnagar. Real reviews from IVF, IUI and fertility treatment patients."
        path="/testimonials"
      />

      <section className="bg-gradient-to-br from-slate-950 to-slate-800 py-20 text-white text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <span className="mb-3 inline-block rounded-full bg-primary-500/20 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-primary-400">Patient Reviews</span>
          <h1 className="font-heading text-4xl font-bold sm:text-5xl">What Our Patients Say</h1>
          <p className="mx-auto mt-4 max-w-xl text-slate-300">Real feedback from families who trusted us for their most important journey — parenthood.</p>
        </motion.div>
      </section>

      <section className="section-padding bg-slate-50">
        <div className="section-container">
          {loading ? (
            <div className="flex justify-center py-20">
              <div className="h-10 w-10 animate-spin rounded-full border-4 border-primary-500 border-t-transparent" />
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {testimonials.map((item, i) => (
                <motion.div
                  key={item.name + i}
                  initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="flex flex-col rounded-3xl border-2 border-slate-100 bg-white p-7 shadow-md hover:border-orange-300 hover:shadow-orange-50 hover:shadow-lg transition-all"
                >
                  <StarRating rating={item.rating || 5} />
                  <p className="mt-4 flex-1 text-sm leading-7 text-slate-600 italic">"{item.quote}"</p>
                  <div className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-5">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-primary-400 to-orange-600 font-heading text-sm font-bold text-white shadow-sm">
                      {(item.name || 'P').split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900 text-sm">{item.name}</p>
                      <p className="text-xs text-primary-500 font-medium">{item.label}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          <div className="mt-12 rounded-3xl bg-gradient-to-r from-primary-500 to-primary-600 p-8 text-center text-white">
            <h2 className="font-heading text-2xl font-bold">Join Thousands of Happy Families</h2>
            <p className="mt-2 text-orange-100">Start your journey to parenthood with the most trusted IVF centre in Visnagar.</p>
            <a href="tel:+916354628168" className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-bold text-primary-600 hover:bg-primary-50 transition-colors">
              Book Free Consultation
            </a>
          </div>
        </div>
      </section>
    </MainLayout>
  )
}

export default Testimonials
