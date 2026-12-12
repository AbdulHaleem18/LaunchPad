
import Sidebar from '../components/Sidebar'

function DashboardLayout({ children }) {
  return (
    <div className="flex min-h-screen bg-slate-50">

      {/* Sidebar */}
      <Sidebar />

      {/* Main content */}
      <main className="min-w-0 flex-1">
        <div className="mx-auto w-full max-w-[1600px] p-5 sm:p-7 lg:p-10">
          {children}
        </div>
      </main>

    </div>
  )
}

export default DashboardLayout
