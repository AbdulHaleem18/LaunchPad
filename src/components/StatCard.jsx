
function StatCard({ title, value, description }) {
  const cardStyles = {
    'Total Applications': {
      icon: '▤',
      color: 'bg-violet-50 text-violet-600',
    },
    Interviews: {
      icon: '♙',
      color: 'bg-emerald-50 text-emerald-600',
    },
    Assessments: {
      icon: '✓',
      color: 'bg-amber-50 text-amber-600',
    },
    Offers: {
      icon: '★',
      color: 'bg-blue-50 text-blue-600',
    },
  }

  const style = cardStyles[title] || {
    icon: '•',
    color: 'bg-slate-100 text-slate-600',
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-md">

      <div className="flex items-center justify-between">

        <p className="text-sm font-medium text-slate-500">
          {title}
        </p>

        <div className={`flex h-10 w-10 items-center justify-center rounded-xl text-lg font-bold ${style.color}`}>
          {style.icon}
        </div>

      </div>

      <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900">
        {value}
      </h2>

      <p className="mt-2 text-xs text-slate-500">
        {description}
      </p>

    </div>
  )
}

export default StatCard
