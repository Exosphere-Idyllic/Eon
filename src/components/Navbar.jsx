import { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { LayoutDashboard, LogOut, Menu, X, User } from 'lucide-react';
import Logo from './Logo';

export default function Navbar({ currentView, setView }) {
  const { user, logout } = useContext(AppContext);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (viewName) => {
    setView(viewName);
    setMobileMenuOpen(false);
    
    // If navigating to landing sections
    if (viewName === 'landing') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleLogout = () => {
    logout();
    setView('landing');
    setMobileMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="container nav-container">
        <div className="nav-logo" onClick={() => handleNavClick('landing')}>
          <Logo size={42} className="logo-icon" />
          <span className="logo-text">Eon</span>
        </div>

        {/* Desktop Menu */}
        <div className="nav-links">
          <a href="#about" onClick={() => handleNavClick('landing')} className="nav-link">Quiénes Somos</a>
          <a href="#services" onClick={() => handleNavClick('landing')} className="nav-link">Servicios</a>
          <a href="#roadmap" onClick={() => handleNavClick('landing')} className="nav-link">Roadmap</a>
          <button
            onClick={() => handleNavClick('pricing')}
            className={`nav-link login-link${currentView === 'pricing' ? ' nav-link-active' : ''}`}
          >
            Productos
          </button>
          
          {user ? (
            <>
              <button 
                onClick={() => handleNavClick('dashboard')} 
                className={`btn ${currentView === 'dashboard' ? 'btn-primary' : 'btn-secondary'}`}
              >
                <LayoutDashboard size={18} />
                Dashboard
              </button>
              <button onClick={handleLogout} className="btn btn-secondary icon-btn-only" title="Cerrar Sesión">
                <LogOut size={18} />
              </button>
            </>
          ) : (
            <>
              <button onClick={() => handleNavClick('auth-login')} className="nav-link login-link">Iniciar Sesión</button>
              <button onClick={() => handleNavClick('auth-register')} className="btn btn-primary">Registrarse</button>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button className="mobile-menu-btn" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="mobile-menu glass-panel">
          <a href="#about" onClick={() => handleNavClick('landing')} className="mobile-nav-link">Quiénes Somos</a>
          <a href="#services" onClick={() => handleNavClick('landing')} className="mobile-nav-link">Servicios</a>
          <a href="#roadmap" onClick={() => handleNavClick('landing')} className="mobile-nav-link">Roadmap</a>
          <button onClick={() => handleNavClick('pricing')} className="mobile-nav-link" style={{background:'none',border:'none',textAlign:'left',cursor:'pointer',padding:'0.5rem 0'}}>Productos</button>
          <hr className="menu-divider" />
          {user ? (
            <div className="mobile-auth-actions">
              <div className="user-profile-badge">
                <User size={16} />
                <span>{user.name}</span>
              </div>
              <button 
                onClick={() => handleNavClick('dashboard')} 
                className="btn btn-primary w-full"
              >
                <LayoutDashboard size={18} />
                Ir al Dashboard
              </button>
              <button onClick={handleLogout} className="btn btn-secondary w-full">
                <LogOut size={18} />
                Cerrar Sesión
              </button>
            </div>
          ) : (
            <div className="mobile-auth-actions">
              <button onClick={() => handleNavClick('auth-login')} className="btn btn-secondary w-full">Iniciar Sesión</button>
              <button onClick={() => handleNavClick('auth-register')} className="btn btn-primary w-full">Registrarse</button>
            </div>
          )}
        </div>
      )}

      {/* Embedded CSS rules for the Navbar to ensure modular layout */}
      <style>{`
        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          height: 80px;
          background: rgba(3, 7, 18, 0.75);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border-bottom: 1px solid var(--border-color);
          z-index: 1000;
          display: flex;
          align-items: center;
        }
        .nav-container {
          display: flex;
          justify-content: space-between;
          align-items: center;
          width: 100%;
        }
        .nav-logo {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          cursor: pointer;
        }
        .logo-icon {
          width: 38px;
          height: 38px;
          filter: drop-shadow(0 0 10px rgba(87, 110, 242, 0.4));
        }
        .logo-text {
          font-family: var(--font-heading);
          font-size: 1.65rem;
          font-weight: 800;
          letter-spacing: -0.02em;
          color: #ffffff;
        }
        .nav-links {
          display: flex;
          align-items: center;
          gap: 1.75rem;
        }
        .nav-link {
          color: var(--text-muted);
          text-decoration: none;
          font-family: var(--font-heading);
          font-weight: 500;
          font-size: 0.95rem;
          transition: color var(--transition-fast);
        }
        .nav-link:hover {
          color: #ffffff;
        }
        .nav-link-active {
          color: #ffffff !important;
          font-weight: 700;
        }
        .login-link {
          background: none;
          border: none;
          cursor: pointer;
        }
        .icon-btn-only {
          padding: 0.75rem;
          aspect-ratio: 1;
        }
        .mobile-menu-btn {
          display: none;
          background: none;
          border: none;
          color: var(--text-main);
          cursor: pointer;
        }
        .mobile-menu {
          position: absolute;
          top: 85px;
          left: 1rem;
          right: 1rem;
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 1rem;
          z-index: 999;
          animation: slideDown 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .mobile-nav-link {
          color: var(--text-main);
          text-decoration: none;
          font-family: var(--font-heading);
          font-weight: 600;
          font-size: 1.1rem;
          padding: 0.5rem 0;
        }
        .menu-divider {
          border: none;
          border-top: 1px solid var(--border-color);
        }
        .mobile-auth-actions {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }
        .user-profile-badge {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          color: var(--text-muted);
          font-size: 0.9rem;
          padding: 0.25rem 0;
        }
        .w-full {
          width: 100%;
        }
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @media (max-width: 768px) {
          .nav-links {
            display: none;
          }
          .mobile-menu-btn {
            display: block;
          }
        }
      `}</style>
    </nav>
  );
}
