import { useMemo, useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'
import MainLayout from '../layouts/MainLayout'
import { FiTrash2, FiPlus, FiSave, FiLogOut } from 'react-icons/fi'

// ── Testimonials Tab ──────────────────────────────────────────────────────────
function TestimonialsTab() {
  const [items, setItems] = useState([])
  const [form, setForm] = useState({ name: '', label: '', quote: '', rating: 5, is_published: true })
  const [saving, setSaving] = useState(false)
  const [msg, setMsg] = useState('')

  const load = async () => {
    const { data } = await supabase.from('testimonials').select('*').order('created_at', { ascending: false })
    if (data) setItems(data)
  }
  useEffect(() => { load() }, [])

  const save = async (e) => {
    e.preventDefault(); setSaving(true)
    const { error } = await supabase.from('testimonials').insert([form])
    setSaving(false)
    if (error) { setMsg('Error: ' + error.message) }
    else { setMsg('Saved!'); setForm({ name: '', label: '', quote: '', rating: 5, is_published: true }); load() }
    setTimeout(() => setMsg(''), 3000)
  }

  const del = async (id) => {
    await supabase.from('testimonials').delete().eq('id', id); load()
  }

  const toggle = async (id, val) => {
    await supabase.from('testimonials').update({ is_published: !val }).eq('id', id); load()
  }

  return (
    <div className="space-y-6">
      <form onSubmit={save} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-3">
        <h3 className="font-bold text-slate-800">Add New Testimonial</h3>
        <div className="grid gap-3 sm:grid-cols-2">
          <input required className="input-field" placeholder="Patient Name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
          <input className="input-field" placeholder="Label (e.g. IVF Patient)" value={form.label} onChange={e => setForm({...form, label: e.target.value})} />
        </div>
        <textarea required rows={3} className="input-field w-full" placeholder="Patient's testimonial..." value={form.quote} onChange={e => setForm({...form, quote: e.target.value})} />
        <div className="flex items-center gap-4">
          <select className="input-field" value={form.rating} onChange={e => setForm({...form, rating: Number(e.target.value)})}>
            {[5,4,3,2,1].map(n => <option key={n} value={n}>{n} Stars</option>)}
          </select>
          <label className="flex items-center gap-2 text-sm font-medium text-slate-700">
            <input type="checkbox" checked={form.is_published} onChange={e => setForm({...form, is_published: e.target.checked})} /> Published
          </label>
          <button type="submit" disabled={saving} className="ml-auto flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold text-white disabled:opacity-60" style={{background:'#e61b72'}}>
            <FiSave /> {saving ? 'Saving…' : 'Save'}
          </button>
        </div>
        {msg && <p className="text-sm font-medium text-green-600">{msg}</p>}
      </form>

      <div className="space-y-3">
        {items.map(item => (
          <div key={item.id} className="flex items-start gap-3 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm">
            <div className="flex-1">
              <p className="font-semibold text-slate-900">{item.name} <span className="ml-2 text-xs" style={{color:'#e61b72'}}>{item.label}</span></p>
              <p className="mt-1 text-sm text-slate-500 line-clamp-2">"{item.quote}"</p>
            </div>
            <button onClick={() => toggle(item.id, item.is_published)} className={`rounded-lg px-3 py-1 text-xs font-semibold ${item.is_published ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-500'}`}>
              {item.is_published ? 'Live' : 'Draft'}
            </button>
            <button onClick={() => del(item.id)} className="flex h-8 w-8 items-center justify-center rounded-lg bg-red-50 text-red-500 hover:bg-red-100"><FiTrash2 className="h-4 w-4" /></button>
          </div>
        ))}
        {items.length === 0 && <p className="text-center text-sm text-slate-400 py-8">No testimonials yet. Add one above.</p>}
      </div>
    </div>
  )
}

// ── Success Stories Tab ───────────────────────────────────────────────────────
function SuccessStoriesTab() {
  const [items, setItems] = useState([])
  const [form, setForm] = useState({ title: '', youtube_url: '', description: '', is_published: true })
  const [saving, setSaving] = useState(false)
  const [msg, setMsg] = useState('')

  const load = async () => {
    const { data } = await supabase.from('success_stories').select('*').order('created_at', { ascending: false })
    if (data) setItems(data)
  }
  useEffect(() => { load() }, [])

  const save = async (e) => {
    e.preventDefault(); setSaving(true)
    const { error } = await supabase.from('success_stories').insert([form])
    setSaving(false)
    if (error) { setMsg('Error: ' + error.message) }
    else { setMsg('Saved!'); setForm({ title: '', youtube_url: '', description: '', is_published: true }); load() }
    setTimeout(() => setMsg(''), 3000)
  }

  const del = async (id) => { await supabase.from('success_stories').delete().eq('id', id); load() }
  const toggle = async (id, val) => { await supabase.from('success_stories').update({ is_published: !val }).eq('id', id); load() }

  const getThumb = (url) => {
    const match = (url || '').match(/(?:v=|youtu\.be\/|embed\/)([^&?/]+)/)
    return match ? `https://img.youtube.com/vi/${match[1]}/mqdefault.jpg` : null
  }

  return (
    <div className="space-y-6">
      <form onSubmit={save} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-3">
        <h3 className="font-bold text-slate-800">Add Success Story Video</h3>
        <input required className="input-field w-full" placeholder="Title (e.g. IVF Success - Happy Couple)" value={form.title} onChange={e => setForm({...form, title: e.target.value})} />
        <input required className="input-field w-full" placeholder="YouTube URL (e.g. https://youtu.be/xxxxx)" value={form.youtube_url} onChange={e => setForm({...form, youtube_url: e.target.value})} />
        <textarea rows={2} className="input-field w-full" placeholder="Short description (optional)" value={form.description} onChange={e => setForm({...form, description: e.target.value})} />
        <div className="flex items-center gap-4">
          <label className="flex items-center gap-2 text-sm font-medium text-slate-700">
            <input type="checkbox" checked={form.is_published} onChange={e => setForm({...form, is_published: e.target.checked})} /> Published
          </label>
          <button type="submit" disabled={saving} className="ml-auto flex items-center gap-2 rounded-xl bg-orange-500 px-5 py-2.5 text-sm font-bold text-white hover:bg-orange-600 disabled:opacity-60">
            <FiSave /> {saving ? 'Saving…' : 'Save'}
          </button>
        </div>
        {msg && <p className="text-sm font-medium text-green-600">{msg}</p>}
      </form>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map(item => {
          const thumb = getThumb(item.youtube_url)
          return (
            <div key={item.id} className="rounded-2xl border border-slate-100 bg-white shadow-sm overflow-hidden">
              {thumb && <img src={thumb} alt={item.title} className="w-full h-36 object-cover" />}
              <div className="p-4">
                <p className="font-semibold text-slate-900 text-sm">{item.title}</p>
                <p className="mt-1 text-xs text-slate-500 line-clamp-2">{item.description}</p>
                <div className="mt-3 flex gap-2">
                  <button onClick={() => toggle(item.id, item.is_published)} className={`rounded-lg px-3 py-1 text-xs font-semibold ${item.is_published ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-500'}`}>
                    {item.is_published ? 'Live' : 'Draft'}
                  </button>
                  <button onClick={() => del(item.id)} className="ml-auto flex h-7 w-7 items-center justify-center rounded-lg bg-red-50 text-red-500 hover:bg-red-100"><FiTrash2 className="h-3.5 w-3.5" /></button>
                </div>
              </div>
            </div>
          )
        })}
        {items.length === 0 && <p className="col-span-3 text-center text-sm text-slate-400 py-8">No stories yet.</p>}
      </div>
    </div>
  )
}

