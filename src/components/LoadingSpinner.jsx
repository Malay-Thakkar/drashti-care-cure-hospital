const LoadingSpinner = () => (
  <div className="flex min-h-screen items-center justify-center bg-slate-50" role="status" aria-live="polite">
    <div className="flex flex-col items-center gap-4">
      <div className="h-12 w-12 animate-spin rounded-full border-4 border-primary-700 border-t-transparent" />
      <p className="text-sm font-medium text-slate-600">Loading the hospital experience...</p>
    </div>
  </div>
)

export default LoadingSpinner
