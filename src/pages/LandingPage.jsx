import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import Services from '../components/Services';
import Roadmap from '../components/Roadmap';
import Logo from '../components/Logo';
import { ArrowRight, Compass, Eye, Mail, Phone, MapPin, Calendar, CheckCircle } from 'lucide-react';

export default function LandingPage({ setView }) {
  const { companyData, user } = useContext(AppContext);

  const handleCtaClick = () => {
    if (user) {
      setView('dashboard');
    } else {
      setView('auth-register');
    }
  };

  return (
    <div className="landing-page">
      {/* Background blobs for visual interest */}
      <div className="bg-blob blob-1"></div>
      <div className="bg-blob blob-2"></div>
      
      {/* HERO SECTION */}
      <header className="hero-section section">
        <div className="container hero-container">
          <div className="hero-content">
            <div className="hero-brand-line">
              <Logo size={48} className="hero-logo-img" />
              <div className="brand-slogan-wrapper">
                <span className="brand-slogan-text">LA DIRECCIÓN TECNOLÓGICA QUE LIBERA TU VISIÓN.</span>
              </div>
            </div>
            <h1 className="hero-eon-title">Eon</h1>
            <p className="hero-subtitle">
              CTO Fraccionario y consultoría de tecnología estratégica. Acompañamos a startups y scaleups a escalar software, optimizar costes de nube y estructurar equipos ágiles de alto desempeño.
            </p>
            <div className="hero-actions">
              <button onClick={handleCtaClick} className="btn btn-primary">
                Propuesta de Proyecto
                <ArrowRight size={18} />
              </button>
              <a href="#roadmap" className="btn btn-secondary">
                Ver Roadmap
              </a>
            </div>
          </div>
          
          <div className="hero-graphic float-animation">
            <div className="glass-panel graphic-card">
              <div className="graphic-header">
                <span className="dot red"></span>
                <span className="dot yellow"></span>
                <span className="dot green"></span>
                <span className="graphic-title">Eon_Scaleup.json</span>
              </div>
              <div className="graphic-body">
                <pre><code>{`{
  "project": "Eon_Scaleup",
  "cto": "Fractional_Active",
  "velocity": "1.4x_Increase",
  "costSavings": "24.5%",
  "cloudStatus": "Highly_Scalable",
  "metrics": {
    "uptime": "99.99%",
    "teamHealth": "Excellent"
  }
}`}</code></pre>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* QUIÉNES SOMOS, MISIÓN Y VISIÓN SECTION */}
      <section id="about" className="about-section section">
        <div className="container">
          <div className="section-title-wrapper">
            <span className="badge badge-purple">Trayectoria</span>
            <h2>Quiénes Somos</h2>
            <div className="divider-line"></div>
          </div>

          <div className="about-intro-box glass-panel">
            <p className="about-text-lead">{companyData.quienesSomos}</p>
          </div>

          <div className="grid-2 mission-vision-grid">
            <div className="glass-panel mv-card">
              <div className="mv-icon-wrapper mission-icon">
                <Compass size={28} />
              </div>
              <h3>Nuestra Misión</h3>
              <p className="mv-text">{companyData.mision}</p>
            </div>

            <div className="glass-panel mv-card">
              <div className="mv-icon-wrapper vision-icon">
                <Eye size={28} />
              </div>
              <h3>Nuestra Visión</h3>
              <p className="mv-text">{companyData.vision}</p>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section id="services" className="services-section section">
        <div className="container">
          <div className="section-title-wrapper">
            <span className="badge badge-cyan">Soluciones</span>
            <h2>Servicios y Productos</h2>
            <div className="divider-line"></div>
            <p className="section-subtitle">Ofrecemos soluciones integrales y acompañamiento técnico a largo plazo adaptado a las necesidades de tu negocio.</p>
          </div>
          <Services />
        </div>
      </section>

      {/* ROADMAP SECTION */}
      <section id="roadmap" className="roadmap-section section">
        <div className="container">
          <div className="section-title-wrapper">
            <span className="badge badge-emerald">Estrategia</span>
            <h2>Roadmap Metodológico</h2>
            <div className="divider-line"></div>
            <p className="section-subtitle">
              Dividimos nuestro servicio en cuatro fases dinámicas diseñadas para diagnosticar, planificar, ejecutar y consolidar la excelencia técnica.
            </p>
          </div>
          <Roadmap interactive={false} />
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="contact-section section">
        <div className="container contact-container">
          <div className="glass-panel contact-panel">
            <div className="contact-info">
              <h2>¿Listo para llevar tu tecnología al siguiente nivel?</h2>
              <p>Agenda una llamada de diagnóstico técnico de 30 minutos sin cargo. Evaluaremos tu stack actual y te propondremos un plan de acción inicial.</p>
              
              <div className="contact-details">
                <div className="contact-detail-item">
                  <Mail className="contact-icon" />
                  <div>
                    <h4>Escríbenos</h4>
                    <p>{companyData.contactoEmail}</p>
                  </div>
                </div>
                <div className="contact-detail-item">
                  <Phone className="contact-icon" />
                  <div>
                    <h4>Llámanos</h4>
                    <p>{companyData.contactoTelefono}</p>
                  </div>
                </div>
                <div className="contact-detail-item">
                  <MapPin className="contact-icon" />
                  <div>
                    <h4>Dirección</h4>
                    <p>{companyData.contactoDireccion}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="contact-action-card">
              <h3>Demo Interactiva del Dashboard</h3>
              <p>Puedes simular la experiencia completa de un cliente bajo nuestra asesoría de CTO Fraccionario. Accede a tu roadmap técnico en vivo, documentos y más.</p>
              <button onClick={handleCtaClick} className="btn btn-primary w-full mt-4">
                {user ? 'Ir al Dashboard' : 'Crear Cuenta Demo Gratis'}
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="container footer-content">
          <p>&copy; {new Date().getFullYear()} Eon Consulting. Todos los derechos reservados. Diseñado para un demo premium en React.</p>
          <div className="footer-links">
            <a href="#about" className="footer-link">Quiénes Somos</a>
            <a href="#services" className="footer-link">Servicios</a>
            <a href="#roadmap" className="footer-link">Roadmap</a>
          </div>
        </div>
      </footer>

      <style>{`
        .landing-page {
          position: relative;
          padding-top: 80px; /* offset navbar */
        }
        /* Blobs in background */
        .bg-blob {
          position: absolute;
          width: 500px;
          height: 500px;
          border-radius: 50%;
          filter: blur(140px);
          z-index: 0;
          opacity: 0.1;
          pointer-events: none;
        }
        .blob-1 {
          background: var(--accent-blue-light);
          top: 10%;
          left: -150px;
        }
        .blob-2 {
          background: var(--accent-violet);
          top: 40%;
          right: -150px;
        }
        /* Section Titles */
        .section-title-wrapper {
          text-align: center;
          margin-bottom: 4rem;
          position: relative;
          z-index: 2;
        }
        .section-title-wrapper h2 {
          margin-top: 0.5rem;
          margin-bottom: 1rem;
        }
        .divider-line {
          width: 60px;
          height: 3px;
          background: linear-gradient(90deg, var(--accent-blue-light), var(--accent-violet));
          margin: 0 auto 1.5rem auto;
          border-radius: 99px;
        }
        .section-subtitle {
          max-width: 600px;
          margin: 0 auto;
          font-size: 1.1rem;
        }
        /* HERO SECTION */
        .hero-container {
          display: grid;
          grid-template-columns: 1.2fr 0.8fr;
          align-items: center;
          gap: 4rem;
          position: relative;
          z-index: 2;
        }
        @media (max-width: 1024px) {
          .hero-container {
            grid-template-columns: 1fr;
            text-align: center;
            gap: 3rem;
          }
        }
        .hero-content {
          text-align: left;
        }
        @media (max-width: 1024px) {
          .hero-content {
            text-align: center;
            display: flex;
            flex-direction: column;
            align-items: center;
          }
        }
        .hero-brand-line {
          display: flex;
          align-items: center;
          gap: 1.25rem;
          margin-bottom: 1.75rem;
        }
        @media (max-width: 1024px) {
          .hero-brand-line {
            justify-content: center;
          }
        }
        .hero-logo-img {
          filter: drop-shadow(0 0 15px rgba(87, 110, 242, 0.5));
          flex-shrink: 0;
        }
        .brand-slogan-wrapper {
          border-left: 2px solid rgba(87, 110, 242, 0.3);
          padding-left: 1.25rem;
          text-align: left;
        }
        .brand-slogan-text {
          font-family: var(--font-heading);
          font-size: 0.85rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          color: var(--text-muted);
          line-height: 1.4;
          display: block;
        }
        .hero-eon-title {
          font-size: clamp(3.5rem, 8vw, 6.5rem) !important;
          font-weight: 800;
          margin-bottom: 1.75rem;
          background: linear-gradient(135deg, #ffffff 30%, #576EF2 70%, #6c5ce7 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .hero-subtitle {
          font-size: 1.2rem;
          line-height: 1.7;
          margin-bottom: 2.5rem;
          color: var(--text-muted);
        }
        .hero-actions {
          display: flex;
          gap: 1rem;
        }
        @media (max-width: 480px) {
          .hero-actions {
            flex-direction: column;
            width: 100%;
          }
        }
        .hero-graphic {
          display: flex;
          justify-content: center;
        }
        .graphic-card {
          width: 100%;
          max-width: 420px;
          padding: 1.25rem;
          background: rgba(11, 15, 25, 0.85);
          text-align: left;
          font-family: var(--mono);
          border: 1px solid rgba(255, 255, 255, 0.08);
          box-shadow: var(--shadow-lg), 0 0 30px rgba(6, 182, 212, 0.05);
        }
        .graphic-header {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          border-bottom: 1px solid var(--border-color);
          padding-bottom: 0.75rem;
          margin-bottom: 1rem;
        }
        .dot {
          width: 10px;
          height: 10px;
          border-radius: 50%;
        }
        .dot.red { background: #ef4444; }
        .dot.yellow { background: #f59e0b; }
        .dot.green { background: #10b981; }
        .graphic-title {
          font-size: 0.75rem;
          color: var(--text-dark);
          margin-left: 0.5rem;
        }
        .graphic-body pre {
          overflow-x: auto;
          margin: 0;
        }
        .graphic-body code {
          background: none;
          color: var(--accent-cyan);
          padding: 0;
          font-size: 0.85rem;
        }
        /* ABOUT SECTION */
        .about-intro-box {
          padding: 2.5rem;
          margin-bottom: 2.5rem;
          background: rgba(11, 15, 25, 0.4);
          position: relative;
          z-index: 2;
        }
        .about-text-lead {
          font-size: 1.15rem;
          line-height: 1.8;
          color: var(--text-main);
          margin-bottom: 0;
        }
        .mission-vision-grid {
          position: relative;
          z-index: 2;
        }
        .mv-card {
          padding: 2.5rem;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          text-align: left;
          height: 100%;
        }
        .mv-icon-wrapper {
          width: 50px;
          height: 50px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 1.25rem;
        }
        .mission-icon {
          background: rgba(139, 92, 246, 0.1);
          color: var(--accent-purple);
          border: 1px solid rgba(139, 92, 246, 0.2);
        }
        .vision-icon {
          background: rgba(6, 182, 212, 0.1);
          color: var(--accent-cyan);
          border: 1px solid rgba(6, 182, 212, 0.2);
        }
        .mv-card h3 {
          margin-bottom: 0.75rem;
          color: #ffffff;
        }
        .mv-text {
          font-size: 0.95rem;
          color: var(--text-muted);
          line-height: 1.6;
          margin-bottom: 0;
        }
        /* CONTACT SECTION */
        .contact-container {
          position: relative;
          z-index: 2;
        }
        .contact-panel {
          display: grid;
          grid-template-columns: 1.2fr 0.8fr;
          gap: 3rem;
          padding: 3.5rem;
          background: rgba(11, 15, 25, 0.8);
          border-radius: 1.5rem;
        }
        @media (max-width: 1024px) {
          .contact-panel {
            grid-template-columns: 1fr;
            padding: 2rem;
            gap: 2rem;
          }
        }
        .contact-info {
          text-align: left;
        }
        .contact-info h2 {
          font-size: 2rem;
          margin-bottom: 1rem;
        }
        .contact-details {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
          margin-top: 2.5rem;
        }
        .contact-detail-item {
          display: flex;
          align-items: center;
          gap: 1rem;
        }
        .contact-icon {
          color: var(--accent-cyan);
          width: 24px;
          height: 24px;
          flex-shrink: 0;
        }
        .contact-detail-item h4 {
          font-size: 0.95rem;
          font-weight: 600;
          color: #ffffff;
          margin-bottom: 0.15rem;
        }
        .contact-detail-item p {
          font-size: 0.9rem;
          color: var(--text-muted);
          margin-bottom: 0;
        }
        .contact-action-card {
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid var(--border-color);
          border-radius: 1rem;
          padding: 2rem;
          display: flex;
          flex-direction: column;
          justify-content: center;
          text-align: left;
        }
        .contact-action-card h3 {
          font-size: 1.25rem;
          color: #ffffff;
          margin-bottom: 0.75rem;
        }
        .contact-action-card p {
          font-size: 0.9rem;
          color: var(--text-muted);
          line-height: 1.5;
        }
        .mt-4 { margin-top: 1rem; }
        /* FOOTER */
        .footer {
          border-top: 1px solid var(--border-color);
          background: rgba(3, 7, 18, 0.9);
          padding: 2.5rem 0;
          position: relative;
          z-index: 2;
        }
        .footer-content {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 1.5rem;
        }
        @media (max-width: 768px) {
          .footer-content {
            flex-direction: column;
            text-align: center;
          }
        }
        .footer-content p {
          font-size: 0.85rem;
          color: var(--text-dark);
          margin-bottom: 0;
        }
        .footer-links {
          display: flex;
          gap: 1.5rem;
        }
        .footer-link {
          color: var(--text-dark);
          text-decoration: none;
          font-size: 0.85rem;
          transition: color var(--transition-fast);
        }
        .footer-link:hover {
          color: var(--text-muted);
        }
      `}</style>
    </div>
  );
}
