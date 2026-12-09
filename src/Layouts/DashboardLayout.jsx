
import Sidebar from '../components/Sidebar'

function DashboardLayout({ children }) {
  return (
    <div className="flex min-h-screen bg-slate-50">

      <Sidebar />

      <main className="flex-1 min-w-0">
        {children}
      </main>

    </div>
  )
}

export default DashboardLayout
