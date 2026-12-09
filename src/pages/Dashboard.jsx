
import DashboardLayout from '../Layouts/DashboardLayout.jsx'
import Header from '../components/Header'
import WelcomeBanner from '../components/WelcomeBanner'
import StatCard from '../components/StatCard'
import SectionHeader from '../components/SectionHeader'
import ApplicationItem from '../components/ApplicationItem'
import { useState } from 'react'
import AddApplicationModal from '../components/AddApplicationModal'
import applicationsData from '../data/Application.js'


function Dashboard() {
  const [applications, setApplications] = useState(applicationsData)
  const [isModalOpen, setIsModalOpen] = useState(false)

  function handleAddApplication(newApplication) {
    setApplications((previousApplications) => [
      newApplication,
      ...previousApplications,
    ])
  }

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

          <div>
            {applications.map((application) => (
              <ApplicationItem
                key={application.id}
                application={application}
              />
            ))}
          </div>

        </section>

        {isModalOpen && (
          <AddApplicationModal
            onClose={() => setIsModalOpen(false)}
            onAdd={handleAddApplication}
          />
        )}

      </div>
    </DashboardLayout>
  )
}

export default Dashboard;
