import { useState } from 'react';
import {
  ShieldCheck, Zap, Eye, Cpu,
  CheckCircle2, ArrowRight, Clock,
  Wrench, HardDrive, FlaskConical,
  Star, Sparkles
} from 'lucide-react';

/* ─────────────────────────────────────────
   DATA
───────────────────────────────────────── */
const retainerPlans = [
  {
    id: 'standard',
    name: 'Estándar',
    price: 25,
    badge: null,
    icon: ShieldCheck,
    color: '#576EF2',
    gradient: 'linear-gradient(135deg, #576EF2 0%, #4c5fd5 100%)',
    description: 'Acompañamiento técnico esencial para startups en etapa temprana.',
    benefits: [
      'Consultoría técnica mensual (4 sesiones)',
      'Revisión de arquitectura y código (hasta 2 módulos)',
      'Acceso al portal de cliente con roadmap en vivo',
      'Soporte por ticket (respuesta en 48 h)',
      'Reporte mensual de salud tecnológica',
      'Asesoría en selección de stack tecnológico',
    ],
  },
  {
    id: 'contention',
    name: 'Contención',
    price: 50,
    badge: null,
    icon: Zap,
    color: '#06b6d4',
    gradient: 'linear-gradient(135deg, #06b6d4 0%, #0891b2 100%)',
    description: 'Respuesta rápida y recuperación operativa ante fallos críticos de seguridad o infraestructura.',
    benefits: [
      'Todo lo del plan Estándar',
      'SLA de respuesta de emergencia < 4 h',
      'Runbooks de recuperación ante desastres personalizados',
      'Análisis forense de incidentes (post-mortem)',
      'Simulacros trimestrales de contingencia',
      'Backups verificados y estrategia de failover',
    ],
  },
  {
    id: 'restoration',
    name: 'Restauración',
    price: 100,
    badge: null,
    icon: FlaskConical,
    color: '#8b5cf6',
    gradient: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)',
    description: 'CTO fraccionario dedicado con enfoque en performance, remediación y escalabilidad.',
    benefits: [
      'Todo lo del plan Contención',
      'Sesiones ilimitadas de consultoría técnica',
      'Auditoría completa de código y deuda técnica',
      'Optimización de costos cloud (reducción ≥ 20%)',
      'Mentoría directa al equipo de ingeniería',
      'Diseño de pipelines CI/CD de producción',
    ],
  },
  {
    id: 'monitoring',
    name: 'Monitoreo a Larga Distancia',
    price: 200,
    badge: 'Más Completo',
    icon: Eye,
    color: '#10b981',
    gradient: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
    description: 'Vigilancia total, automatización proactiva y seguridad empresarial.',
    benefits: [
      'Todo lo del plan Restauración',
      'Pentesting automático mensual de toda la plataforma',
      'QA continuo y planificación de releases sin intervención del cliente',
      'Monitoreo 24/7 de repositorios de código y servidores',
      'Detección proactiva de vulnerabilidades (CVE watch)',
      'Alertas en tiempo real + dashboard de seguridad privado',
    ],
    featured: true,
  },
];

const milestoneTypes = [
  { label: 'Auditoría de Código', base: 27, low: 27, high: 150 },
  { label: 'QA & Testing Integral', base: 27, low: 40, high: 200 },
  { label: 'Análisis de Arquitectura', base: 27, low: 60, high: 300 },
  { label: 'Migración Cloud', base: 27, low: 80, high: 500 },
  { label: 'Diseño de CI/CD Pipeline', base: 27, low: 50, high: 250 },
  { label: 'Hardening de Seguridad', base: 27, low: 70, high: 400 },
];

const complexityMultiplier = { Básica: 1, Media: 2.2, Alta: 4.5 };

