
function AddApplicationModal({ onClose, onAdd , applicationToEdit}) {
  function handleSubmit(event) {
  event.preventDefault()

  const formData = new FormData(event.target)

  const application = {
    id: applicationToEdit ? applicationToEdit.id : Date.now(),
    company: formData.get('company'),
    role: formData.get('role'),
    location: formData.get('location'),
    status: formData.get('status'),
    date: applicationToEdit
      ? applicationToEdit.date
      : new Date().toLocaleDateString(),
  }

  onAdd(application)
  onClose()
}

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">

      <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">

        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-bold text-slate-900">
            {applicationToEdit ? 'Edit application' : 'Add application'}
          </h2>

          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-700"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">

          <div>
            <label className="mb-1 block text-sm font-medium">
              Company name
            </label>

            <input
              name="company"
              required
              placeholder="e.g. Sunhive Solutions"
              defaultValue={applicationToEdit?.company || ''}
              className="w-full rounded-lg border border-slate-200 px-4 py-3 outline-none focus:border-violet-500"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium">
              Job role
            </label>

            <input
              name="role"
              required
              placeholder="e.g. React Developer Intern"
              defaultValue={applicationToEdit?.role || ''}
              className="w-full rounded-lg border border-slate-200 px-4 py-3 outline-none focus:border-violet-500"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium">
              Location
            </label>

            <input
              name="location"
              required
              placeholder="e.g. Bengaluru / Remote"
              defaultValue={applicationToEdit?.location || ''}
              className="w-full rounded-lg border border-slate-200 px-4 py-3 outline-none focus:border-violet-500"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium">
              Application status
            </label>

            <select
              name="status"
              defaultValue={applicationToEdit?.status || 'Applied'}
              className="w-full rounded-lg border border-slate-200 px-4 py-3 outline-none focus:border-violet-500"
            >
              <option value="Applied">Applied</option>
              <option value="Assessment">Assessment</option>
              <option value="Interview">Interview</option>
              <option value="Offer">Offer</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>

          <div className="flex justify-end gap-3 pt-4">

            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-slate-200 px-5 py-3 text-sm font-medium text-slate-600"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="rounded-lg bg-violet-600 px-5 py-3 text-sm font-semibold text-white hover:bg-violet-700"
            >
              {applicationToEdit ? 'Update application' : 'Save application'}
            </button>

          </div>

        </form>

      </div>
    </div>
  )
}

export default AddApplicationModal
