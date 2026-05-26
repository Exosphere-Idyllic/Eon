import React, { createContext, useState, useEffect } from 'react';

export const AppContext = createContext();

const DEFAULT_COMPANY_DATA = {
  quienesSomos: 'Somos una consultora tecnológica líder en innovación digital. Nos especializamos en proporcionar liderazgo tecnológico estratégico (CTO Fraccionario) para startups y scaleups que buscan acelerar su desarrollo, consolidar sus arquitecturas y optimizar sus costos operativos.',
  mision: 'Empoderar a las empresas emergentes a través de dirección tecnológica de clase mundial, guiándolas en la toma de decisiones clave y construyendo cimientos técnicos escalables y seguros.',
  vision: 'Ser el partner de liderazgo tecnológico de referencia a nivel internacional, reconocidos por transformar desafíos técnicos complejos en ventajas competitivas de negocio.',
  contactoEmail: 'info@eonconsulting.io',
  contactoTelefono: '+54 11 3982-4912',
  contactoDireccion: 'Plaza de la Tecnología 450, CABA, Argentina'
};

const DEFAULT_SERVICES = [
  {
    id: 1,
    title: 'CTO Fraccionario (Fractional CTO)',
    icon: 'Shield',
    description: 'Dirección tecnológica y estratégica de nivel C-suite bajo demanda. Ideal para guiar tu equipo técnico, tomar decisiones de arquitectura y alinear la tecnología con la visión comercial de la empresa.',
    features: ['Estrategia Tecnológica', 'Mentoría de Tech Leads', 'Planificación de Presupuesto', 'Evaluación de Proveedores']
  },
  {
    id: 2,
    title: 'Auditoría Técnica y de Equipo',
    icon: 'Search',
    description: 'Evaluación profunda de la deuda técnica de tus aplicaciones, la escalabilidad de tus bases de datos, la seguridad en la nube y la madurez de los procesos ágiles de tu equipo de desarrollo.',
    features: ['Análisis de Calidad de Código', 'Auditoría Cloud & Costos', 'Evaluación de Metodologías Ágiles', 'Reporte de Vulnerabilidades']
  },
  {
    id: 3,
    title: 'Arquitectura Cloud & DevOps',
    icon: 'Cloud',
    description: 'Diseño e implementación de infraestructuras en la nube escalables, seguras y rentables (AWS, GCP, Azure). Automatización completa de pipelines de entrega continua (CI/CD).',
    features: ['Diseño de Microservicios', 'Automatización de CI/CD', 'Migración Cloud sin Caídas', 'Estrategias de Disaster Recovery']
  },
  {
    id: 4,
    title: 'Aceleración y Escalado de Equipos',
    icon: 'Users',
    description: 'Estructuración de procesos de selección ágiles para ingenieros, onboardings estructurados, e instauración de una cultura interna basada en la excelencia técnica y entregas consistentes.',
    features: ['Definición de Perfiles Tech', 'Soporte en Contrataciones', 'Establecimiento de KPIs de Equipo', 'Optimización de Velocity']
  }
];

const DEFAULT_ROADMAP_PHASES = [
  {
    phase: 1,
    title: 'Fase 1: Análisis y Diagnóstico',
    status: 'completed',
    percentage: 100,
    tasks: [
      { id: 1, label: 'Auditoría completa de Infraestructura Cloud', done: true },
      { id: 2, label: 'Evaluación técnica individual del equipo de ingeniería', done: true },
      { id: 3, label: 'Revisión de la deuda técnica e histórico de bugs', done: true }
    ]
  },
  {
    phase: 2,
    title: 'Fase 2: Estrategia y Plan de Acción',
    status: 'current',
    percentage: 33,
    tasks: [
      { id: 4, label: 'Definición de la arquitectura objetivo (Target Architecture)', done: true },
      { id: 5, label: 'Armado del plan de trabajo (Backlog Técnico priorizado)', done: false },
      { id: 6, label: 'Optimización inicial de costos Cloud (-20% estimado)', done: false }
    ]
  },
  {
    phase: 3,
    title: 'Fase 3: Ejecución y Acompañamiento',
    status: 'upcoming',
    percentage: 0,
    tasks: [
      { id: 7, label: 'Implementación de pipelines automáticos de CI/CD', done: false },
      { id: 8, label: 'Sesiones semanales de mentoría con Líderes Técnicos', done: false },
      { id: 9, label: 'Refactorización del módulo de pagos para alta disponibilidad', done: false }
    ]
  },
  {
    phase: 4,
    title: 'Fase 4: Optimización y Cierre',
    status: 'upcoming',
    percentage: 0,
    tasks: [
      { id: 10, label: 'Monitoreo de SLAs y KPIs de performance de servidores', done: false },
      { id: 11, label: 'Documentación del Manual de Operaciones Tecnológicas', done: false },
      { id: 12, label: 'Transición de liderazgo y hand-off a CTO permanente', done: false }
    ]
  }
];

