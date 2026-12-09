function Header() {
  return (
    <header className="flex items-center justify-between mb-8">
      <div>
        <p className="text-sm text-slate-400 mb-2">
          Workspace / Dashboard
        </p>

        <h1 className="text-2xl font-bold text-slate-900">
          Dashboard
        </h1>
      </div>

      <button className="w-10 h-10 rounded-full bg-violet-100 text-violet-700 font-semibold">
        AH
      </button>
    </header>
  )
}

export default Header