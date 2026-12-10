function SectionHeader({ title, description, actionLabel }) {
  return (
    <div className="mb-5 flex items-center justify-between gap-4">

      <div>
        <h2 className="text-lg font-semibold text-slate-900">
          {title}
        </h2>

        <p className="mt-1 text-sm text-slate-500">
          {description}
        </p>
      </div>

      <button className="shrink-0 text-sm font-medium text-violet-600 hover:text-violet-800">
        {actionLabel} →
      </button>

    </div>
  )
}

export default SectionHeader;