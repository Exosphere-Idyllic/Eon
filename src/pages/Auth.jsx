import React, { useState, useContext, useEffect } from 'react';
import { AppContext } from '../context/AppContext';
import { Mail, Lock, User, Building, ArrowRight, ShieldCheck } from 'lucide-react';

export default function Auth({ initialMode = 'login', setView }) {
  const { login, register, user } = useContext(AppContext);
  
  const [isLogin, setIsLogin] = useState(initialMode === 'login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // If already logged in, redirect to dashboard
  useEffect(() => {
    if (user) {
      setView('dashboard');
    }
  }, [user, setView]);

  // Sync state if initialMode changes
  useEffect(() => {
    setIsLogin(initialMode === 'login');
    setError('');
  }, [initialMode]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    
    if (!email || !password || (!isLogin && (!name || !company))) {
      setError('Por favor complete todos los campos.');
      return;
    }

    setLoading(true);

    // Simulate server response delay
    setTimeout(() => {
      try {
        if (isLogin) {
          login(email, password);
        } else {
          register(name, company, email, password);
        }
        setView('dashboard');
      } catch (err) {
        setError('Ocurrió un error en la autenticación.');
      } finally {
        setLoading(false);
      }
    }, 1000);
  };

  return (
    <div className="auth-page">
      <div className="bg-blur-circle auth-blob"></div>
      
      <div className="auth-card glass-panel">
        <div className="auth-header">
          <ShieldCheck size={36} className="auth-logo-icon" />
          <h2>{isLogin ? 'Acceso de Cliente' : 'Registro de Cliente'}</h2>
          <p className="auth-sub">Demo del panel de consultoría IT de EonCTO</p>
        </div>

        {/* Tab Selector */}
        <div className="auth-tabs">
          <button 
            type="button" 
            className={`auth-tab ${isLogin ? 'active' : ''}`}
            onClick={() => { setIsLogin(true); setError(''); }}
          >
            Iniciar Sesión
          </button>
          <button 
            type="button" 
            className={`auth-tab ${!isLogin ? 'active' : ''}`}
            onClick={() => { setIsLogin(false); setError(''); }}
          >
            Crear Cuenta
          </button>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          {error && <div className="auth-error-alert">{error}</div>}

          {!isLogin && (
            <>
              <div className="form-group">
                <label className="form-label" htmlFor="reg-name">Nombre Completo</label>
                <div className="input-with-icon">
                  <User className="input-icon" size={18} />
                  <input 
                    type="text" 
                    id="reg-name"
                    className="form-control" 
                    placeholder="Ej. Juan Pérez" 
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="reg-company">Empresa / Startup</label>
                <div className="input-with-icon">
                  <Building className="input-icon" size={18} />
                  <input 
                    type="text" 
                    id="reg-company"
                    className="form-control" 
                    placeholder="Ej. Acme SaaS" 
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    required
                  />
                </div>
              </div>
            </>
          )}

          <div className="form-group">
            <label className="form-label" htmlFor="auth-email">Correo Electrónico</label>
            <div className="input-with-icon">
              <Mail className="input-icon" size={18} />
              <input 
                type="email" 
                id="auth-email"
                className="form-control" 
                placeholder="ejemplo@empresa.com" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="auth-password">Contraseña</label>
            <div className="input-with-icon">
              <Lock className="input-icon" size={18} />
              <input 
                type="password" 
                id="auth-password"
                className="form-control" 
                placeholder="••••••••" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>

          <button 
            type="submit" 
            className="btn btn-primary w-full auth-submit-btn" 
            disabled={loading}
          >
            {loading ? (
              <span className="spinner"></span>
            ) : (
              <>
                {isLogin ? 'Entrar al Dashboard' : 'Comenzar Demo'}
                <ArrowRight size={18} />
              </>
            )}
          </button>
        </form>

        <div className="auth-footer-help">
          <p>
            {isLogin 
              ? '¿No tienes una cuenta de prueba? Haz clic en Crear Cuenta' 
              : '¿Ya registraste tu empresa de prueba? Inicia Sesión'}
          </p>
          <div className="demo-credentials-helper">
            <strong>Tip:</strong> Puedes usar cualquier correo y contraseña para probar el demo.
          </div>
        </div>
      </div>

      <style>{`
        .auth-page {
          display: flex;
          align-items: center;
          justify-content: center;
          min-height: calc(100vh - 80px);
          padding: 4rem 1.5rem;
          position: relative;
        }
        .auth-blob {
          position: absolute;
          width: 400px;
          height: 400px;
          border-radius: 50%;
          background: rgba(139, 92, 246, 0.15);
          filter: blur(100px);
          top: 20%;
          left: 50%;
          transform: translate(-50%, -50%);
          z-index: 0;
          pointer-events: none;
        }
        .auth-card {
          width: 100%;
          max-width: 450px;
          padding: 2.5rem;
          background: rgba(11, 15, 25, 0.85);
          position: relative;
          z-index: 2;
        }
        .auth-header {
          text-align: center;
          margin-bottom: 2rem;
        }
        .auth-logo-icon {
          color: var(--accent-cyan);
          margin-bottom: 0.75rem;
          filter: drop-shadow(0 0 10px rgba(6, 182, 212, 0.4));
        }
        .auth-header h2 {
          font-size: 1.75rem;
          margin-bottom: 0.5rem;
        }
        .auth-sub {
          font-size: 0.85rem;
          color: var(--text-dark);
        }
        .auth-tabs {
          display: grid;
          grid-template-columns: 1fr 1fr;
          border-bottom: 1px solid var(--border-color);
          margin-bottom: 1.75rem;
        }
        .auth-tab {
          padding: 0.75rem;
          background: none;
          border: none;
          color: var(--text-muted);
          font-family: var(--font-heading);
          font-weight: 600;
          font-size: 0.95rem;
          cursor: pointer;
          border-bottom: 2px solid transparent;
          transition: all var(--transition-fast);
        }
        .auth-tab:hover {
          color: #ffffff;
        }
        .auth-tab.active {
          color: var(--accent-cyan);
          border-bottom-color: var(--accent-cyan);
        }
        .input-with-icon {
          position: relative;
        }
        .input-icon {
          position: absolute;
          left: 12px;
          top: 50%;
          transform: translateY(-50%);
          color: var(--text-dark);
        }
        .input-with-icon .form-control {
          padding-left: 2.5rem;
        }
        .auth-error-alert {
          background: rgba(239, 68, 68, 0.1);
          border: 1px solid rgba(239, 68, 68, 0.2);
          color: #f87171;
          padding: 0.75rem 1rem;
          border-radius: 0.5rem;
          font-size: 0.85rem;
          margin-bottom: 1.25rem;
          text-align: left;
        }
        .auth-submit-btn {
          height: 48px;
          margin-top: 1rem;
        }
        .auth-footer-help {
          margin-top: 1.75rem;
          text-align: center;
          font-size: 0.8rem;
          color: var(--text-dark);
        }
        .demo-credentials-helper {
          margin-top: 0.75rem;
          padding: 0.5rem;
          background: rgba(255, 255, 255, 0.02);
          border: 1px dashed var(--border-color);
          border-radius: 4px;
          color: var(--text-muted);
        }
        /* Spinner */
        .spinner {
          display: inline-block;
          width: 20px;
          height: 20px;
          border: 2px solid rgba(255, 255, 255, 0.2);
          border-radius: 50%;
          border-top-color: #ffffff;
          animation: spin 0.8s linear infinite;
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
