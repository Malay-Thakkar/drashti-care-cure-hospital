import { motion } from 'framer-motion'
import { FiStar } from 'react-icons/fi'
import MainLayout from '../layouts/MainLayout'
import SectionHeading from '../components/SectionHeading'
import ReusableButton from '../components/ReusableButton'
import SEO from '../components/SEO'

const testimonials = [
  {
    quote: 'The care felt warm, professional, and reassuring from the very first appointment. We felt in safe hands throughout our entire IVF journey.',
    author: 'Priya & Rahul Shah',
    label: 'IVF Patient Family',
    rating: 5,
  },
  {
    quote: 'Dr. Drashti explained every step of the implant process clearly. The procedure was completely painless and the result looks absolutely natural.',
    author: 'Meena Patel',
    label: 'Dental Implant Patient',
    rating: 5,
  },
  {
    quote: 'High-risk pregnancy can be terrifying. Dr. Chintan and his team monitored everything closely and made sure we had a safe delivery.',
    author: 'Rina & Bhavesh Desai',
    label: 'High Risk Pregnancy Patient',
    rating: 5,
  },
  {
    quote: 'The clinic environment is so calm and beautiful. The staff is incredibly kind and the treatment plan was explained with absolute clarity.',
    author: 'Hetal Joshi',
    label: 'Dental Care Patient',
    rating: 5,
  },
]

function Testimonials() {
  return (
    <MainLayout>
      <SEO title="Testimonials" description="Read patient stories and discover why families trust Drashti Care & Cure Hospital." path="/testimonials" />

      {/* Hero */}
      <section className="section-padding bg-gradient-to-br from-teal-700 to-teal-900 text-white">
        <div className="section-container text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <SectionHeading
              eyebrow="Patient stories"
              title="What patients appreciate most about our care."
              description="Real feedback from families who trusted us for their most important healthcare journeys."
              centered
              light
            />
          </motion.div>
        </div>
      </section>

      {/* Testimonial cards */}
      <section className="section-padding bg-slate-50">
        <div className="section-container">
          <div className="grid gap-6 lg:grid-cols-2">
            {testimonials.map((item, i) => (
              <motion.div
                key={item.author}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex flex-col rounded-3xl border border-slate-100 bg-white p-8 shadow-soft"
              >
                <div className="flex gap-1 mb-5">
                  {[...Array(item.rating)].map((_, j) => (
                    <FiStar key={j} className="h-4 w-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="flex-1 text-base leading-8 text-slate-600 italic">"{item.quote}"</p>
                <div className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-6">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-teal-600 font-heading text-sm font-bold text-white">
                    {item.author.split(' ').map(w => w[0]).join('').slice(0, 2)}
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900 text-sm">{item.author}</p>
                    <p className="text-xs text-teal-600">{item.label}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <p className="text-slate-500 text-sm mb-6">Ready to experience the same level of care?</p>
            <ReusableButton href="/contact" variant="primary">Book Your Appointment</ReusableButton>
          </div>
        </div>
      </section>
    </MainLayout>
  )
}

export default Testimonials
