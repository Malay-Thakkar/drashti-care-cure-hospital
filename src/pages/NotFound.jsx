import { Link } from 'react-router-dom'
import MainLayout from '../layouts/MainLayout'

function NotFound() {
  return (
    <MainLayout>
      <section className="section-padding bg-slate-50">
        <div className="section-container max-w-3xl rounded-[2rem] border border-slate-200 bg-white p-10 text-center shadow-soft">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary-700">404</p>
          <h1 className="mt-3 text-4xl font-semibold text-slate-900">Page not found</h1>
          <p className="mt-4 text-lg text-slate-600">The page you’re looking for may have moved or no longer exists.</p>
          <div className="mt-8">
            <Link to="/" className="btn-primary">Return Home</Link>
          </div>
        </div>
      </section>
    </MainLayout>
  )
}

export default NotFound
