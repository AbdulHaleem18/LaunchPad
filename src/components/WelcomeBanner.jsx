
function WelcomeBanner({ onAddClick }) {
  return (
    <section className="relative mb-8 flex flex-col gap-6 overflow-hidden rounded-2xl bg-gradient-to-r from-violet-700 via-violet-600 to-indigo-600 p-6 text-white shadow-lg shadow-violet-100 sm:flex-row sm:items-center sm:justify-between sm:p-8">

      {/* Decorative background */}
      <div className="pointer-events-none absolute -right-10 -top-16 h-48 w-48 rounded-full border-[25px] border-white/10" />
      <div className="pointer-events-none absolute -bottom-20 right-32 h-40 w-40 rounded-full bg-white/5" />

      <div className="relative z-10">
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-violet-200">
          Your career journey
        </p>

        <h2 className="mb-2 text-2xl font-bold tracking-tight sm:text-3xl">
          Welcome back, Abdul!
        </h2>

        <p className="max-w-md text-sm leading-relaxed text-violet-100">
          Every application brings you one step closer to your next opportunity.
          Keep moving forward!
        </p>
      </div>

      <button
        type="button"
        onClick={onAddClick}
        className="relative z-10 flex shrink-0 items-center justify-center gap-2 self-start rounded-xl bg-white px-5 py-3 text-sm font-semibold text-violet-700 shadow-sm transition hover:-translate-y-0.5 hover:bg-violet-50 hover:shadow-md active:translate-y-0 sm:self-center"
      >
        <span className="text-lg">+</span>
        Add application
      </button>

    </section>
  )
}

export default WelcomeBanner
