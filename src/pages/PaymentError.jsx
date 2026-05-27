import { XCircle, RefreshCw, ArrowLeft, Lock, ShieldOff } from 'lucide-react';

export default function PaymentError({ setView }) {
  return (
    <div className="payment-error-page">
      {/* Animated background */}
      <div className="pe-blob pe-blob-1" />
      <div className="pe-blob pe-blob-2" />
      <div className="pe-grid-overlay" />

      <div className="pe-card glass-panel">
        {/* Top bar */}
        <div className="pe-top-bar">
          <div className="pe-dot pe-dot-red" />
          <div className="pe-dot pe-dot-yellow" />
          <div className="pe-dot pe-dot-green" />
          <span className="pe-top-title">Eon Secure Pay &mdash; Demo</span>
          <div className="pe-lock-icon">
            <Lock size={13} />
          </div>
        </div>

        {/* Error icon */}
        <div className="pe-icon-wrap">
          <ShieldOff size={36} className="pe-shield" />
          <div className="pe-pulse-ring" />
          <div className="pe-pulse-ring pe-pulse-ring-2" />
        </div>

        {/* Text */}
        <div className="pe-badge-demo">
          <span className="pe-badge-dot" />
          Modo Demo
        </div>

        <h1 className="pe-title">Transacción no disponible</h1>
        <p className="pe-message">
          Este es un entorno de demostración. Las transacciones reales están
          deshabilitadas para proteger a los usuarios.
        </p>

        {/* Error detail card */}
        <div className="pe-error-detail">
          <div className="pe-detail-row">
            <span className="pe-detail-key">Código de error</span>
            <code className="pe-detail-val">DEMO_PAYMENT_BLOCKED</code>
          </div>
          <div className="pe-detail-row">
            <span className="pe-detail-key">Estado</span>
            <span className="pe-status-badge">
              <XCircle size={12} />
              Rechazada
            </span>
          </div>
          <div className="pe-detail-row">
            <span className="pe-detail-key">Pasarela</span>
            <span className="pe-detail-val">Eon SecurePay (simulada)</span>
          </div>
          <div className="pe-detail-row">
            <span className="pe-detail-key">Timestamp</span>
            <span className="pe-detail-val pe-timestamp">
              {new Date().toLocaleString('es-ES', { dateStyle: 'medium', timeStyle: 'short' })}
            </span>
          </div>
        </div>

        <p className="pe-cta-note">
          Para habilitar pagos reales, contacte al equipo de Eon y solicite acceso a producción.
        </p>

        {/* Actions */}
        <div className="pe-actions">
          <button className="pe-btn-back" onClick={() => setView('pricing')}>
            <ArrowLeft size={16} />
            Volver a Precios
          </button>
          <button className="pe-btn-retry" onClick={() => setView('pricing')}>
            <RefreshCw size={16} />
            Intentar de nuevo
          </button>
        </div>
      </div>

      <style>{`
        .payment-error-page {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 100px 1rem 2rem;
          position: relative;
          overflow: hidden;
        }

        /* Blobs */
        .pe-blob {
          position: fixed;
          border-radius: 50%;
          filter: blur(150px);
          opacity: 0.08;
          pointer-events: none;
          z-index: 0;
        }
        .pe-blob-1 {
          width: 500px; height: 500px;
          background: #ef4444;
          top: -100px; left: -150px;
        }
        .pe-blob-2 {
          width: 400px; height: 400px;
          background: #f59e0b;
          bottom: -80px; right: -120px;
        }

        /* Grid overlay */
        .pe-grid-overlay {
          position: fixed;
          inset: 0;
          background-image:
            linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px);
          background-size: 48px 48px;
          z-index: 0;
          pointer-events: none;
        }

        /* Main card */
        .pe-card {
          position: relative;
          z-index: 2;
          width: 100%;
          max-width: 480px;
          border-radius: 1.5rem;
          padding: 0;
          overflow: hidden;
          border: 1px solid rgba(239,68,68,0.25);
          background: rgba(10,14,25,0.9);
          backdrop-filter: blur(24px);
          animation: pe-slide-up 0.5s cubic-bezier(0.16,1,0.3,1) forwards;
        }
        @keyframes pe-slide-up {
          from { opacity: 0; transform: translateY(24px) scale(0.97); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }

        /* Top bar */
        .pe-top-bar {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 0.85rem 1.25rem;
          background: rgba(255,255,255,0.03);
          border-bottom: 1px solid rgba(255,255,255,0.06);
        }
        .pe-dot {
          width: 11px; height: 11px;
          border-radius: 50%;
        }
        .pe-dot-red    { background: #ef4444; }
        .pe-dot-yellow { background: #f59e0b; }
        .pe-dot-green  { background: #10b981; }
        .pe-top-title {
          flex: 1;
          text-align: center;
          font-size: 0.75rem;
          color: var(--text-dark);
          font-family: var(--mono);
        }
        .pe-lock-icon {
          color: var(--text-dark);
          display: flex; align-items: center;
        }

        /* Content */
        .pe-icon-wrap {
          position: relative;
          width: 80px; height: 80px;
          margin: 2.5rem auto 1.25rem;
          display: flex; align-items: center; justify-content: center;
        }
        .pe-shield {
          color: #ef4444;
          position: relative;
          z-index: 2;
          animation: pe-shake 0.5s ease 0.3s both;
        }
        @keyframes pe-shake {
          0%,100% { transform: translateX(0); }
          20%      { transform: translateX(-5px); }
          40%      { transform: translateX(5px); }
          60%      { transform: translateX(-3px); }
          80%      { transform: translateX(3px); }
        }
        .pe-pulse-ring {
          position: absolute;
          inset: -8px;
          border-radius: 50%;
          border: 2px solid rgba(239,68,68,0.3);
          animation: pe-pulse 2s ease-out infinite;
        }
        .pe-pulse-ring-2 {
          inset: -18px;
          animation-delay: 0.5s;
        }
        @keyframes pe-pulse {
          0%   { opacity: 0.6; transform: scale(0.95); }
          100% { opacity: 0;   transform: scale(1.3);  }
        }

        /* Badge */
        .pe-badge-demo {
          display: inline-flex; align-items: center; gap: 6px;
          margin: 0 auto 0.75rem;
          padding: 4px 12px;
          background: rgba(239,68,68,0.1);
          border: 1px solid rgba(239,68,68,0.25);
          border-radius: 99px;
          font-size: 0.72rem;
          font-weight: 700;
          color: #ef4444;
          letter-spacing: 0.05em;
          width: fit-content;
          margin-left: auto;
          margin-right: auto;
        }
        .pe-badge-dot {
          width: 6px; height: 6px;
          border-radius: 50%;
          background: #ef4444;
          animation: pe-blink 1s steps(2) infinite;
        }
        @keyframes pe-blink {
          0%,50% { opacity: 1; }
          51%,100%{ opacity: 0; }
        }

        .pe-title {
          font-size: 1.6rem;
          font-weight: 800;
          color: #fff;
          text-align: center;
          margin: 0 2rem 0.5rem;
        }
        .pe-message {
          font-size: 0.88rem;
          color: var(--text-muted);
          text-align: center;
          line-height: 1.6;
          margin: 0 2rem 1.5rem;
        }

        /* Detail card */
        .pe-error-detail {
          margin: 0 1.5rem 1.25rem;
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.07);
          border-radius: 12px;
          overflow: hidden;
        }
        .pe-detail-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 0.65rem 1rem;
          border-bottom: 1px solid rgba(255,255,255,0.05);
          gap: 1rem;
        }
        .pe-detail-row:last-child { border-bottom: none; }
        .pe-detail-key {
          font-size: 0.78rem;
          color: var(--text-dark);
          font-family: var(--mono);
          white-space: nowrap;
        }
        .pe-detail-val {
          font-size: 0.78rem;
          color: var(--text-muted);
          font-family: var(--mono);
          text-align: right;
        }
        .pe-timestamp { color: var(--text-dark); }
        .pe-status-badge {
          display: inline-flex; align-items: center; gap: 4px;
          background: rgba(239,68,68,0.1);
          border: 1px solid rgba(239,68,68,0.2);
          color: #ef4444;
          font-size: 0.72rem;
          font-weight: 700;
          padding: 2px 8px;
          border-radius: 99px;
        }

        .pe-cta-note {
          font-size: 0.78rem;
          color: var(--text-dark);
          text-align: center;
          margin: 0 2rem 1.5rem;
          line-height: 1.5;
        }

        /* Buttons */
        .pe-actions {
          display: flex;
          gap: 0.75rem;
          padding: 0 1.5rem 2rem;
        }
        .pe-btn-back, .pe-btn-retry {
          flex: 1;
          display: flex; align-items: center; justify-content: center;
          gap: 0.5rem;
          padding: 0.75rem;
          border: none; border-radius: 10px;
          font-weight: 700; font-size: 0.88rem;
          cursor: pointer;
          transition: opacity 0.2s, transform 0.2s;
        }
        .pe-btn-back {
          background: rgba(255,255,255,0.06);
          color: var(--text-muted);
          border: 1px solid rgba(255,255,255,0.1);
        }
        .pe-btn-back:hover { background: rgba(255,255,255,0.1); color: #fff; }
        .pe-btn-retry {
          background: linear-gradient(135deg, #ef4444, #dc2626);
          color: #fff;
        }
        .pe-btn-retry:hover { opacity: 0.88; transform: scale(1.02); }
      `}</style>
    </div>
  );
}
