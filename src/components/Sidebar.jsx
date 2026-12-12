
import { NavLink } from 'react-router-dom'

function Sidebar() {
  const navigationItems = [
    { name: 'Dashboard', icon: '▦', path: '/' },
    { name: 'Opportunities', icon: '⌕', path: '/opportunities' },
    { name: 'Applications', icon: '▤', path: '/applications' },
    { name: 'Preparations', icon: '✓', path: '/preparations' },
    { name: 'My Skills', icon: '✧', path: '/skills' },
    { name: 'Profile', icon: '👤', path: '/profile' },
  ]

  return (
    <aside className="flex min-h-screen w-64 shrink-0 flex-col border-r border-slate-200 bg-white p-5">

      {/* Logo */}
      <div className="mb-10 px-2">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Launch<span className="text-violet-600">Pad</span>
        </h1>
        <p className="mt-1 text-xs text-slate-400">
          Your career workspace
        </p>
      </div>

      {/* Navigation */}
      <div>
        <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
          Workspace
        </p>

        <nav className="flex flex-col gap-1.5">
          {navigationItems.map((item) => (
            item.path ? (
              <NavLink
                key={item.name}
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                    isActive
                      ? 'bg-violet-50 text-violet-700'
                      : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span className="text-lg">{item.icon}</span>
                    {item.name}

                    {isActive && (
                      <span className="ml-auto h-2 w-2 rounded-full bg-violet-600" />
                    )}
                  </>
                )}
              </NavLink>
            ) : (
              <a
                key={item.name}
                href="#"
                className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-slate-500 transition hover:bg-slate-50 hover:text-slate-900"
              >
                <span className="text-lg">{item.icon}</span>
                {item.name}
              </a>
            )
          ))}
        </nav>
      </div>

      {/* Bottom Section */}
      <div className="mt-auto">
        <a
          href="#"
          className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-slate-500 transition hover:bg-slate-50 hover:text-slate-900"
        >
          <span className="text-lg">⚙</span>
          Settings
        </a>

        <div className="mt-5 flex items-center gap-3 border-t border-slate-200 pt-5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-violet-100 font-semibold text-violet-700">
            AH
          </div>

          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-slate-800">
              Abdul Haleem
            </p>
            <p className="text-xs text-slate-400">Student</p>
          </div>

          <span className="ml-auto text-slate-400">⋯</span>
        </div>
      </div>
    </aside>
  )
}

export default Sidebar
