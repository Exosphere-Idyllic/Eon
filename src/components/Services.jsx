import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { Shield, Search, Cloud, Users, Check } from 'lucide-react';

export default function Services() {
  const { services } = useContext(AppContext);

  // Map icon names to Lucide icon components
  const getIcon = (iconName) => {
    switch (iconName) {
      case 'Shield': return <Shield className="service-icon" size={32} />;
      case 'Search': return <Search className="service-icon" size={32} />;
      case 'Cloud': return <Cloud className="service-icon" size={32} />;
      case 'Users': return <Users className="service-icon" size={32} />;
      default: return <Shield className="service-icon" size={32} />;
    }
  };

  return (
    <div className="grid-2 services-grid">
      {services.map((service) => (
        <div key={service.id} className="service-card glass-panel interactive">
          <div className="service-header">
            <div className="icon-wrapper">
              {getIcon(service.icon)}
            </div>
            <h3 className="service-title">{service.title}</h3>
          </div>
          
          <p className="service-desc">{service.description}</p>
          
          <div className="service-features-list">
            {service.features.map((feature, idx) => (
              <div key={idx} className="feature-item">
                <Check size={16} className="feature-check" />
                <span>{feature}</span>
              </div>
            ))}
          </div>
        </div>
      ))}

      <style>{`
        .services-grid {
          margin-top: 2rem;
        }
        .service-card {
          padding: 2.25rem;
          text-align: left;
          display: flex;
          flex-direction: column;
          height: 100%;
        }
        .service-header {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 1.25rem;
        }
        .icon-wrapper {
          width: 56px;
          height: 56px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(87, 110, 242, 0.1);
          border: 1px solid rgba(87, 110, 242, 0.25);
          color: var(--accent-blue-light);
          transition: all var(--transition-normal);
        }
        .service-card:hover .icon-wrapper {
          background: rgba(87, 110, 242, 0.18);
          border-color: var(--accent-blue-light);
          transform: scale(1.05) rotate(5deg);
          box-shadow: 0 0 20px rgba(87, 110, 242, 0.25);
        }
        .service-title {
          font-family: var(--font-heading);
          font-weight: 700;
          font-size: 1.35rem;
          color: #ffffff;
          margin-bottom: 0;
        }
        .service-desc {
          font-size: 0.95rem;
          color: var(--text-muted);
          line-height: 1.6;
          margin-bottom: 1.5rem;
          flex-grow: 1;
        }
        .service-features-list {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 0.75rem;
          border-top: 1px solid var(--border-color);
          padding-top: 1.25rem;
        }
        @media (max-width: 640px) {
          .service-features-list {
            grid-template-columns: 1fr;
          }
        }
        .feature-item {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.85rem;
          color: var(--text-main);
        }
        .feature-check {
          color: var(--accent-blue-light);
          flex-shrink: 0;
        }
      `}</style>
    </div>
  );
}
