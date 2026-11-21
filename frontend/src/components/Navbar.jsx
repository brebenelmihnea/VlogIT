import { NavLink, Link } from "react-router-dom";

export default function Navbar({ isAuthenticated, onLogout }) {
  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="logo">
          Vlog IT
        </Link>

        <nav className="nav-links">
          <NavLink to="/vlogs" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
            Vlogs
          </NavLink>

          {isAuthenticated ? (
            <>
              <NavLink to="/profile" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
                Profile
              </NavLink>
              <button onClick={onLogout} className="btn btn-outline">
                Logout
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
                Login
              </NavLink>
              <NavLink to="/register" className={({ isActive }) => (isActive ? "btn btn-primary active" : "btn btn-primary")}>
                Register
              </NavLink>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}