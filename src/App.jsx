import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Suspense, lazy } from 'react'
import LoadingSpinner from './components/LoadingSpinner'

const Home = lazy(() => import('./pages/Home'))
const About = lazy(() => import('./pages/About'))
const Services = lazy(() => import('./pages/Services'))
const IVFCentre = lazy(() => import('./pages/IVFCentre'))
const DentalCare = lazy(() => import('./pages/DentalCare'))
const Doctors = lazy(() => import('./pages/Doctors'))
const Facilities = lazy(() => import('./pages/Facilities'))
const Gallery = lazy(() => import('./pages/Gallery'))
const Testimonials = lazy(() => import('./pages/Testimonials'))
const Blog = lazy(() => import('./pages/Blog'))
const SingleBlog = lazy(() => import('./pages/SingleBlog'))
const FAQ = lazy(() => import('./pages/FAQ'))
const Contact = lazy(() => import('./pages/Contact'))
const AdminPanel = lazy(() => import('./pages/AdminPanel'))
const NotFound = lazy(() => import('./pages/NotFound'))

// New pages
const DrChintan = lazy(() => import('./pages/DrChintan'))
const DrDrashti = lazy(() => import('./pages/DrDrashti'))
const Infrastructure = lazy(() => import('./pages/Infrastructure'))
const IVFCost = lazy(() => import('./pages/IVFCost'))
const Maternity = lazy(() => import('./pages/Maternity'))
const Laparoscopy = lazy(() => import('./pages/Laparoscopy'))
const SuccessStory = lazy(() => import('./pages/SuccessStory'))

function App() {
  return (
    <Router>
      <Suspense fallback={<LoadingSpinner />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/ivf-centre" element={<IVFCentre />} />
          <Route path="/dental-care" element={<DentalCare />} />
          <Route path="/doctors" element={<Doctors />} />
          <Route path="/doctors/chintan" element={<DrChintan />} />
          <Route path="/doctors/drashti" element={<DrDrashti />} />
          <Route path="/facilities" element={<Facilities />} />
          <Route path="/infrastructure" element={<Infrastructure />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/testimonials" element={<Testimonials />} />
          <Route path="/success-story" element={<SuccessStory />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<SingleBlog />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/ivf-cost" element={<IVFCost />} />
          <Route path="/maternity" element={<Maternity />} />
          <Route path="/laparoscopy" element={<Laparoscopy />} />
          <Route path="/admin-panel-4f8c7d9e" element={<AdminPanel />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </Router>
  )
}

export default App
