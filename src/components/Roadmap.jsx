import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { CheckCircle2, Circle, ArrowRight, Activity, Calendar, Compass, BarChart } from 'lucide-react';

export default function Roadmap({ interactive = false }) {
  const { roadmapPhases, toggleRoadmapTask } = useContext(AppContext);

  // Return icons based on phase number
  const getPhaseIcon = (phaseNum, status) => {
    const color = status === 'completed' 
      ? 'var(--accent-emerald)' 
      : status === 'current' 
      ? 'var(--accent-blue-light)' 
      : 'var(--text-dark)';
      
    switch (phaseNum) {
      case 1: return <Compass size={24} style={{ color }} />;
      case 2: return <Calendar size={24} style={{ color }} />;
      case 3: return <Activity size={24} style={{ color }} />;
      case 4: return <BarChart size={24} style={{ color }} />;
      default: return <Compass size={24} style={{ color }} />;
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'completed':
        return <span className="badge badge-emerald">Completado</span>;
      case 'current':
        return <span className="badge badge-cyan pulse-badge">En Curso</span>;
      case 'upcoming':
        return <span className="badge badge-secondary">Próximamente</span>;
      default:
        return null;
    }
  };

  return (
    <div className="roadmap-timeline">
      <div className="roadmap-line"></div>
      
      <div className="roadmap-grid">
        {roadmapPhases.map((phase, phaseIdx) => {
          const isCompleted = phase.status === 'completed';
          const isCurrent = phase.status === 'current';
          const progressStyle = { width: `${phase.percentage}%` };

          return (
            <div 
              key={phase.phase} 
              className={`roadmap-card glass-panel ${isCurrent ? 'current-phase' : ''} ${isCompleted ? 'completed-phase' : ''}`}
            >
              <div className="roadmap-header">
                <div className="phase-badge-wrapper">
                  <div className={`phase-icon-circle ${phase.status}`}>
                    {getPhaseIcon(phase.phase, phase.status)}
                  </div>
                  <span className="phase-number">Fase {phase.phase}</span>
                </div>
                {getStatusBadge(phase.status)}
              </div>

              <div className="roadmap-body">
                <h3 className="phase-title">{phase.title.replace(/Fase \d+: /, '')}</h3>
                
                {/* Progress bar */}
                <div className="phase-progress-container">
                  <div className="phase-progress-bar" style={progressStyle}></div>
                  <span className="phase-progress-text">{phase.percentage}% completado</span>
                </div>

                {/* Tasks List */}
                <ul className="phase-tasks">
                  {phase.tasks.map((task) => {
                    const isTaskDone = task.done;
                    
                    return (
                      <li 
                        key={task.id} 
                        className={`task-item ${isTaskDone ? 'done' : ''} ${interactive ? 'interactive' : ''}`}
                        onClick={() => interactive && toggleRoadmapTask(phaseIdx, task.id)}
                      >
                        {interactive ? (
                          <div className="checkbox-wrapper">
                            {isTaskDone ? (
                              <CheckCircle2 size={18} className="checkbox-icon checked" />
                            ) : (
                              <Circle size={18} className="checkbox-icon" />
                            )}
                          </div>
                        ) : (
                          <div className="bullet-wrapper">
                            {isTaskDone ? (
                              <CheckCircle2 size={16} className="bullet-done" />
                            ) : (
                              <div className="bullet-upcoming"></div>
                            )}
                          </div>
                        )}
                        <span className="task-label">{task.label}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {isCurrent && !interactive && (
                <div className="current-indicator-tag">
                  <span className="glow-dot"></span>
                  <span>Fase Activa</span>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <style>{`
        .roadmap-timeline {
          position: relative;
          padding: 2rem 0;
          margin-top: 1rem;
        }
        .roadmap-line {
          position: absolute;
          top: 180px;
          left: 0;
          right: 0;
          height: 2px;
          background: linear-gradient(90deg, 
            var(--accent-emerald) 25%, 
            var(--accent-blue-light) 50%, 
            rgba(255, 255, 255, 0.1) 75%
          );
          z-index: 1;
        }
        @media (max-width: 1024px) {
          .roadmap-line {
            display: none;
          }
        }
        .roadmap-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1.5rem;
          position: relative;
          z-index: 2;
        }
        @media (max-width: 1024px) {
          .roadmap-grid {
            grid-template-columns: 1fr;
            gap: 2rem;
          }
        }
        .roadmap-card {
          padding: 1.75rem;
          display: flex;
          flex-direction: column;
          position: relative;
          background: rgba(11, 15, 25, 0.8);
          border: 1px solid var(--border-color);
          overflow: hidden;
        }
        .roadmap-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 3px;
          background: transparent;
          transition: background var(--transition-normal);
        }
        .completed-phase::before {
          background: var(--accent-emerald);
        }
        .current-phase {
          border-color: rgba(87, 110, 242, 0.4);
          box-shadow: 0 0 25px rgba(87, 110, 242, 0.15);
        }
        .current-phase::before {
          background: linear-gradient(90deg, var(--accent-blue-light), var(--accent-violet));
        }
        .roadmap-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1.5rem;
        }
        .phase-badge-wrapper {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }
        .phase-icon-circle {
          width: 44px;
          height: 44px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid var(--border-color);
        }
        .phase-icon-circle.completed {
          background: rgba(16, 185, 129, 0.08);
          border-color: rgba(16, 185, 129, 0.2);
        }
        .phase-icon-circle.current {
          background: rgba(87, 110, 242, 0.08);
          border-color: rgba(87, 110, 242, 0.25);
          animation: pulseGlow 3s infinite;
        }
        .phase-number {
          font-family: var(--font-heading);
          font-weight: 700;
          font-size: 0.85rem;
          color: var(--text-muted);
          text-transform: uppercase;
        }
        .phase-title {
          font-size: 1.2rem;
          margin-bottom: 1rem;
          font-family: var(--font-heading);
          color: #ffffff;
        }
        .phase-progress-container {
          background: rgba(255, 255, 255, 0.05);
          height: 6px;
          border-radius: 99px;
          position: relative;
          margin-bottom: 1.5rem;
          overflow: visible;
        }
        .phase-progress-bar {
          height: 100%;
          border-radius: 99px;
          background: var(--accent-blue-light);
          transition: width 0.4s ease;
        }
        .completed-phase .phase-progress-bar {
          background: var(--accent-emerald);
        }
        .phase-progress-text {
          font-size: 0.75rem;
          color: var(--text-dark);
          position: absolute;
          right: 0;
          bottom: -18px;
        }
        .phase-tasks {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          margin-top: 0.5rem;
          text-align: left;
        }
        .task-item {
          display: flex;
          align-items: flex-start;
          gap: 0.75rem;
          font-size: 0.85rem;
          color: var(--text-muted);
          transition: color var(--transition-fast);
        }
        .task-item.interactive {
          cursor: pointer;
        }
        .task-item.interactive:hover {
          color: #ffffff;
        }
        .checkbox-wrapper {
          display: flex;
          align-items: center;
          color: var(--text-dark);
        }
        .checkbox-icon {
          transition: transform 0.2s ease, color 0.2s ease;
        }
        .task-item.interactive:hover .checkbox-icon {
          color: var(--accent-blue-light);
          transform: scale(1.1);
        }
        .checkbox-icon.checked {
          color: var(--accent-emerald);
        }
        .task-item.done .task-label {
          text-decoration: line-through;
          color: var(--text-dark);
        }
        .bullet-wrapper {
          display: flex;
          align-items: center;
          height: 1.25rem;
        }
        .bullet-done {
          color: var(--accent-emerald);
        }
        .bullet-upcoming {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: var(--text-dark);
          margin-left: 5px;
        }
        .pulse-badge {
          animation: pulseOpacity 2s infinite;
        }
        @keyframes pulseOpacity {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.6; }
        }
        .current-indicator-tag {
          position: absolute;
          bottom: 12px;
          right: 12px;
          display: flex;
          align-items: center;
          gap: 0.35rem;
          font-size: 0.7rem;
          text-transform: uppercase;
          font-weight: 700;
          letter-spacing: 0.05em;
          color: var(--accent-blue-light);
          background: rgba(87, 110, 242, 0.05);
          padding: 0.15rem 0.5rem;
          border-radius: 4px;
          border: 1px solid rgba(87, 110, 242, 0.15);
        }
        .glow-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: var(--accent-blue-light);
          box-shadow: 0 0 8px var(--accent-blue-light);
        }
      `}</style>
    </div>
  );
}
