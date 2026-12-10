function ApplicationItem({ application, onDelete ,onEdit }) {
  const statusStyles = {
    Interview: 'bg-emerald-50 text-emerald-700',
    Applied: 'bg-blue-50 text-blue-700',
    Assessment: 'bg-amber-50 text-amber-700',
    Offer: 'bg-violet-50 text-violet-700',
    Rejected: 'bg-red-50 text-red-700',
  }

  const companyInitial = application.company.charAt(0)

  return (
    <div className="flex items-center gap-4 border-t border-slate-100 py-5">

      {/* Company Icon */}
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-50 font-semibold text-violet-700">
        {companyInitial}
      </div>

      {/* Application Details */}
      <div className="min-w-0 flex-1">
        <h3 className="text-sm font-semibold text-slate-800">
          {application.role}
        </h3>

        <p className="mt-1 text-xs text-slate-500">
          {application.company} · {application.location}
        </p>
      </div>

      {/* Status */}
      <span
        className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-medium ${
          statusStyles[application.status] ||
          'bg-slate-100 text-slate-600'
        }`}
      >
        {application.status}
      </span>

      {/* Delete Button */}
      <button
        onClick={() => onDelete(application.id)}
        className="rounded-lg px-3 py-2 text-xs font-medium text-red-600 transition hover:bg-red-50"
      >
        Delete
      </button>
        <button
          onClick={() => onEdit(application)}
          className="rounded-lg px-3 py-2 text-xs font-medium text-violet-600 transition hover:bg-violet-50"
        >
          Edit
        </button>

    </div>
  )
}

export default ApplicationItem