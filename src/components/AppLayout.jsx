import { NavLink, Outlet } from 'react-router'
import './AppLayout.css'

function AppLayout() {
  return (
    <div>
      <nav className="navbar">
        <NavLink to="/" end className="nav-link">
          Головна
        </NavLink>
        <NavLink to="/traffic-light" className="nav-link">
          Світлофор
        </NavLink>
        <NavLink to="/stats" className="nav-link">
          Статистика
        </NavLink>
      </nav>
      <main className="app">
        <Outlet />
      </main>
    </div>
  )
}

export default AppLayout