function StatCard({ value, label, description }) {
  return (
    <div className="group flex flex-col items-center justify-center rounded-3xl border border-slate-100 bg-white px-6 py-8 text-center shadow-soft transition-all duration-300 hover:shadow-soft-md hover:-translate-y-1">
      <p className="font-heading text-4xl font-bold text-teal-600">{value}</p>
      <p className="mt-2 text-sm font-semibold text-slate-700">{label}</p>
      {description && <p className="mt-2 text-xs text-slate-500">{description}</p>}
    </div>
  )
}

export default StatCard
