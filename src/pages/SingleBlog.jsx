import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiCalendar, FiUser, FiArrowLeft, FiTag } from 'react-icons/fi'
import MainLayout from '../layouts/MainLayout'
import SEO from '../components/SEO'
import { supabase } from '../lib/supabase'

function SingleBlog() {
  const { slug } = useParams()
  const [post, setPost] = useState(null)
  const [loading, setLoading] = useState(true)
  const [notFound, setNotFound] = useState(false)

  useEffect(() => {
    const fetch = async () => {
      setLoading(true)
      const { data, error } = await supabase
        .from('blogs')
        .select('*')
        .eq('slug', slug)
        .eq('is_published', true)
        .single()
      if (error || !data) setNotFound(true)
      else setPost(data)
      setLoading(false)
    }
    fetch()
  }, [slug])

  const formattedDate = post?.created_at
    ? new Date(post.created_at).toLocaleDateString('en-IN', {
        day: 'numeric', month: 'long', year: 'numeric',
      })
    : ''

  if (loading) return (
    <MainLayout>
      <section className="section-padding bg-slate-50">
        <div className="section-container max-w-3xl">
          <div className="animate-pulse space-y-5">
            <div className="h-4 w-24 rounded-full bg-slate-200" />
            <div className="h-9 w-3/4 rounded-xl bg-slate-200" />
            <div className="h-4 w-48 rounded bg-slate-200" />
            <div className="mt-8 space-y-3">
              {[1,2,3,4,5].map(i => <div key={i} className="h-4 rounded bg-slate-100" />)}
            </div>
          </div>
        </div>
      </section>
    </MainLayout>
  )

  if (notFound) return (
    <MainLayout>
      <section className="section-padding bg-slate-50">
        <div className="section-container max-w-3xl text-center py-24">
          <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full" style={{ background: '#fdf0f6' }}>
            <span className="text-4xl">📄</span>
          </div>
          <h1 className="font-heading text-2xl font-bold text-slate-800">Article not found</h1>
          <p className="mt-2 text-slate-500">This article may have been removed or is not published yet.</p>
          <Link to="/blog"
            className="mt-6 inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold text-white"
            style={{ background: '#e61b72' }}
          >
            <FiArrowLeft /> Back to Blog
          </Link>
        </div>
      </section>
    </MainLayout>
  )

  return (
    <MainLayout>
      <SEO
        title={`${post.title} | Drashti Care & Cure Hospital`}
        description={post.excerpt || post.title}
        path={`/blog/${post.slug}`}
      />

      {/* Hero */}
      <section className="py-16 text-white" style={{ background: 'linear-gradient(135deg,#091427 0%,#172d56 50%,#1e3a6e 100%)' }}>
        <div className="section-container max-w-3xl">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            {/* Back link */}
            <Link to="/blog" className="mb-6 inline-flex items-center gap-1.5 text-sm text-slate-400 hover:text-white transition-colors">
              <FiArrowLeft className="h-4 w-4" /> Back to Blog
            </Link>

            {/* Category */}
            {post.category && (
              <div className="mb-4">
                <span className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider"
                  style={{ background: 'rgba(230,27,114,0.2)', color: '#f27db8' }}>
                  <FiTag className="h-3 w-3" /> {post.category}
                </span>
              </div>
            )}

            {/* Title */}
            <h1 className="font-heading text-3xl font-bold leading-tight text-white sm:text-4xl">
              {post.title}
            </h1>

            {/* Excerpt */}
            {post.excerpt && (
              <p className="mt-4 text-lg text-slate-300 leading-relaxed">{post.excerpt}</p>
            )}

            {/* Meta */}
            <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-slate-400">
              {post.author && (
                <span className="flex items-center gap-1.5">
                  <FiUser className="h-4 w-4" style={{ color: '#e61b72' }} />
                  {post.author}
                </span>
              )}
              {formattedDate && (
                <span className="flex items-center gap-1.5">
                  <FiCalendar className="h-4 w-4" style={{ color: '#e61b72' }} />
                  {formattedDate}
                </span>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Cover image */}
      {post.cover_image && (
        <div className="section-container max-w-3xl -mb-8 mt-8">
          <img
            src={post.cover_image}
            alt={post.title}
            className="w-full rounded-3xl object-cover shadow-xl"
            style={{ maxHeight: '420px' }}
          />
        </div>
      )}

      {/* Content */}
      <section className="section-padding bg-slate-50">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="section-container max-w-3xl"
        >
          <article className="rounded-3xl border border-slate-100 bg-white p-8 shadow-sm lg:p-12">
            {post.content ? (
              <div
                className="prose prose-slate max-w-none prose-headings:font-heading prose-headings:text-slate-900 prose-p:text-slate-600 prose-p:leading-8 prose-a:text-pink-600 prose-strong:text-slate-800 prose-li:text-slate-600"
                dangerouslySetInnerHTML={{ __html: post.content }}
              />
            ) : (
              <p className="text-slate-400 italic">No content available for this article.</p>
            )}
          </article>

          {/* Footer nav */}
          <div className="mt-8 flex items-center justify-between">
            <Link to="/blog"
              className="inline-flex items-center gap-2 rounded-xl border px-5 py-2.5 text-sm font-semibold text-slate-700 transition-all hover:bg-slate-100"
              style={{ borderColor: '#e2e8f0' }}
            >
              <FiArrowLeft /> All Articles
            </Link>
            <a
              href="https://wa.me/919558165965"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold text-white transition-all"
              style={{ background: '#e61b72' }}
            >
              Book Consultation →
            </a>
          </div>
        </motion.div>
      </section>
    </MainLayout>
  )
}

export default SingleBlog
