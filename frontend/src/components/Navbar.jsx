import { NavLink, Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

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
              <button onClick={handleLogout} className="btn btn-outline">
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