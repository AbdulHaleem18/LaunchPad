
import { useState, useEffect } from 'react'
import DashboardLayout from '../Layouts/DashboardLayout'
import Header from '../components/Header'
import ApplicationItem from '../components/ApplicationItem'
import AddApplicationModal from '../components/AddApplicationModal'

function Applications() {
  const [applications, setApplications] = useState(() => {
    const savedApplications = localStorage.getItem('launchpad-applications')
    return savedApplications ? JSON.parse(savedApplications) : []
  })

  const [searchTerm, setSearchTerm] = useState('')
  const [selectedStatus, setSelectedStatus] = useState('All')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [applicationToEdit, setApplicationToEdit] = useState(null)

  useEffect(() => {
    localStorage.setItem(
      'launchpad-applications',
      JSON.stringify(applications)
    )
  }, [applications])

  function handleAdd(application) {
    setApplications((prev) => [application, ...prev])
  }

  function handleDelete(id) {
    setApplications((prev) =>
      prev.filter((application) => application.id !== id)
    )
  }

  function handleEdit(updatedApplication) {
    setApplications((prev) =>
      prev.map((application) =>
        application.id === updatedApplication.id
          ? updatedApplication
          : application
      )
    )
  }

  function openEditModal(application) {
    setApplicationToEdit(application)
    setIsModalOpen(true)
  }

  const filteredApplications = applications.filter((application) => {
    const matchesSearch =
      application.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
      application.role.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesStatus =
      selectedStatus === 'All' || application.status === selectedStatus

    return matchesSearch && matchesStatus
  })

  return (
    <DashboardLayout>
    <div className='p-3'>  

      <div className="mb-8">
        <p className="mb-2 flex items-center gap-2 text-xs font-bold text-slate-400">
          <span>Workspace</span>
          <span>/</span>
          <span className="text-violet-600">Applications</span>
        </p>

        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">
              My Applications
            </h1>
            <p className="mt-2 text-sm text-slate-500">
              Track and manage all your job and internship applications.
            </p>
          </div>

          <button
            onClick={() => {
              setApplicationToEdit(null)
              setIsModalOpen(true)
            }}
            className="rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white hover:bg-violet-700"
          >
            + Add Application
          </button>
        </div>
      </div>

      <div className="mb-6 flex flex-col gap-3 sm:flex-row">
        <input
          type="text"
          placeholder="Search company or role..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="flex-1 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-violet-500"
        />

        <select
          value={selectedStatus}
          onChange={(e) => setSelectedStatus(e.target.value)}
          className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-violet-500"
        >
          <option value="All">All status</option>
          <option value="Applied">Applied</option>
          <option value="Assessment">Assessment</option>
          <option value="Interview">Interview</option>
          <option value="Offer">Offer</option>
          <option value="Rejected">Rejected</option>
        </select>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white px-4 shadow-sm">
        {filteredApplications.length > 0 ? (
          filteredApplications.map((application) => (
            <ApplicationItem
              key={application.id}
              application={application}
              onDelete={handleDelete}
              onEdit={openEditModal}
            />
          ))
        ) : (
          <div className="py-16 text-center">
            <h3 className="text-lg font-semibold text-slate-700">
              No applications found
            </h3>
            <p className="mt-2 text-sm text-slate-500">
              Try another search or add a new application.
            </p>
          </div>
        )}
      </div>

      {isModalOpen && (
        <AddApplicationModal
          onClose={() => {
            setIsModalOpen(false)
            setApplicationToEdit(null)
          }}
          onAdd={applicationToEdit ? handleEdit : handleAdd}
          applicationToEdit={applicationToEdit}
        />
      )}
    </div>
    </DashboardLayout>
  )
}

export default Applications
