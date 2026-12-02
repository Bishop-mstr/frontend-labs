import { NavLink, Outlet } from 'react-router'

function NavItem({ to, end = false, children }) {
  return (
    <NavLink
      to={to}
      end={end}
      className={({ isActive }) =>
        `btn btn-sm ${
          isActive
            ? 'bg-slate-800 text-white border-slate-700'
            : 'btn-ghost text-slate-300 hover:text-white hover:bg-slate-800/60'
        }`
      }
    >
      {children}
    </NavLink>
  )
}

function AppLayout() {
  return (
    <div className="min-h-dvh bg-slate-50 text-slate-900">
      <header className="border-b border-slate-800 bg-slate-950">
        <div className="navbar mx-auto max-w-5xl px-4">
          <div className="flex-1">
            <NavLink to="/" className="text-lg font-bold text-white tracking-wide">
              Світлофор
            </NavLink>
          </div>
          <nav className="flex gap-2" aria-label="Основна навігація">
            <NavItem to="/" end>
              Головна
            </NavItem>
            <NavItem to="/traffic-light">
              Світлофор
            </NavItem>
            <NavItem to="/stats">
              Статистика
            </NavItem>
          </nav>
        </div>
      </header>
      <main className="mx-auto w-full max-w-5xl p-4 sm:p-6">
        <Outlet />
      </main>
    </div>
  )
}

export default AppLayout  