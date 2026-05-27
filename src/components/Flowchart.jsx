import './Flowchart.css'; // optional separate css file

// Define the phases of the service flow
const phases = [
  {
    id: 1,
    title: 'Ingesta',
    description: 'Recopilación de información, auditoría inicial y diagnóstico técnico completo.',
    icon: '🗂️',
  },
  {
    id: 2,
    title: 'Roadmap',
    description: 'Definición de arquitectura objetivo, priorización del backlog y plan de acción.',
    icon: '🗺️',
  },
  {
    id: 3,
    title: 'Ejecución',
    description: 'Implementación de pipelines CI/CD, refactorizaciones y entrega de valor continuo.',
    icon: '⚙️',
  },
  {
    id: 4,
    title: 'QA & Entrega',
    description: 'Pruebas de calidad, validación final y transferencia de conocimiento.',
    icon: '✅',
  },
];

/**
 * Flowchart component visualising the four‑step service process.
 * Each phase appears as a card inside a responsive grid.
 * Hovering a card reveals a subtle tooltip with the description.
 */
export default function Flowchart() {
  return (
    <section className="flowchart-section glass-panel">
      <h2 className="section-title">Nuestro proceso de trabajo</h2>
      <div className="flowchart-grid">
        {phases.map((phase) => (
          <div key={phase.id} className="phase-card interactive" data-tooltip={phase.description}>
            <div className="phase-icon">{phase.icon}</div>
            <h3 className="phase-title">{phase.title}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}
