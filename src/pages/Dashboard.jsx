
import DashboardLayout from '../Layouts/DashboardLayout.jsx'
import SectionHeader from '../components/SectionHeader'
import ApplicationItem from '../components/ApplicationItem'
import applications from '../data/Application'

function Dashboard() {
  return (
    <DashboardLayout>

      <div className="p-8">

        <p className="text-sm text-slate-400 mb-2">
          Workspace / Dashboard
        </p>

        <h1 className="text-3xl font-bold text-slate-900">
          Dashboard
        </h1>

        <p className="text-slate-500 mt-2">
          Welcome back! Let's make progress towards your next opportunity.
        </p>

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

      </div>

    </DashboardLayout>
  )
}

export default Dashboard
