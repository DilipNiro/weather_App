import { NavLink } from 'react-router-dom'

function Header() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <h1 className="app-title">WeatherNow</h1>
        <nav className="main-nav" aria-label="Navigation principale">
          <NavLink
            to="/"
            className={({ isActive }) => `nav-btn ${isActive ? 'active' : ''}`}
            aria-pressed={({ isActive }) => isActive}
            end
          >
            Accueil
          </NavLink>
          <NavLink
            to="/historique"
            className={({ isActive }) => `nav-btn ${isActive ? 'active' : ''}`}
            aria-pressed={({ isActive }) => isActive}
          >
            Historique
          </NavLink>
        </nav>
      </div>
    </header>
  )
}

export default Header
