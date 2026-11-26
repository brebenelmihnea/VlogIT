import { useEffect, useState } from 'react';
import { AppProvider } from './context/AppContext';
import { useApp } from './context/useApp';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { ForgotPasswordPage } from './pages/ForgotPasswordPage';
import { VlogsPage } from './pages/VlogsPage';
import { ProfilePage } from './pages/ProfilePage';
import { VlogDetailModal } from './components/VlogDetailModal';
import { AddVlogModal } from './components/AddVlogModal';
import { ManageVlogModal } from './components/ManageVlogModal';
import './App.css';

function getRouteFromPath() {
  const path = window.location.pathname;
  if (!path || path === '/') return '/';
  return path.replace(/\/+$/, '') || '/';
}

function AppShell() {
  const { toast, incrementViews } = useApp();
  const [route, setRoute] = useState(getRouteFromPath);
  const [activeVlogId, setActiveVlogId] = useState(null);
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [manageVlog, setManageVlog] = useState(null);

  useEffect(() => {
    const onPopState = () => setRoute(getRouteFromPath());
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = (path) => {
    const target = path.startsWith('/') ? path : `/${path}`;
    if (window.location.pathname !== target) {
      window.history.pushState({}, '', target);
    }
    setRoute(target);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenVlog = (vlog) => {
    incrementViews(vlog.id);
    setActiveVlogId(vlog.id);
  };

  return (
    <>
      <Navbar route={route} navigate={navigate} />

      <main className="main-content">
        {route === '/' && (
          <HomePage navigate={navigate} onOpenVlog={handleOpenVlog} />
        )}
        {route === '/login' && <LoginPage navigate={navigate} />}
        {route === '/register' && <RegisterPage navigate={navigate} />}
        {route === '/forgot-password' && <ForgotPasswordPage navigate={navigate} />}
        {route === '/vlogs' && (
          <VlogsPage
            onOpenVlog={handleOpenVlog}
            onManageVlog={(v) => setManageVlog(v)}
          />
        )}
        {route === '/profile' && (
          <ProfilePage
            navigate={navigate}
            onOpenVlog={handleOpenVlog}
            onOpenAddModal={() => setAddModalOpen(true)}
            onManageVlog={(v) => setManageVlog(v)}
          />
        )}
        {!['/', '/login', '/register', '/forgot-password', '/vlogs', '/profile'].includes(route) && (
          <HomePage navigate={navigate} onOpenVlog={handleOpenVlog} />
        )}
      </main>

      <Footer />

      {activeVlogId && (
        <VlogDetailModal
          vlogId={activeVlogId}
          onClose={() => setActiveVlogId(null)}
        />
      )}

      {addModalOpen && (
        <AddVlogModal onClose={() => setAddModalOpen(false)} />
      )}

      {manageVlog && (
        <ManageVlogModal
          vlog={manageVlog}
          onClose={() => setManageVlog(null)}
          onPreview={(v) => handleOpenVlog(v)}
        />
      )}

      {toast && (
        <div className={`toast toast--${toast.type}`} role="status">
          {toast.message}
        </div>
      )}
    </>
  );
}

function App() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  );
}

export default App;
