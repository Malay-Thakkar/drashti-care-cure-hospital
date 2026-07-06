import { motion } from 'framer-motion'
import MainLayout from '../layouts/MainLayout'
import SEO from '../components/SEO'

function DrChintan() {
  return (
    <MainLayout>
      <SEO title="Dr. Chintan Thakkar – IVF Specialist Visnagar | Drashti IVF Centre" description="Dr. Chintan Thakkar – 7500+ IVF cycles, 80-85% success rate. Best IVF doctor in Visnagar, Gujarat." path="/doctors/chintan" />
      <section className="bg-gradient-to-br from-slate-950 to-slate-800 py-20 text-white text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <span className="mb-3 inline-block rounded-full bg-primary-500/20 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-primary-400">IVF Specialist</span>
          <h1 className="font-heading text-4xl font-bold sm:text-5xl">Dr. Chintan Thakkar</h1>
          <p className="mt-4 text-slate-300">Gynecologist & Infertility Specialist · Visnagar, Gujarat</p>
        </motion.div>
      </section>
      <section className="section-padding bg-white">
        <div className="section-container grid gap-12 lg:grid-cols-2 lg:items-start">
          <img src="/images/dr_chintan_thakkar.jpg" alt="Dr. Chintan Thakkar" className="w-full rounded-3xl shadow-xl object-cover" />
          <div>
            <h2 className="font-heading text-2xl font-bold text-slate-900">About Dr. Chintan Thakkar</h2>
            <p className="mt-4 text-slate-600 leading-8">Dr. Chintan Thakkar is a highly experienced gynecologist and infertility specialist in Visnagar, Gujarat. He specializes in IVF (test tube baby treatment), IUI, ICSI, and advanced fertility procedures.</p>
            <p className="mt-4 text-slate-600 leading-8">With over 12+ years of experience in gynecology and 7+ years of dedicated IVF practice, he is known for his patient-friendly approach, accurate diagnosis, and transparent treatment planning, making him one of the most trusted IVF doctors in North Gujarat.</p>
            <div className="mt-6 grid grid-cols-2 gap-4">
              {[['7500+','IVF Cycles'],['15,000+','Consultations'],['5000+','Laparoscopic Surgeries'],['4800+','Safe Deliveries'],['80–85%','IVF Success Rate'],['12+','Years Experience']].map(([num,label]) => (
                <div key={label} className="rounded-2xl border border-primary-100 bg-primary-50 p-4 text-center">
                  <p className="text-2xl font-bold text-primary-500">{num}</p>
                  <p className="mt-1 text-xs font-semibold text-slate-600">{label}</p>
                </div>
              ))}
            </div>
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
export default DrChintan
