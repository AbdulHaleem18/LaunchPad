
function ApplicationItem({ application, onDelete, onEdit }) {
  const statusStyles = {
    Interview: 'bg-emerald-50 text-emerald-700 ring-emerald-100',
    Applied: 'bg-blue-50 text-blue-700 ring-blue-100',
    Assessment: 'bg-amber-50 text-amber-700 ring-amber-100',
    Offer: 'bg-violet-50 text-violet-700 ring-violet-100',
    Rejected: 'bg-red-50 text-red-700 ring-red-100',
  }

  const companyInitial = application.company.charAt(0).toUpperCase()

  return (
    <div className="group flex flex-col gap-4 border-b border-slate-100 px-3 py-5 transition hover:bg-slate-50 sm:flex-row sm:items-center">

      {/* Company Icon */}
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-violet-100 text-lg font-bold text-violet-700">
        {companyInitial}
      </div>

      {/* Application Details */}
      <div className="min-w-0 flex-1">
        <h3 className="text-sm font-semibold text-slate-900">
          {application.role}
        </h3>

        <p className="mt-1 text-sm text-slate-500">
          {application.company} · {application.location}
        </p>

        <p className="mt-1 text-xs text-slate-400">
          Applied on {application.date}
        </p>
      </div>

      {/* Status and Actions */}
      <div className="flex flex-wrap items-center gap-2">

        <span
          className={`rounded-full px-3 py-1.5 text-xs font-semibold ring-1 ring-inset ${
            statusStyles[application.status] ||
            'bg-slate-100 text-slate-600 ring-slate-200'
          }`}
        >
          {application.status}
        </span>

        {/* Edit Button */}
        <button
          onClick={() => onEdit(application)}
          className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-600 transition hover:border-violet-200 hover:bg-violet-50 hover:text-violet-700"
        >
          Edit
        </button>

        {/* Delete Button */}
        <button
          onClick={() => onDelete(application.id)}
          className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-500 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600"
        >
          Delete
        </button>

      </div>

    </div>
  )
}

export default ApplicationItem
