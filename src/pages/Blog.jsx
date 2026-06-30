import MainLayout from '../layouts/MainLayout'
import SectionHeading from '../components/SectionHeading'
import SEO from '../components/SEO'

const posts = [
  {
    title: 'Understanding IVF: What to expect',
    description: 'A gentle guide through the IVF process, timelines, and how to prepare with confidence.',
    category: 'IVF',
  },
  {
    title: 'Dental implant care essentials',
    description: 'Helpful advice for maintaining implants and enjoying a healthy, confident smile.',
    category: 'Dental',
  },
]

function Blog() {
  return (
    <MainLayout>
      <SEO title="Blog" description="Explore health, fertility, and dental care insights from the specialists at Drashti Care & Cure Hospital." path="/blog" />
      <section className="section-padding bg-slate-50">
        <div className="section-container">
          <SectionHeading eyebrow="Blog" title="Helpful articles for your health and wellness journey." description="Explore educational updates, practical advice, and care insights from our team." centered />
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {posts.map((post) => (
              <article key={post.title} className="rounded-[1.75rem] border border-slate-200 bg-white p-8 shadow-soft">
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary-700">{post.category}</p>
                <h3 className="mt-3 text-2xl font-semibold text-slate-900">{post.title}</h3>
                <p className="mt-4 text-slate-600">{post.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </MainLayout>
  )
}

export default Blog
