import { useState } from 'react';
import { useApp } from '../context/useApp';
import { ITLogoMark, MenuIcon, CloseIcon } from './Icons';

export function Navbar({ route, navigate }) {
  const { currentUser, logout } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (path) => {
    setMobileOpen(false);
    navigate(path);
  };

  const handleLogout = () => {
    setMobileOpen(false);
    logout();
    navigate('/');
  };

  return (
    <header className="navbar">
      <div className="navbar__inner">
        <button
          type="button"
          className="navbar__brand"
          onClick={() => handleNav('/')}
          aria-label="Vlog IT Acasă"
        >
          <span className="navbar__brand-text">Vlog</span>
          <ITLogoMark size={42} color="#FFFFFF" outlineColor="#FFFFFF" />
        </button>

        <nav className="navbar__links" aria-label="Navigație principală">
          <button
            type="button"
            className={`navbar__link ${route === '/vlogs' ? 'navbar__link--active' : ''}`}
            onClick={() => handleNav('/vlogs')}
          >
            Search
          </button>

          {currentUser ? (
            <>
              <button
                type="button"
                className={`navbar__link ${route === '/profile' ? 'navbar__link--active' : ''}`}
                onClick={() => handleNav('/profile')}
              >
                Profil
              </button>
              <button
                type="button"
                className="navbar__link"
                onClick={handleLogout}
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                className={`navbar__link ${
                  route === '/login' || route === '/forgot-password'
                    ? 'navbar__link--active'
                    : ''
                }`}
                onClick={() => handleNav('/login')}
              >
                Login
              </button>
              <button
                type="button"
                className={`navbar__link ${route === '/register' ? 'navbar__link--active' : ''}`}
                onClick={() => handleNav('/register')}
              >
                Register
              </button>
            </>
          )}
        </nav>

        <button
          type="button"
          className="navbar__hamburger"
          onClick={() => setMobileOpen((o) => !o)}
          aria-label={mobileOpen ? 'Închide meniul' : 'Deschide meniul'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <CloseIcon size={26} /> : <MenuIcon size={28} />}
        </button>
      </div>

      {mobileOpen && (
        <div className="navbar__mobile-menu" role="menu">
          {currentUser ? (
            <>
              <button
                type="button"
                className={`navbar__mobile-link ${route === '/profile' ? 'is-active' : ''}`}
                onClick={() => handleNav('/profile')}
              >
                Profil
              </button>
              <button
                type="button"
                className={`navbar__mobile-link ${route === '/vlogs' ? 'is-active' : ''}`}
                onClick={() => handleNav('/vlogs')}
              >
                Search
              </button>
              <button
                type="button"
                className="navbar__mobile-link"
                onClick={handleLogout}
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                className={`navbar__mobile-link ${route === '/login' ? 'is-active' : ''}`}
                onClick={() => handleNav('/login')}
              >
                Login
              </button>
              <button
                type="button"
                className={`navbar__mobile-link ${route === '/register' ? 'is-active' : ''}`}
                onClick={() => handleNav('/register')}
              >
                Register
              </button>
              <button
                type="button"
                className={`navbar__mobile-link ${route === '/vlogs' ? 'is-active' : ''}`}
                onClick={() => handleNav('/vlogs')}
              >
                Search
              </button>
            </>
          )}
        </div>
      )}
    </header>
  );
}
