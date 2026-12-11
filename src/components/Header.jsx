
function Header() {
  return (
    <header className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p className="mb-2 flex items-center gap-2 text-xs font-bold text-slate-400">
          <span>Workspace</span>
          <span>/</span>
          <span className="text-violet-600">Dashboard</span>
        </p>

        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Dashboard
        </h1>

        <p className="mt-1 text-sm text-slate-500">
          Here's what's happening with your career journey.
        </p>
      </div>

      <button
        type="button"
        className="flex h-11 w-11 items-center justify-center self-start rounded-full border border-violet-100 bg-violet-50 text-sm font-bold text-violet-700 transition hover:bg-violet-100 sm:self-auto"
        title="Your profile"
      >
        AH
      </button>
    </header>
  )
}

export default Header
