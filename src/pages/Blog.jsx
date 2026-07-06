import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiCalendar, FiUser, FiArrowRight, FiSearch } from 'react-icons/fi'
import MainLayout from '../layouts/MainLayout'
import SEO from '../components/SEO'
import { supabase } from '../lib/supabase'

const CATEGORIES = ['All', 'IVF', 'Fertility', 'Maternity', 'Laparoscopy', 'Health', 'General']

function BlogCard({ post, index }) {
  const date = post.created_at
    ? new Date(post.created_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
    : ''

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.07 }}
      className="group flex flex-col rounded-3xl border border-slate-100 bg-white shadow-sm overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
    >
      {/* Category pill */}
      <div className="px-6 pt-6 pb-0">
        <span className="inline-block rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider"
          style={{ background: '#fdf0f6', color: '#e61b72' }}>
          {post.category || 'Health'}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-heading text-xl font-bold text-slate-900 leading-snug group-hover:text-primary-600 transition-colors line-clamp-2"
          style={{ '--tw-text-opacity': 1 }}>
          {post.title}
        </h3>
        {post.excerpt && (
          <p className="mt-3 text-sm text-slate-500 leading-6 line-clamp-3 flex-1">{post.excerpt}</p>
        )}

        <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
          <div className="flex items-center gap-3 text-xs text-slate-400">
            {post.author && (
              <span className="flex items-center gap-1">
                <FiUser className="h-3.5 w-3.5" />
                {post.author}
              </span>
            )}
            {date && (
              <span className="flex items-center gap-1">
                <FiCalendar className="h-3.5 w-3.5" />
                {date}
              </span>
            )}
          </div>
          <Link
            to={`/blog/${post.slug}`}
            className="flex items-center gap-1 text-xs font-bold transition-colors"
            style={{ color: '#e61b72' }}
          >
            Read <FiArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </motion.article>
  )
}

function SkeletonCard() {
  return (
    <div className="rounded-3xl border border-slate-100 bg-white shadow-sm overflow-hidden animate-pulse">
      <div className="px-6 pt-6"><div className="h-5 w-20 rounded-full bg-slate-200" /></div>
      <div className="p-6 space-y-3">
        <div className="h-6 w-3/4 rounded bg-slate-200" />
        <div className="h-4 w-full rounded bg-slate-100" />
        <div className="h-4 w-5/6 rounded bg-slate-100" />
        <div className="mt-5 border-t border-slate-100 pt-4 flex justify-between">
          <div className="h-3 w-32 rounded bg-slate-200" />
          <div className="h-3 w-12 rounded bg-slate-200" />
        </div>
      </div>
    </div>
  )
}

function Blog() {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState('All')

  useEffect(() => {
    const fetchPosts = async () => {
      setLoading(true)
      const { data, error } = await supabase
        .from('blogs')
        .select('id, title, slug, excerpt, author, category, created_at, is_published')
        .eq('is_published', true)
        .order('created_at', { ascending: false })
      if (!error && data) setPosts(data)
      setLoading(false)
    }
    fetchPosts()
  }, [])

  const filtered = posts.filter(p => {
    const matchCat = activeCategory === 'All' || (p.category || '').toLowerCase() === activeCategory.toLowerCase()
    const matchSearch = search === '' ||
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      (p.excerpt || '').toLowerCase().includes(search.toLowerCase())
    return matchCat && matchSearch
  })

  return (
    <MainLayout>
      <SEO
        title="Blog | Drashti Care & Cure Hospital"
        description="Read health, fertility, and maternity articles from the specialists at Drashti Care & Cure Hospital, Visnagar."
        path="/blog"
      />

      {/* Hero */}
      <section className="py-20 text-white text-center" style={{ background: 'linear-gradient(135deg,#091427 0%,#172d56 50%,#1e3a6e 100%)' }}>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <span className="mb-3 inline-block rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-widest"
            style={{ background: 'rgba(230,27,114,0.2)', color: '#f27db8' }}>
            Health Articles
          </span>
          <h1 className="font-heading text-4xl font-bold sm:text-5xl">
            Our Health <span style={{ color: '#f27db8' }}>Blog</span>
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-slate-300">
            Educational updates, practical advice, and care insights from our specialists.
          </p>
        </motion.div>
      </section>

      {/* Filters */}
      <section className="sticky top-[3.25rem] z-30 border-b border-slate-200 bg-white/95 backdrop-blur-lg">
        <div className="section-container flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between">
          {/* Search */}
          <div className="relative flex-1 max-w-sm">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search articles..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 pl-9 pr-4 py-2 text-sm text-slate-900 outline-none transition-all focus:ring-2"
              style={{ '--tw-ring-color': '#e61b72' }}
            />
          </div>
          {/* Category tabs */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className="rounded-full px-4 py-1.5 text-xs font-semibold transition-all"
                style={activeCategory === cat
                  ? { background: '#e61b72', color: '#fff' }
                  : { background: '#f1f5f9', color: '#475569' }
                }
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="section-padding bg-slate-50">
        <div className="section-container">
          {loading ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3, 4, 5, 6].map(i => <SkeletonCard key={i} />)}
            </div>
          ) : filtered.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filtered.map((post, i) => <BlogCard key={post.id} post={post} index={i} />)}
            </div>
          ) : (
            <div className="py-24 text-center">
              <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full" style={{ background: '#fdf0f6' }}>
                <span className="text-4xl">📝</span>
              </div>
              <h3 className="font-heading text-xl font-bold text-slate-700">
                {posts.length === 0 ? 'No articles published yet' : 'No results found'}
              </h3>
              <p className="mt-2 text-sm text-slate-400">
                {posts.length === 0
                  ? 'Check back soon — our team is writing articles for you.'
                  : 'Try a different search term or category.'}
              </p>
              {search || activeCategory !== 'All' ? (
                <button
                  onClick={() => { setSearch(''); setActiveCategory('All') }}
                  className="mt-5 rounded-xl px-5 py-2.5 text-sm font-semibold text-white"
                  style={{ background: '#e61b72' }}
                >
                  Clear Filters
                </button>
              ) : null}
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 text-center" style={{ background: 'linear-gradient(135deg,#1e3a6e,#2d59bc)' }}>
        <div className="section-container">
          <h2 className="font-heading text-2xl font-bold text-white">Have a health question?</h2>
          <p className="mt-2 text-slate-300">Our specialists are here to help. Reach out anytime.</p>
          <a
            href="https://wa.me/919558165965"
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-bold text-white shadow-lg transition-all"
            style={{ background: '#e61b72', boxShadow: '0 4px 16px rgba(230,27,114,0.4)' }}
          >
            Chat on WhatsApp
          </a>
        </div>
      </section>
    </MainLayout>
  )
}

export default Blog
