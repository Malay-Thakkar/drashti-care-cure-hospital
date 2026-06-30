import { useParams } from 'react-router-dom'
import MainLayout from '../layouts/MainLayout'

function SingleBlog() {
  const { slug } = useParams()

  return (
    <MainLayout>
      <section className="section-padding bg-slate-50">
        <div className="section-container max-w-4xl rounded-[2rem] border border-slate-200 bg-white p-8 shadow-soft">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary-700">Blog</p>
          <h1 className="mt-3 text-3xl font-semibold text-slate-900">Article: {slug}</h1>
          <p className="mt-6 text-lg leading-8 text-slate-600">This single blog view is ready for content expansion and can be connected to the blog data next.</p>
        </div>
      </section>
    </MainLayout>
  )
}

export default SingleBlog