/* ─────────────────────────────────────────
   COMPONENT
───────────────────────────────────────── */
export default function Pricing({ setView }) {
  const [selectedType, setSelectedType] = useState(0);
  const [complexity, setComplexity] = useState('Media');

  const typeData = milestoneTypes[selectedType];
  const mult = complexityMultiplier[complexity];
  const estimatedLow = Math.round(typeData.low * mult);
  const estimatedHigh = Math.round(typeData.high * mult);

  const handlePurchase = () => {
    setView('payment-error');
  };

  return (
    <div className="pricing-page">
      {/* Background blobs */}
      <div className="pricing-blob blob-a" />
      <div className="pricing-blob blob-b" />

      {/* ── PAGE HEADER ── */}
      <section className="pricing-header section">
        <div className="container">
          <span className="badge badge-purple">Planes &amp; Precios</span>
          <h1 className="pricing-h1">Inversión que escala con tu negocio</h1>
          <p className="pricing-lead">
            Desde acompañamiento continuo hasta intervenciones específicas de hardware,
            cada servicio está diseñado para maximizar el retorno de tu inversión tecnológica.
          </p>
        </div>
      </section>

      {/* ═══════════════════════════════════
          BLOQUE A — SUSCRIPCIONES RETAINER
      ═══════════════════════════════════ */}
      <section className="pricing-block section" id="retainer">
        <div className="container">
          <div className="block-header">
            <div className="block-icon-wrap" style={{ background: 'rgba(87,110,242,0.12)', border: '1px solid rgba(87,110,242,0.25)' }}>
              <Cpu size={22} color="#576EF2" />
            </div>
            <div>
              <h2 className="block-title">Suscripciones Mensuales <span className="tag-retainer">Retainer</span></h2>
              <p className="block-subtitle">CTO as a Service — acompañamiento continuo que evoluciona con tu empresa.</p>
            </div>
          </div>

          <div className="retainer-grid">
            {retainerPlans.map((plan) => {
              const Icon = plan.icon;
              return (
                <div
                  key={plan.id}
                  className={`plan-card ${plan.featured ? 'plan-featured' : ''}`}
                  style={plan.featured ? { '--plan-color': plan.color } : {}}
                >
                  {plan.badge && (
                    <div className="plan-badge">
                      <Star size={11} />
                      {plan.badge}
                    </div>
                  )}

                  <div className="plan-icon-wrap" style={{ background: `${plan.color}18`, border: `1px solid ${plan.color}30` }}>
                    <Icon size={22} color={plan.color} />
                  </div>

                  <h3 className="plan-name">{plan.name}</h3>
                  <p className="plan-desc">{plan.description}</p>

                  <div className="plan-price-row">
                    <span className="plan-currency">$</span>
                    <span className="plan-amount">{plan.price}</span>
                    <span className="plan-period">/mes</span>
                  </div>

                  <ul className="plan-benefits">
                    {plan.benefits.map((b, i) => (
                      <li key={i} className="plan-benefit-item">
                        <CheckCircle2 size={14} className="benefit-check" style={{ color: plan.color }} />
                        {b}
                      </li>
                    ))}
                  </ul>

                  <button
                    className="plan-cta"
                    style={{ background: plan.gradient }}
                    onClick={handlePurchase}
                  >
                    Contratar Plan
                    <ArrowRight size={15} />
                  </button>
                </div>
              );
            })}
          </div>

          {/* Exclusive monitoring callout */}
          <div className="monitoring-callout glass-panel">
            <div className="callout-left">
              <Sparkles size={20} color="#10b981" />
              <span className="callout-label">Beneficios exclusivos del plan Monitoreo a Larga Distancia</span>
            </div>
            <p className="callout-text">
              Ejecución <strong>automática</strong> de actividades de pentesting, aseguramiento de calidad (QA) y planificación de releases.
              Incluye el control y monitoreo preventivo de tus repositorios de código y servidores
              <strong> sin necesidad de que levantes una solicitud previa</strong>.
            </p>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════
          BLOQUE B — PAGO POR HITO
      ═══════════════════════════════════ */}
      <section className="pricing-block section" id="milestone">
        <div className="container">
          <div className="block-header">
            <div className="block-icon-wrap" style={{ background: 'rgba(6,182,212,0.1)', border: '1px solid rgba(6,182,212,0.25)' }}>
              <Clock size={22} color="#06b6d4" />
            </div>
            <div>
              <h2 className="block-title">Pago por Hito <span className="tag-milestone">Proyecto</span></h2>
              <p className="block-subtitle">Pagas contra entregables verificables. Sin suscripciones, sin sorpresas.</p>
            </div>
          </div>

          <div className="milestone-layout">
            {/* Calculator */}
            <div className="calculator-panel glass-panel">
              <h3 className="calc-title">Calculador de estimación</h3>

              <div className="calc-field">
                <label className="calc-label">Tipo de servicio</label>
                <div className="calc-options">
                  {milestoneTypes.map((t, i) => (
                    <button
                      key={i}
                      className={`calc-option ${selectedType === i ? 'active' : ''}`}
                      onClick={() => setSelectedType(i)}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="calc-field">
                <label className="calc-label">Complejidad del proyecto</label>
                <div className="complexity-tabs">
                  {['Básica', 'Media', 'Alta'].map((c) => (
                    <button
                      key={c}
                      className={`complexity-tab ${complexity === c ? 'active' : ''}`}
                      onClick={() => setComplexity(c)}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>

              <div className="calc-result">
                <div className="result-label">Rango estimado</div>
                <div className="result-range">
                  <span className="result-currency">$</span>
                  <span className="result-low">{estimatedLow.toLocaleString()}</span>
                  <span className="result-sep">—</span>
                  <span className="result-currency">$</span>
                  <span className="result-high">{estimatedHigh.toLocaleString()}</span>
                  <span className="result-usd">USD</span>
                </div>
                <p className="result-note">
                  Precio base: $27.00 + extensiones según horas, complejidad y alcance técnico.
                </p>
              </div>

              <button className="plan-cta milestone-cta" onClick={handlePurchase}>
                Solicitar Cotización
                <ArrowRight size={15} />
              </button>
            </div>

            {/* Info cards */}
            <div className="milestone-info">
              <div className="milestone-info-card glass-panel">
                <div className="info-card-icon"><CheckCircle2 size={18} color="#06b6d4" /></div>
                <div>
                  <h4>Entregables verificables</h4>
                  <p>Cada pago está atado a un hito concreto: reporte, código, demo o documentación.</p>
                </div>
              </div>
              <div className="milestone-info-card glass-panel">
                <div className="info-card-icon"><Zap size={18} color="#8b5cf6" /></div>
                <div>
                  <h4>Sin mensualidades ocultas</h4>
                  <p>Pagas solo cuando el trabajo está hecho y aprobado. Control total de tu presupuesto.</p>
                </div>
              </div>
              <div className="milestone-info-card glass-panel">
                <div className="info-card-icon"><ShieldCheck size={18} color="#10b981" /></div>
                <div>
                  <h4>Garantía de calidad</h4>
                  <p>Incluye revisión de QA y un ciclo de correcciones post-entrega sin costo adicional.</p>
                </div>
              </div>
              <div className="milestone-info-card glass-panel">
                <div className="info-card-icon"><FlaskConical size={18} color="#f59e0b" /></div>
                <div>
                  <h4>Transparencia total</h4>
                  <p>Acceso al tablero de progreso en tiempo real desde tu portal de cliente privado.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════
          BLOQUE C — HARDWARE IN SITU
      ═══════════════════════════════════ */}
      <section className="pricing-block section" id="hardware">
        <div className="container">
          <div className="block-header">
            <div className="block-icon-wrap" style={{ background: 'rgba(245,158,11,0.1)', border: '1px solid rgba(245,158,11,0.25)' }}>
              <HardDrive size={22} color="#f59e0b" />
            </div>
            <div>
              <h2 className="block-title">Hardware &amp; Infraestructura Local <span className="tag-hardware">In Situ</span></h2>
              <p className="block-subtitle">Soporte físico especializado — instalación, mantenimiento y reparación en sitio.</p>
            </div>
          </div>

          <div className="hardware-layout">
            <div className="hardware-card glass-panel">
              <div className="hardware-header">
                <div className="hardware-icon-wrap">
                  <Wrench size={28} color="#f59e0b" />
                </div>
                <div>
                  <h3 className="hardware-name">Intervención de Hardware Base</h3>
                  <p className="hardware-tagline">Precio transparente: operativo + insumos reales</p>
                </div>
              </div>

              <div className="hardware-price-formula">
                <div className="formula-part">
                  <span className="formula-amount">$10</span>
                  <span className="formula-label">Costo operativo base</span>
                </div>
                <span className="formula-plus">+</span>
                <div className="formula-part">
                  <span className="formula-amount accent-amber">Insumos</span>
                  <span className="formula-label">Costo real de piezas y componentes</span>
                </div>
              </div>

              <div className="hardware-benefits-grid">
                {[
                  { icon: Wrench, label: 'Diagnóstico físico en sitio', desc: 'Evaluación completa del hardware con reporte detallado de fallas.' },
                  { icon: HardDrive, label: 'Instalación y configuración', desc: 'Setup profesional de servidores, redes, routers y endpoints.' },
                  { icon: ShieldCheck, label: 'Mantenimiento preventivo', desc: 'Limpieza, actualización de firmware y revisión de componentes críticos.' },
                  { icon: Zap, label: 'Respuesta de emergencia', desc: 'Intervención prioritaria ante fallos que impactan operaciones críticas.' },
                ].map(({ icon: Icon, label, desc }) => (
                  <div key={label} className="hw-benefit-card">
                    <Icon size={16} color="#f59e0b" />
                    <div>
                      <strong>{label}</strong>
                      <p>{desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="hardware-note">
                <ShieldCheck size={14} color="#10b981" />
                Los insumos se cotizan previamente con precios de mercado verificados. Sin costos ocultos.
              </div>

              <button className="plan-cta hardware-cta" onClick={handlePurchase}>
                Solicitar Intervención
                <ArrowRight size={15} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ── EMBEDDED STYLES ── */}
      <style>{`
        .pricing-page {
          position: relative;
          padding-top: 80px;
          overflow: hidden;
        }
        .pricing-blob {
          position: fixed;
          border-radius: 50%;
          filter: blur(160px);
          opacity: 0.07;
          pointer-events: none;
          z-index: 0;
        }
        .blob-a {
          width: 600px; height: 600px;
          background: #576EF2;
          top: -100px; left: -200px;
        }
        .blob-b {
          width: 500px; height: 500px;
          background: #10b981;
          bottom: 0; right: -150px;
        }

        /* Header */
        .pricing-header { text-align: center; position: relative; z-index: 2; }
        .pricing-h1 {
          font-size: clamp(2rem, 5vw, 3.5rem);
          font-weight: 800;
          margin: 0.75rem 0 1rem;
          background: linear-gradient(135deg, #fff 30%, #576EF2 80%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .pricing-lead {
          max-width: 620px;
          margin: 0 auto;
          color: var(--text-muted);
          font-size: 1.1rem;
          line-height: 1.7;
        }

        /* Block layout */
        .pricing-block { position: relative; z-index: 2; }
        .block-header {
          display: flex;
          align-items: flex-start;
          gap: 1rem;
          margin-bottom: 2.5rem;
        }
        .block-icon-wrap {
          width: 48px; height: 48px; flex-shrink: 0;
          border-radius: 12px;
          display: flex; align-items: center; justify-content: center;
          margin-top: 4px;
        }
        .block-title {
          font-size: 1.6rem;
          font-weight: 700;
          color: #fff;
          margin: 0 0 0.3rem;
          display: flex;
          align-items: center;
          gap: 0.75rem;
          flex-wrap: wrap;
        }
        .block-subtitle { color: var(--text-muted); font-size: 0.97rem; margin: 0; }

        /* Tags */
        .tag-retainer, .tag-milestone, .tag-hardware {
          font-size: 0.7rem;
          font-weight: 700;
          letter-spacing: 0.07em;
          padding: 3px 10px;
          border-radius: 99px;
          text-transform: uppercase;
        }
        .tag-retainer  { background: rgba(87,110,242,0.15); color: #576EF2; border: 1px solid rgba(87,110,242,0.3); }
        .tag-milestone { background: rgba(6,182,212,0.15);  color: #06b6d4; border: 1px solid rgba(6,182,212,0.3); }
        .tag-hardware  { background: rgba(245,158,11,0.15); color: #f59e0b; border: 1px solid rgba(245,158,11,0.3); }

        /* ── RETAINER GRID ── */
        .retainer-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
          gap: 1.5rem;
          margin-bottom: 2rem;
        }

        .plan-card {
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 1.25rem;
          padding: 1.75rem;
          display: flex;
          flex-direction: column;
          gap: 0.6rem;
          position: relative;
          transition: transform 0.25s ease, box-shadow 0.25s ease;
        }
        .plan-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 16px 40px rgba(0,0,0,0.3);
        }
        .plan-featured {
          border-color: var(--plan-color, #10b981) !important;
          background: rgba(16,185,129,0.06) !important;
          box-shadow: 0 0 0 1px var(--plan-color, #10b981), 0 8px 32px rgba(16,185,129,0.15);
        }

        .plan-badge {
          position: absolute;
          top: -12px; right: 20px;
          background: linear-gradient(135deg, #10b981, #059669);
          color: #fff;
          font-size: 0.7rem;
          font-weight: 700;
          letter-spacing: 0.05em;
          padding: 4px 12px;
          border-radius: 99px;
          display: flex; align-items: center; gap: 4px;
        }
        .plan-icon-wrap {
          width: 44px; height: 44px;
          border-radius: 10px;
          display: flex; align-items: center; justify-content: center;
          margin-bottom: 0.25rem;
        }
        .plan-name {
          font-size: 1.05rem;
          font-weight: 700;
          color: #fff;
          margin: 0;
        }
        .plan-desc {
          font-size: 0.85rem;
          color: var(--text-muted);
          line-height: 1.5;
          margin: 0;
        }
        .plan-price-row {
          display: flex;
          align-items: baseline;
          gap: 3px;
          margin: 0.5rem 0;
        }
        .plan-currency { font-size: 1.2rem; font-weight: 700; color: #fff; }
        .plan-amount   { font-size: 2.6rem; font-weight: 800; color: #fff; line-height: 1; }
        .plan-period   { font-size: 0.85rem; color: var(--text-muted); margin-left: 2px; }

        .plan-benefits {
          list-style: none;
          padding: 0; margin: 0.5rem 0;
          display: flex; flex-direction: column; gap: 0.5rem;
          flex: 1;
        }
        .plan-benefit-item {
          display: flex; align-items: flex-start; gap: 0.5rem;
          font-size: 0.82rem;
          color: var(--text-muted);
          line-height: 1.4;
        }
        .benefit-check { flex-shrink: 0; margin-top: 1px; }

        .plan-cta {
          display: flex; align-items: center; justify-content: center;
          gap: 0.5rem;
          padding: 0.75rem 1.25rem;
          border: none; border-radius: 10px;
          color: #fff;
          font-weight: 700; font-size: 0.9rem;
          cursor: pointer;
          margin-top: 0.5rem;
          transition: opacity 0.2s, transform 0.2s;
        }
        .plan-cta:hover { opacity: 0.88; transform: scale(1.02); }

        /* Monitoring callout */
        .monitoring-callout {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          padding: 1.5rem 2rem;
          background: rgba(16,185,129,0.06);
          border: 1px solid rgba(16,185,129,0.2);
          border-radius: 1rem;
        }
        .callout-left {
          display: flex; align-items: center; gap: 0.6rem;
        }
        .callout-label { font-weight: 700; color: #10b981; font-size: 0.95rem; }
        .callout-text { color: var(--text-muted); font-size: 0.9rem; line-height: 1.6; margin: 0; }
        .callout-text strong { color: #fff; }

        /* ── MILESTONE CALCULATOR ── */
        .milestone-layout {
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          gap: 2rem;
        }
        @media (max-width: 900px) {
          .milestone-layout { grid-template-columns: 1fr; }
        }

        .calculator-panel {
          padding: 2rem;
          background: rgba(6,182,212,0.05);
          border: 1px solid rgba(6,182,212,0.15);
        }
        .calc-title { font-size: 1.1rem; font-weight: 700; color: #fff; margin: 0 0 1.5rem; }
        .calc-field { margin-bottom: 1.25rem; }
        .calc-label { font-size: 0.8rem; font-weight: 600; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.06em; display: block; margin-bottom: 0.6rem; }

        .calc-options {
          display: flex; flex-wrap: wrap; gap: 0.5rem;
        }
        .calc-option {
          padding: 0.4rem 0.85rem;
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 8px;
          background: transparent;
          color: var(--text-muted);
          font-size: 0.82rem;
          cursor: pointer;
          transition: all 0.15s;
        }
        .calc-option.active,
        .calc-option:hover {
          background: rgba(6,182,212,0.15);
          border-color: #06b6d4;
          color: #06b6d4;
        }

        .complexity-tabs { display: flex; gap: 0.5rem; }
        .complexity-tab {
          flex: 1;
          padding: 0.55rem;
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 8px;
          background: transparent;
          color: var(--text-muted);
          font-size: 0.85rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.15s;
        }
        .complexity-tab.active { background: rgba(6,182,212,0.15); border-color: #06b6d4; color: #06b6d4; }

        .calc-result {
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.07);
          border-radius: 1rem;
          padding: 1.25rem;
          margin: 1.5rem 0;
          text-align: center;
        }
        .result-label { font-size: 0.78rem; text-transform: uppercase; letter-spacing: 0.08em; color: var(--text-dark); margin-bottom: 0.5rem; }
        .result-range { display: flex; align-items: baseline; justify-content: center; gap: 4px; }
        .result-currency { font-size: 1.1rem; font-weight: 700; color: #06b6d4; }
        .result-low, .result-high { font-size: 2.2rem; font-weight: 800; color: #fff; line-height: 1; }
        .result-sep { font-size: 1.5rem; color: var(--text-dark); margin: 0 4px; }
        .result-usd { font-size: 0.85rem; color: var(--text-muted); margin-left: 4px; }
        .result-note { font-size: 0.78rem; color: var(--text-dark); margin: 0.5rem 0 0; }

        .milestone-cta {
          background: linear-gradient(135deg, #06b6d4, #0891b2) !important;
          width: 100%;
        }

        .milestone-info { display: flex; flex-direction: column; gap: 1rem; }
        .milestone-info-card {
          display: flex; align-items: flex-start; gap: 1rem;
          padding: 1.25rem;
        }
        .info-card-icon { flex-shrink: 0; margin-top: 2px; }
        .milestone-info-card h4 { font-size: 0.92rem; font-weight: 700; color: #fff; margin: 0 0 0.25rem; }
        .milestone-info-card p  { font-size: 0.83rem; color: var(--text-muted); margin: 0; line-height: 1.5; }

        /* ── HARDWARE ── */
        .hardware-card {
          max-width: 780px;
          padding: 2.5rem;
          background: rgba(245,158,11,0.04);
          border: 1px solid rgba(245,158,11,0.15);
        }
        .hardware-header {
          display: flex; align-items: center; gap: 1.25rem;
          margin-bottom: 2rem;
        }
        .hardware-icon-wrap {
          width: 58px; height: 58px; flex-shrink: 0;
          border-radius: 14px;
          background: rgba(245,158,11,0.1);
          border: 1px solid rgba(245,158,11,0.25);
          display: flex; align-items: center; justify-content: center;
        }
        .hardware-name { font-size: 1.25rem; font-weight: 700; color: #fff; margin: 0 0 0.2rem; }
        .hardware-tagline { font-size: 0.85rem; color: var(--text-muted); margin: 0; }

        .hardware-price-formula {
          display: flex; align-items: center; gap: 1.5rem;
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.07);
          border-radius: 1rem;
          padding: 1.5rem 2rem;
          margin-bottom: 2rem;
          flex-wrap: wrap;
        }
        .formula-part { display: flex; flex-direction: column; align-items: center; }
        .formula-amount { font-size: 2.4rem; font-weight: 800; color: #fff; line-height: 1; }
        .formula-amount.accent-amber { color: #f59e0b; }
        .formula-label { font-size: 0.78rem; color: var(--text-muted); margin-top: 4px; text-align: center; }
        .formula-plus { font-size: 2rem; font-weight: 300; color: var(--text-dark); }

        .hardware-benefits-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1rem;
          margin-bottom: 1.5rem;
        }
        @media (max-width: 640px) {
          .hardware-benefits-grid { grid-template-columns: 1fr; }
        }
        .hw-benefit-card {
          display: flex; align-items: flex-start; gap: 0.75rem;
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.06);
          border-radius: 10px;
          padding: 1rem;
        }
        .hw-benefit-card strong { display: block; font-size: 0.85rem; color: #fff; margin-bottom: 0.2rem; }
        .hw-benefit-card p { font-size: 0.8rem; color: var(--text-muted); margin: 0; line-height: 1.4; }

        .hardware-note {
          display: flex; align-items: center; gap: 0.5rem;
          font-size: 0.83rem; color: var(--text-muted);
          background: rgba(16,185,129,0.06);
          border: 1px solid rgba(16,185,129,0.15);
          border-radius: 8px;
          padding: 0.75rem 1rem;
          margin-bottom: 1.5rem;
        }
        .hardware-cta {
          background: linear-gradient(135deg, #f59e0b, #d97706) !important;
        }

        @media (max-width: 768px) {
          .retainer-grid { grid-template-columns: 1fr; }
          .hardware-price-formula { justify-content: center; }
          .block-header { flex-direction: column; }
        }
      `}</style>
    </div>
  );
}
