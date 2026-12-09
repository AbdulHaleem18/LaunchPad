
function WelcomeBanner({ onAddClick }) {
  return (
    <section className="mb-8 flex items-center justify-between gap-6 rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-500 p-8 text-white">

      <div>
        <p className="mb-3 text-xs uppercase tracking-widest text-violet-200">
          Your career journey
        </p>

        <h2 className="mb-2 text-2xl font-bold">
          Welcome back, Abdul!
        </h2>

        <p className="text-sm text-violet-100">
          Let's make progress towards your next opportunity.
        </p>
      </div>

      <button
        onClick={onAddClick}
        className="whitespace-nowrap rounded-lg bg-white px-5 py-3 text-sm font-semibold text-violet-700 transition hover:bg-violet-50"
      >
        + Add application
      </button>

    </section>
  )
}

export default WelcomeBanner