const DEFAULT_DOCUMENTS = [
  { id: 'doc-1', title: 'Informe de Auditoría de Arquitectura v1.0', type: 'PDF', date: '2026-05-10', size: '2.4 MB' },
  { id: 'doc-2', title: 'Roadmap Estratégico & Presupuesto Estimado', type: 'XLSX', date: '2026-05-18', size: '1.2 MB' },
  { id: 'doc-3', title: 'Propuesta de Reestructuración de CI/CD', type: 'PDF', date: '2026-05-24', size: '950 KB' }
];

const DEFAULT_MEETINGS = [
  { id: 'meet-1', title: 'Alineación Semanal & Avance de Roadmap', date: '2026-05-29', time: '10:00 - 10:45 (GMT-3)', url: 'https://meet.google.com/abc-defg-hij' },
  { id: 'meet-2', title: 'Sesión de Mentoría Arquitectural', date: '2026-06-02', time: '15:00 - 16:00 (GMT-3)', url: 'https://meet.google.com/xyz-uvwx-yza' }
];

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const storedUser = localStorage.getItem('eon_user');
    return storedUser ? JSON.parse(storedUser) : null;
  });

  const [companyData, setCompanyData] = useState(() => {
    const storedData = localStorage.getItem('eon_company_data');
    return storedData ? JSON.parse(storedData) : DEFAULT_COMPANY_DATA;
  });

  const [roadmapPhases, setRoadmapPhases] = useState(() => {
    const storedPhases = localStorage.getItem('eon_roadmap_phases');
    return storedPhases ? JSON.parse(storedPhases) : DEFAULT_ROADMAP_PHASES;
  });

  const [services] = useState(DEFAULT_SERVICES);
  const [documents] = useState(DEFAULT_DOCUMENTS);
  const [meetings, setMeetings] = useState(DEFAULT_MEETINGS);

  const login = (email, password) => {
    // Mock login logic
    const mockUser = {
      name: 'Empresa Innovadora S.A.',
      company: 'Innovadora SaaS',
      email: email,
      role: 'client'
    };
    setUser(mockUser);
    localStorage.setItem('eon_user', JSON.stringify(mockUser));
    return true;
  };

  const register = (name, company, email, password) => {
    // Mock register logic
    const mockUser = {
      name: name,
      company: company,
      email: email,
      role: 'client'
    };
    setUser(mockUser);
    localStorage.setItem('eon_user', JSON.stringify(mockUser));
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('eon_user');
  };

  const updateCompanyData = (newData) => {
    setCompanyData(newData);
    localStorage.setItem('eon_company_data', JSON.stringify(newData));
  };

  const toggleRoadmapTask = (phaseIndex, taskId) => {
    const updated = roadmapPhases.map((phase, idx) => {
      if (idx === phaseIndex) {
        const updatedTasks = phase.tasks.map(task => {
          if (task.id === taskId) {
            return { ...task, done: !task.done };
          }
          return task;
        });

        // Recalculate percentage
        const doneCount = updatedTasks.filter(t => t.done).length;
        const percentage = Math.round((doneCount / updatedTasks.length) * 100);

        // Deduce phase status
        let status = 'upcoming';
        if (percentage === 100) {
          status = 'completed';
        } else if (percentage > 0) {
          status = 'current';
        }

        return {
          ...phase,
          tasks: updatedTasks,
          percentage,
          status
        };
      }
      return phase;
    });

    // Make sure we adjust phase statuses dynamically based on index if needed
    // E.g., if phase 2 is done, phase 3 should become current, etc.
    let foundCurrent = false;
    const finalPhases = updated.map((phase, index) => {
      let status = phase.status;
      if (phase.percentage === 100) {
        status = 'completed';
      } else if (!foundCurrent && phase.percentage < 100) {
        status = 'current';
        foundCurrent = true;
      } else if (phase.percentage === 0) {
        status = 'upcoming';
      }
      return { ...phase, status };
    });

    setRoadmapPhases(finalPhases);
    localStorage.setItem('eon_roadmap_phases', JSON.stringify(finalPhases));
  };

  const scheduleMeeting = (title, date, time) => {
    const newMeeting = {
      id: `meet-${Date.now()}`,
      title,
      date,
      time,
      url: 'https://meet.google.com/mock-meet-link'
    };
    const updatedMeetings = [...meetings, newMeeting].sort((a, b) => new Date(a.date) - new Date(b.date));
    setMeetings(updatedMeetings);
  };

  return (
    <AppContext.Provider value={{
      user,
      companyData,
      services,
      roadmapPhases,
      documents,
      meetings,
      login,
      register,
      logout,
      updateCompanyData,
      toggleRoadmapTask,
      scheduleMeeting
    }}>
      {children}
    </AppContext.Provider>
  );
};
