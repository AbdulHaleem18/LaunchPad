
function Sidebar() {
  return (
    <aside className="w-64 min-h-screen bg-white border-r border-slate-200 flex flex-col p-5">

      {/* Logo */}
      <div className="mb-10 px-2">
        <h1 className="text-2xl font-bold text-slate-900">
          Launch<span className="text-violet-600">Pad</span>
        </h1>
        <p className="text-xs text-slate-400 mt-1">
          Your career workspace
        </p>
      </div>

      {/* Navigation */}
      <nav className="flex flex-col gap-2">

        <a
          href="#"
          className="bg-violet-50 text-violet-700 font-medium rounded-lg px-4 py-3"
        >
          Dashboard
        </a>

        <a
          href="#"
          className="text-slate-500 hover:bg-slate-100 rounded-lg px-4 py-3 transition"
        >
          Opportunities
        </a>

        <a
          href="#"
          className="text-slate-500 hover:bg-slate-100 rounded-lg px-4 py-3 transition"
        >
          Applications
        </a>

        <a
          href="#"
          className="text-slate-500 hover:bg-slate-100 rounded-lg px-4 py-3 transition"
        >
          Preparation
        </a>

        <a
          href="#"
          className="text-slate-500 hover:bg-slate-100 rounded-lg px-4 py-3 transition"
        >
          My Skills
        </a>

      </nav>

      {/* Bottom Section */}
      <div className="mt-auto">

        <a
          href="#"
          className="block text-slate-500 hover:bg-slate-100 rounded-lg px-4 py-3 transition"
        >
          Settings
        </a>

        <div className=" border-t border-slate-200 mt-4 pt-4 flex items-center gap-3">

          <div className="w-10 h-10 rounded-full bg-violet-100 text-violet-700 flex items-center justify-center font-semibold">
            AH
          </div>

          <div>
            <p className="text-sm font-semibold text-slate-800">
              Abdul Haleem
            </p>
            <p className="text-xs text-slate-400">
              Student
            </p>
          </div>

        </div>

      </div>

    </aside>
  )
}

export default Sidebar