// ── Blog Tab ──────────────────────────────────────────────────────────────────
function BlogTab() {
  const [items, setItems] = useState([])
  const [form, setForm] = useState({ title: '', slug: '', excerpt: '', content: '', author: 'Dr. Chintan Thakkar', category: 'Health', is_published: false })
  const [saving, setSaving] = useState(false)
  const [msg, setMsg] = useState('')

  const load = async () => {
    const { data } = await supabase.from('blogs').select('id,title,slug,excerpt,author,is_published,created_at').order('created_at', { ascending: false })
    if (data) setItems(data)
  }
  useEffect(() => { load() }, [])

  const slugify = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')

  const save = async (e) => {
    e.preventDefault(); setSaving(true)
    const payload = { ...form, slug: form.slug || slugify(form.title) }
    const { error } = await supabase.from('blogs').insert([payload])
    setSaving(false)
    if (error) { setMsg('Error: ' + error.message) }
    else { setMsg('Saved!'); setForm({ title: '', slug: '', excerpt: '', content: '', author: 'Dr. Chintan Thakkar', category: 'Health', is_published: false }); load() }
    setTimeout(() => setMsg(''), 3000)
  }

  const del = async (id) => { await supabase.from('blogs').delete().eq('id', id); load() }
  const toggle = async (id, val) => { await supabase.from('blogs').update({ is_published: !val }).eq('id', id); load() }

  return (
    <div className="space-y-6">
      <form onSubmit={save} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-3">
        <h3 className="font-bold text-slate-800">Add New Blog Post</h3>
        <div className="grid gap-3 sm:grid-cols-2">
          <input required className="input-field" placeholder="Blog Title" value={form.title} onChange={e => setForm({...form, title: e.target.value, slug: slugify(e.target.value)})} />
          <input className="input-field" placeholder="Slug (auto-generated)" value={form.slug} onChange={e => setForm({...form, slug: e.target.value})} />
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <input className="input-field" placeholder="Author" value={form.author} onChange={e => setForm({...form, author: e.target.value})} />
          <select className="input-field" value={form.category} onChange={e => setForm({...form, category: e.target.value})}>
            {['Health','IVF','Fertility','Maternity','Laparoscopy','General'].map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <textarea rows={2} className="input-field w-full" placeholder="Short excerpt/description" value={form.excerpt} onChange={e => setForm({...form, excerpt: e.target.value})} />
        <textarea required rows={6} className="input-field w-full font-mono text-xs" placeholder="Full blog content (HTML or markdown)" value={form.content} onChange={e => setForm({...form, content: e.target.value})} />
        <div className="flex items-center gap-4">
          <label className="flex items-center gap-2 text-sm font-medium text-slate-700">
            <input type="checkbox" checked={form.is_published} onChange={e => setForm({...form, is_published: e.target.checked})} /> Publish immediately
          </label>
          <button type="submit" disabled={saving} className="ml-auto flex items-center gap-2 rounded-xl bg-orange-500 px-5 py-2.5 text-sm font-bold text-white hover:bg-orange-600 disabled:opacity-60">
            <FiSave /> {saving ? 'Saving…' : 'Publish'}
          </button>
        </div>
        {msg && <p className="text-sm font-medium text-green-600">{msg}</p>}
      </form>

      <div className="space-y-3">
        {items.map(item => (
          <div key={item.id} className="flex items-start gap-3 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm">
            <div className="flex-1">
              <p className="font-semibold text-slate-900">{item.title}</p>
              <p className="mt-0.5 text-xs text-slate-500">{item.author} · /{item.slug}</p>
              {item.excerpt && <p className="mt-1 text-xs text-slate-400 line-clamp-1">{item.excerpt}</p>}
            </div>
            <button onClick={() => toggle(item.id, item.is_published)} className={`rounded-lg px-3 py-1 text-xs font-semibold ${item.is_published ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-500'}`}>
              {item.is_published ? 'Live' : 'Draft'}
            </button>
            <button onClick={() => del(item.id)} className="flex h-8 w-8 items-center justify-center rounded-lg bg-red-50 text-red-500 hover:bg-red-100"><FiTrash2 className="h-4 w-4" /></button>
          </div>
        ))}
        {items.length === 0 && <p className="text-center text-sm text-slate-400 py-8">No blog posts yet.</p>}
      </div>
    </div>
  )
}

// ── Admin Panel ───────────────────────────────────────────────────────────────
const TABS = ['Testimonials', 'Success Stories', 'Blog']

function AdminPanel() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [message, setMessage] = useState('')
  const [activeTab, setActiveTab] = useState('Testimonials')

  const canAccess = useMemo(() =>
    username === import.meta.env.VITE_ADMIN_USERNAME && password === import.meta.env.VITE_ADMIN_PASSWORD,
    [username, password]
  )

  const handleLogin = (e) => {
    e.preventDefault()
    if (canAccess) { setIsLoggedIn(true); setMessage('') }
    else setMessage('Invalid credentials')
  }

  return (
    <MainLayout>
      <section className="section-padding bg-slate-50 min-h-screen">
        <div className="section-container max-w-5xl">
          {!isLoggedIn ? (
            <div className="mx-auto max-w-sm rounded-3xl border border-slate-200 bg-white p-8 shadow-lg">
              <div className="mb-6 text-center">
                <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl" style={{background:'#fdf0f6'}}>
                  <span className="text-2xl">🔐</span>
                </div>
                <h1 className="font-heading text-2xl font-bold text-slate-900">Admin Panel</h1>
                <p className="mt-1 text-sm text-slate-500">Drashti IVF Centre</p>
              </div>
              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-600">Username</label>
                  <input className="input-field w-full" value={username} onChange={e => setUsername(e.target.value)} />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-600">Password</label>
                  <input type="password" className="input-field w-full" value={password} onChange={e => setPassword(e.target.value)} />
                </div>
                {message && <p className="text-sm text-red-600">{message}</p>}
                <button type="submit" className="w-full rounded-xl py-3 text-sm font-bold text-white transition-colors" style={{background:'#e61b72'}}>Login</button>
              </form>
            </div>
          ) : (
            <div>
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <h1 className="font-heading text-2xl font-bold text-slate-900">Admin Panel</h1>
                  <p className="text-sm text-slate-500">Manage website content via Supabase</p>
                </div>
                <button onClick={() => setIsLoggedIn(false)} className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-50">
                  <FiLogOut /> Logout
                </button>
              </div>

              {/* Tabs */}
              <div className="mb-6 flex gap-2 rounded-2xl border border-slate-200 bg-white p-1.5 shadow-sm">
                {TABS.map(tab => (
                  <button key={tab} onClick={() => setActiveTab(tab)}
                    className={`flex-1 rounded-xl py-2.5 text-sm font-semibold transition-all ${activeTab === tab ? 'text-white shadow-sm' : 'text-slate-600 hover:bg-slate-50'}`}
                  style={activeTab === tab ? {background:'#e61b72'} : {}}>
                    {tab}
                  </button>
                ))}
              </div>

              {activeTab === 'Testimonials' && <TestimonialsTab />}
              {activeTab === 'Success Stories' && <SuccessStoriesTab />}
              {activeTab === 'Blog' && <BlogTab />}
            </div>
          )}
        </div>
      </section>

      <style>{`
        .input-field {
          border-radius: 0.75rem;
          border: 1px solid #e2e8f0;
          background: #f8fafc;
          padding: 0.625rem 1rem;
          font-size: 0.875rem;
          color: #0f172a;
          outline: none;
          transition: border-color 0.15s, box-shadow 0.15s;
        }
        .input-field:focus {
          border-color: #e61b72;
          box-shadow: 0 0 0 3px rgba(230,27,114,0.15);
        }
      `}</style>
    </MainLayout>
  )
}

export default AdminPanel
