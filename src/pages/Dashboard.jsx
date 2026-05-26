import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import Roadmap from '../components/Roadmap';
import { 
  LayoutDashboard, Milestone, FileText, Settings, LineChart, 
  CalendarRange, Download, Save, Plus, ExternalLink, ShieldCheck, 
  Info, Compass, Eye, MapPin, Mail, Phone, RefreshCw
} from 'lucide-react';
import { 
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, 
  BarChart, Bar, CartesianGrid, Legend 
} from 'recharts';

export default function Dashboard() {
  const { 
    user, companyData, updateCompanyData, documents, meetings, 
    scheduleMeeting, roadmapPhases 
  } = useContext(AppContext);

  const [activeTab, setActiveTab] = useState('roadmap');
  
  // Settings Form States
  const [quienesSomos, setQuienesSomos] = useState(companyData.quienesSomos);
  const [mision, setMision] = useState(companyData.mision);
  const [vision, setVision] = useState(companyData.vision);
  const [contactoEmail, setContactoEmail] = useState(companyData.contactoEmail);
  const [contactoTelefono, setContactoTelefono] = useState(companyData.contactoTelefono);
  const [contactoDireccion, setContactoDireccion] = useState(companyData.contactoDireccion);
  
  // Meeting Form States
  const [meetTitle, setMeetTitle] = useState('');
  const [meetDate, setMeetDate] = useState('');
  const [meetTime, setMeetTime] = useState('');

  // Status message states
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [meetSuccess, setMeetSuccess] = useState(false);
  const [downloadingDocId, setDownloadingDocId] = useState(null);

  // Mock Recharts data
  const cloudCostData = [
    { month: 'Ene', cost: 5200, optCost: 5200 },
    { month: 'Feb', cost: 4900, optCost: 4700 },
    { month: 'Mar', cost: 4800, optCost: 4100 },
    { month: 'Abr', cost: 5000, optCost: 3600 },
    { month: 'May', cost: 5100, optCost: 3200 },
    { month: 'Jun', cost: 5300, optCost: 3100 }
  ];

  const teamVelocityData = [
    { sprint: 'S1', puntos: 42 },
    { sprint: 'S2', puntos: 48 },
    { sprint: 'S3', puntos: 55 },
    { sprint: 'S4', puntos: 68 },
    { sprint: 'S5', puntos: 74 },
    { sprint: 'S6', puntos: 82 }
  ];

  const handleSaveSettings = (e) => {
    e.preventDefault();
    setSaveSuccess(false);
    
    updateCompanyData({
      quienesSomos,
      mision,
      vision,
      contactoEmail,
      contactoTelefono,
      contactoDireccion
    });

    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  const handleScheduleMeeting = (e) => {
    e.preventDefault();
    if (!meetTitle || !meetDate || !meetTime) return;
    
    scheduleMeeting(meetTitle, meetDate, meetTime);
    setMeetTitle('');
    setMeetDate('');
    setMeetTime('');
    setMeetSuccess(true);
    setTimeout(() => setMeetSuccess(false), 3000);
  };

  const handleDownloadDoc = (doc) => {
    setDownloadingDocId(doc.id);
    setTimeout(() => {
      setDownloadingDocId(null);
      alert(`Descarga simulada exitosa: ${doc.title}.${doc.type.toLowerCase()}`);
    }, 1200);
  };

  // Calculate global project completion
  const totalTasks = roadmapPhases.reduce((acc, phase) => acc + phase.tasks.length, 0);
  const completedTasks = roadmapPhases.reduce((acc, phase) => acc + phase.tasks.filter(t => t.done).length, 0);
  const overallPercentage = Math.round((completedTasks / totalTasks) * 100);

  return (
    <div className="dashboard-page container">
      {/* Dashboard Header */}
      <header className="dash-header glass-panel">
        <div className="dash-welcome">
          <div className="client-badge">Panel Cliente Activo</div>
          <h2>Proyecto: {user?.company || 'Mi Startup'}</h2>
          <p>Bienvenido, <strong>{user?.name || 'Cliente'}</strong>. Monitorea el progreso de tu asesoría.</p>
        </div>
        <div className="dash-metrics-summary">
          <div className="metric-box">
            <span className="metric-label">Progreso Roadmap</span>
            <span className="metric-value" style={{ color: 'var(--accent-blue-light)' }}>{overallPercentage}%</span>
          </div>
          <div className="metric-box">
            <span className="metric-label">Tareas Resueltas</span>
            <span className="metric-value">{completedTasks} / {totalTasks}</span>
          </div>
        </div>
      </header>

      {/* Main Grid */}
      <div className="dash-container">
        {/* Sidebar Nav */}
        <aside className="dash-sidebar glass-panel">
          <button 
            className={`dash-nav-btn ${activeTab === 'roadmap' ? 'active' : ''}`}
            onClick={() => setActiveTab('roadmap')}
          >
            <Milestone size={18} />
            <span>Roadmap Técnico</span>
          </button>
          
          <button 
            className={`dash-nav-btn ${activeTab === 'analytics' ? 'active' : ''}`}
            onClick={() => setActiveTab('analytics')}
          >
            <LineChart size={18} />
            <span>Métricas & Ahorro</span>
          </button>

          <button 
            className={`dash-nav-btn ${activeTab === 'documents' ? 'active' : ''}`}
            onClick={() => setActiveTab('documents')}
          >
            <FileText size={18} />
            <span>Entregables Hub</span>
          </button>

          <button 
            className={`dash-nav-btn ${activeTab === 'meetings' ? 'active' : ''}`}
            onClick={() => setActiveTab('meetings')}
          >
            <CalendarRange size={18} />
            <span>Reuniones & Sync</span>
          </button>

          <button 
            className={`dash-nav-btn ${activeTab === 'settings' ? 'active' : ''}`}
            onClick={() => setActiveTab('settings')}
          >
            <Settings size={18} />
            <span>Editar Quiénes Somos</span>
          </button>
        </aside>

        {/* Content Area */}
        <main className="dash-main glass-panel">
          {/* TAB 1: ROADMAP */}
          {activeTab === 'roadmap' && (
            <div className="tab-content fade-in">
              <div className="content-header-row">
                <div>
                  <h3>Estado del Roadmap Interactivo</h3>
                  <p>Marca las tareas completadas por el equipo técnico o el consultor para actualizar las métricas de avance del proyecto.</p>
                </div>
                <div className="badge badge-cyan">Demo Interactiva</div>
              </div>
              <Roadmap interactive={true} />
            </div>
          )}

          {/* TAB 2: ANALYTICS */}
          {activeTab === 'analytics' && (
            <div className="tab-content fade-in">
              <h3>Métricas Clave de Rendimiento</h3>
              <p>Impacto real acumulado desde el inicio de la asesoría del CTO Fraccionario.</p>
              
              <div className="grid-2 chart-grid">
                {/* Chart 1: Cloud costs reduction */}
                <div className="chart-card glass-panel">
                  <h4>Optimización de Costos Cloud ($ USD / mes)</h4>
                  <p className="chart-sub">Comparación entre coste proyectado vs coste optimizado real</p>
                  <div className="chart-container-wrapper">
                    <ResponsiveContainer width="100%" height={240}>
                      <AreaChart data={cloudCostData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                        <defs>
                          <linearGradient id="colorCost" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#ef4444" stopOpacity={0.2}/>
                            <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                          </linearGradient>
                          <linearGradient id="colorOptCost" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#10b981" stopOpacity={0.2}/>
                            <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <XAxis dataKey="month" stroke="var(--text-dark)" />
                        <YAxis stroke="var(--text-dark)" />
                        <Tooltip contentStyle={{ background: '#0b0f19', border: '1px solid rgba(255,255,255,0.1)' }} />
                        <Legend />
                        <Area name="Proyectado" type="monotone" dataKey="cost" stroke="#ef4444" fillOpacity={1} fill="url(#colorCost)" />
                        <Area name="Optimizado Real" type="monotone" dataKey="optCost" stroke="#10b981" fillOpacity={1} fill="url(#colorOptCost)" />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Chart 2: Team Velocity */}
                <div className="chart-card glass-panel">
                  <h4>Velocidad de Entrega (Sprint Velocity)</h4>
                  <p className="chart-sub">Story points completados por sprint tras instaurar Scrum ágil</p>
                  <div className="chart-container-wrapper">
                    <ResponsiveContainer width="100%" height={240}>
                      <BarChart data={teamVelocityData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                        <XAxis dataKey="sprint" stroke="var(--text-dark)" />
                        <YAxis stroke="var(--text-dark)" />
                        <Tooltip contentStyle={{ background: '#0b0f19', border: '1px solid rgba(255,255,255,0.1)' }} />
                        <Bar name="Story Points" dataKey="puntos" fill="var(--accent-blue-light)">
                          {teamVelocityData.map((entry, index) => (
                            <area key={`cell-${index}`} fill={index === 5 ? 'var(--accent-violet)' : 'var(--accent-blue-light)'} />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: DOCUMENTS */}
          {activeTab === 'documents' && (
            <div className="tab-content fade-in">
              <h3>Entregables Técnicos y Documentación</h3>
              <p>Historial de reportes, diagnósticos y diagramas arquitectónicos generados por la consultora.</p>
              
              <div className="doc-list">
                {documents.map((doc) => (
                  <div key={doc.id} className="doc-item glass-panel">
                    <div className="doc-info-cols">
                      <div className="doc-type-badge">{doc.type}</div>
                      <div>
                        <h4>{doc.title}</h4>
                        <p className="doc-meta">Fecha: {doc.date} | Tamaño: {doc.size}</p>
                      </div>
                    </div>
                    <button 
                      onClick={() => handleDownloadDoc(doc)} 
                      className="btn btn-secondary btn-sm"
                      disabled={downloadingDocId === doc.id}
                    >
                      {downloadingDocId === doc.id ? (
                        <RefreshCw size={16} className="spin-slow" />
                      ) : (
                        <Download size={16} />
                      )}
                      <span>{downloadingDocId === doc.id ? 'Descargando...' : 'Descargar'}</span>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: MEETINGS */}
          {activeTab === 'meetings' && (
            <div className="tab-content fade-in">
              <div className="grid-2 split-meetings">
                <div>
                  <h3>Próximas Sesiones de Sincronización</h3>
                  <p>Reuniones agendadas con tu CTO asignado para revisiones técnicas.</p>
                  
                  <div className="meetings-list">
                    {meetings.length === 0 ? (
                      <p className="no-data">No hay reuniones agendadas.</p>
                    ) : (
                      meetings.map((meet) => (
                        <div key={meet.id} className="meet-item glass-panel">
                          <div>
                            <h4>{meet.title}</h4>
                            <p className="meet-time-meta">{meet.date} a las {meet.time}</p>
                          </div>
                          <a href={meet.url} target="_blank" rel="noopener noreferrer" className="btn btn-accent btn-sm">
                            <ExternalLink size={14} />
                            Entrar a Meet
                          </a>
                        </div>
                      ))
                    )}
                  </div>
                </div>

                <div className="glass-panel schedule-form-card">
                  <h3>Agendar Nueva Sesión</h3>
                  <p className="form-sub">Elige un espacio para tu próximo backlog refinement o asesoría estratégica.</p>
                  {meetSuccess && <div className="success-banner">Reunión agendada con éxito.</div>}
                  <form onSubmit={handleScheduleMeeting} className="dash-form">
                    <div className="form-group">
                      <label className="form-label">Tema de Consulta</label>
                      <input 
                        type="text" 
                        className="form-control" 
                        placeholder="Ej. Revisión de presupuesto AWS"
                        value={meetTitle}
                        onChange={(e) => setMeetTitle(e.target.value)}
                        required
                      />
                    </div>
                    <div className="grid-2">
                      <div className="form-group">
                        <label className="form-label">Fecha</label>
                        <input 
                          type="date" 
                          className="form-control"
                          value={meetDate}
                          onChange={(e) => setMeetDate(e.target.value)}
                          required
                        />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Hora</label>
                        <input 
                          type="text" 
                          className="form-control" 
                          placeholder="Ej. 11:00 - 11:30"
                          value={meetTime}
                          onChange={(e) => setMeetTime(e.target.value)}
                          required
                        />
                      </div>
                    </div>
                    <button type="submit" className="btn btn-primary w-full">
                      <Plus size={16} />
                      Reservar Espacio
                    </button>
                  </form>
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: SETTINGS / ADMIN */}
          {activeTab === 'settings' && (
            <div className="tab-content fade-in">
              <div className="content-header-row">
                <div>
                  <h3>Administración: Contenidos de la Plataforma</h3>
                  <p>Modifica la información corporativa básica de la consultora. Al guardar, <strong>los cambios se verán reflejados inmediatamente en la Landing Page</strong> al cerrar sesión.</p>
                </div>
                <div className="badge badge-purple">Panel Administrador</div>
              </div>

              {saveSuccess && (
                <div className="success-banner">
                  <ShieldCheck size={20} />
                  ¡Cambios guardados con éxito! Los datos en la Landing Page se han actualizado.
                </div>
              )}

              <form onSubmit={handleSaveSettings} className="settings-form">
                <div className="form-group">
                  <label className="form-label flex-label">
                    <Info size={16} />
                    Quiénes Somos
                  </label>
                  <textarea 
                    className="form-control" 
                    value={quienesSomos}
                    onChange={(e) => setQuienesSomos(e.target.value)}
                    required
                  />
                </div>

                <div className="grid-2">
                  <div className="form-group">
                    <label className="form-label flex-label">
                      <Compass size={16} />
                      Nuestra Misión
                    </label>
                    <textarea 
                      className="form-control" 
                      value={mision}
                      onChange={(e) => setMision(e.target.value)}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label flex-label">
                      <Eye size={16} />
                      Nuestra Visión
                    </label>
                    <textarea 
                      className="form-control" 
                      value={vision}
                      onChange={(e) => setVision(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <hr className="form-divider" />
                <h4 className="form-section-title">Datos de Contacto Comercial</h4>

                <div className="grid-3">
                  <div className="form-group">
                    <label className="form-label flex-label">
                      <Mail size={16} />
                      Email Comercial
                    </label>
                    <input 
                      type="email" 
                      className="form-control" 
                      value={contactoEmail}
                      onChange={(e) => setContactoEmail(e.target.value)}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label flex-label">
                      <Phone size={16} />
                      Teléfono
                    </label>
                    <input 
                      type="text" 
                      className="form-control" 
                      value={contactoTelefono}
                      onChange={(e) => setContactoTelefono(e.target.value)}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label flex-label">
                      <MapPin size={16} />
                      Dirección Física
                    </label>
                    <input 
                      type="text" 
                      className="form-control" 
                      value={contactoDireccion}
                      onChange={(e) => setContactoDireccion(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="form-actions-row">
                  <button type="submit" className="btn btn-primary">
                    <Save size={18} />
                    Guardar Cambios Corporativos
                  </button>
                </div>
              </form>
            </div>
          )}
        </main>
      </div>

      <style>{`
        .dashboard-page {
          padding-top: 100px;
          padding-bottom: 4rem;
        }
        /* Header styling */
        .dash-header {
          padding: 2rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
          background: rgba(11, 15, 25, 0.85);
          margin-bottom: 2rem;
          gap: 2rem;
        }
        @media (max-width: 768px) {
          .dash-header {
            flex-direction: column;
            text-align: center;
            align-items: center;
          }
        }
        .dash-welcome h2 {
          font-size: 1.8rem;
          margin-top: 0.25rem;
          margin-bottom: 0.25rem;
        }
        .client-badge {
          display: inline-block;
          font-size: 0.7rem;
          font-weight: 700;
          text-transform: uppercase;
          color: var(--accent-blue-light);
          background: rgba(87, 110, 242, 0.1);
          padding: 0.15rem 0.5rem;
          border-radius: 4px;
          border: 1px solid rgba(87, 110, 242, 0.2);
        }
        .dash-welcome p {
          margin-bottom: 0;
          font-size: 0.95rem;
        }
        .dash-metrics-summary {
          display: flex;
          gap: 1.5rem;
        }
        .metric-box {
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid var(--border-color);
          border-radius: 0.75rem;
          padding: 0.75rem 1.25rem;
          min-width: 140px;
          text-align: center;
        }
        .metric-label {
          font-size: 0.75rem;
          color: var(--text-dark);
          text-transform: uppercase;
          font-weight: 600;
          display: block;
          margin-bottom: 0.25rem;
        }
        .metric-value {
          font-family: var(--font-heading);
          font-size: 1.5rem;
          font-weight: 700;
        }
        /* Layout Grid */
        .dash-container {
          display: grid;
          grid-template-columns: 240px 1fr;
          gap: 2rem;
          align-items: start;
        }
        @media (max-width: 1024px) {
          .dash-container {
            grid-template-columns: 1fr;
          }
        }
        /* Sidebar styling */
        .dash-sidebar {
          padding: 1.25rem;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          background: rgba(11, 15, 25, 0.85);
        }
        .dash-nav-btn {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          width: 100%;
          padding: 0.85rem 1.25rem;
          background: transparent;
          border: none;
          color: var(--text-muted);
          font-family: var(--font-heading);
          font-weight: 600;
          font-size: 0.95rem;
          text-align: left;
          border-radius: 0.5rem;
          cursor: pointer;
          transition: all var(--transition-fast);
        }
        .dash-nav-btn:hover {
          background: rgba(255, 255, 255, 0.03);
          color: #ffffff;
        }
        .dash-nav-btn.active {
          background: rgba(87, 110, 242, 0.1);
          color: var(--accent-blue-light);
          border: 1px solid rgba(87, 110, 242, 0.15);
        }
        /* Main Workspace */
        .dash-main {
          padding: 2.25rem;
          background: rgba(11, 15, 25, 0.85);
          min-height: 480px;
        }
        .tab-content h3 {
          margin-bottom: 0.25rem;
        }
        .tab-content p {
          margin-bottom: 2rem;
        }
        .content-header-row {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 1rem;
          text-align: left;
          border-bottom: 1px solid var(--border-color);
          padding-bottom: 1rem;
          margin-bottom: 1.5rem;
        }
        .content-header-row p {
          margin-bottom: 0;
        }
        /* Analytics Tab */
        .chart-grid {
          margin-top: 1.5rem;
        }
        .chart-card {
          padding: 1.5rem;
          background: rgba(11, 15, 25, 0.4);
          text-align: left;
        }
        .chart-card h4 {
          font-size: 1.1rem;
          margin-bottom: 0.15rem;
        }
        .chart-sub {
          font-size: 0.8rem;
          color: var(--text-dark);
          margin-bottom: 1.5rem !important;
        }
        .chart-container-wrapper {
          width: 100%;
        }
        /* Documents Tab */
        .doc-list {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          text-align: left;
        }
        .doc-item {
          padding: 1.25rem 1.5rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 1.5rem;
          background: rgba(255, 255, 255, 0.02);
        }
        @media (max-width: 640px) {
          .doc-item {
            flex-direction: column;
            align-items: flex-start;
            gap: 1rem;
          }
          .doc-item button {
            width: 100%;
          }
        }
        .doc-info-cols {
          display: flex;
          align-items: center;
          gap: 1.25rem;
        }
        .doc-type-badge {
          background: rgba(139, 92, 246, 0.15);
          color: var(--accent-purple);
          border: 1px solid rgba(139, 92, 246, 0.2);
          font-family: var(--font-heading);
          font-weight: 700;
          font-size: 0.8rem;
          padding: 0.4rem 0.8rem;
          border-radius: 6px;
          min-width: 60px;
          text-align: center;
        }
        .doc-item h4 {
          font-size: 1rem;
          margin-bottom: 0.15rem;
          color: #ffffff;
        }
        .doc-meta {
          font-size: 0.8rem;
          color: var(--text-dark);
          margin-bottom: 0;
        }
        .btn-sm {
          padding: 0.5rem 1rem;
          font-size: 0.85rem;
          border-radius: 0.5rem;
        }
        /* Meetings Tab */
        .split-meetings {
          text-align: left;
        }
        .meetings-list {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }
        .meet-item {
          padding: 1.25rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 1rem;
          background: rgba(255, 255, 255, 0.02);
        }
        @media (max-width: 640px) {
          .meet-item {
            flex-direction: column;
            align-items: flex-start;
          }
          .meet-item a {
            width: 100%;
          }
        }
        .meet-item h4 {
          font-size: 1rem;
          margin-bottom: 0.25rem;
        }
        .meet-time-meta {
          font-size: 0.85rem;
          color: var(--accent-blue-light);
          margin-bottom: 0;
        }
        .no-data {
          color: var(--text-dark);
          font-style: italic;
        }
        .schedule-form-card {
          padding: 2rem;
          background: rgba(11, 15, 25, 0.4);
        }
        .form-sub {
          font-size: 0.85rem;
          color: var(--text-muted);
          margin-bottom: 1.5rem !important;
        }
        .dash-form .form-group {
          margin-bottom: 1.25rem;
        }
        /* Settings Tab */
        .success-banner {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          background: rgba(16, 185, 129, 0.1);
          border: 1px solid rgba(16, 185, 129, 0.25);
          color: #a7f3d0;
          padding: 0.75rem 1.25rem;
          border-radius: 0.5rem;
          margin-bottom: 1.5rem;
          font-size: 0.9rem;
          animation: slideIn 0.3s ease;
        }
        .flex-label {
          display: flex;
          align-items: center;
          gap: 0.35rem;
        }
        .form-divider {
          border: none;
          border-top: 1px solid var(--border-color);
          margin: 2rem 0;
        }
        .form-section-title {
          font-size: 1.15rem;
          margin-bottom: 1.25rem;
          color: #ffffff;
        }
        .form-actions-row {
          display: flex;
          justify-content: flex-end;
          margin-top: 1.5rem;
        }
        .settings-form textarea.form-control {
          min-height: 100px;
        }
        .spin-slow {
          animation: spin 1.5s linear infinite;
        }
        @keyframes slideIn {
          from { opacity: 0; transform: translateY(-5px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
