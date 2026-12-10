
import DashboardLayout from '../Layouts/DashboardLayout.jsx'
import Header from '../components/Header'
import WelcomeBanner from '../components/WelcomeBanner'
import StatCard from '../components/StatCard'
import SectionHeader from '../components/SectionHeader'
import ApplicationItem from '../components/ApplicationItem'
import { useState,useEffect } from 'react'
import AddApplicationModal from '../components/AddApplicationModal'
import applicationsData from '../data/Application.js'


function Dashboard() {
      const [applications, setApplications] = useState(() => {
      const savedApplications = localStorage.getItem('launchpad-applications')

      return savedApplications
        ? JSON.parse(savedApplications)
        : applicationsData
    })
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedStatus, setSelectedStatus] = useState('All')
  const [applicationToEdit, setApplicationToEdit] = useState(null)

  function handleAddApplication(newApplication) {
    setApplications((previousApplications) => [
      newApplication,
      ...previousApplications,
    ])
  }
  function handleDeleteApplication(id) {
  setApplications((previousApplications) =>
    previousApplications.filter((app) => app.id !== id)
  )
}
function handleEditApplication(updatedApplication) {
  setApplications((previousApplications) =>
    previousApplications.map((app) =>
      app.id === updatedApplication.id ? updatedApplication : app
    )
  )

  setApplicationToEdit(null)
}

function handleEditClick(application) {
  setApplicationToEdit(application)
  setIsModalOpen(true)
}



  useEffect(() => {
    localStorage.setItem(
      'launchpad-applications',
       JSON.stringify(applications)
    )
  }, [applications])
  const filteredApplications = applications.filter((app) => {
  return (
    app.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
    app.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
    app.location.toLowerCase().includes(searchTerm.toLowerCase())
  )
})
const finalApplications = filteredApplications.filter((app) => {
  return selectedStatus === 'All' || app.status === selectedStatus
})

  return (
    <DashboardLayout>
      <div className="p-8">

        <Header />

        <WelcomeBanner
          onAddClick={() => setIsModalOpen(true)}
        />

        <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">

          <StatCard
            title="Total Applications"
            value={applications.length}
            description="Applications submitted"
          />

          <StatCard
            title="Interviews"
            value={applications.filter((app) => app.status === 'Interview').length}
            description="Interviews scheduled"
          />

          <StatCard
            title="Assessments"
            value={applications.filter((app) => app.status === 'Assessment').length}
            description="Awaiting completion"
          />

          <StatCard
            title="Offers"
            value={applications.filter((app) => app.status === 'Offer').length}
            description="Offers received"
          />

        </section>

        <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-6">

          <SectionHeader
            title="Recent applications"
            description="Keep track of your latest opportunities."
            actionLabel="View all"
          />
            <div className="my-5 flex flex-col gap-3 sm:flex-row">

              {/* Search input */}
              <input
                type="text"
                placeholder="Search by company, role or location..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="flex-1 rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
              />

              {/* Status filter */}
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-purple-500"
              >
                <option value="All">All Applications</option>
                <option value="Applied">Applied</option>
                <option value="Assessment">Assessment</option>
                <option value="Interview">Interview</option>
                <option value="Offer">Offer</option>
                <option value="Rejected">Rejected</option>
              </select>

            </div>

            <div>
                {finalApplications.length > 0 ? (
                  finalApplications.map((application) => (
                    <ApplicationItem
                      key={application.id}
                      application={application}
                      onDelete={handleDeleteApplication}
                      onEdit={handleEditClick}
                    />
                  ))
                ) : (
                  <div className="py-12 text-center">
                    <h3 className="text-lg font-semibold text-slate-700">
                      No applications found
                    </h3>

                    <p className="mt-2 text-sm text-slate-500">
                      Try changing your search or status filter.
                    </p>
                  </div>
                )}
            </div>
          

        </section>

          {isModalOpen && (
            <AddApplicationModal
              onClose={() => {
                setIsModalOpen(false)
                setApplicationToEdit(null)
              }}
              onAdd={applicationToEdit ? handleEditApplication : handleAddApplication}
              applicationToEdit={applicationToEdit}
            />
          )}

      </div>
    </DashboardLayout>
  )
}

export default Dashboard;
