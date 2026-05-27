import { createContext, useState } from 'react';

// eslint-disable-next-line react-refresh/only-export-components
export const AppContext = createContext();

const DEFAULT_COMPANY_DATA = {
  quienesSomos: 'Eon es una consultora tecnológica integral especializada en Dirección de TI Estratégica (CTO as a Service) para Pequeñas y Medianas Empresas (PyMEs) digitales en el Ecuador. Unificamos bajo un solo proveedor los cuatro pilares tecnológicos críticos: Aseguramiento de Calidad (QA), Ciberseguridad y Pentesting, Auditoría de Código e Infraestructura de Hardware, eliminando la fragmentación del soporte técnico y democratizando el acceso al liderazgo tecnológico de nivel corporativo.',
  mision: 'Empoderar a las PyMEs y emprendimientos digitales en el Ecuador mediante una dirección tecnológica estratégica (CTO Fraccional) y soluciones integrales de TI, traduciendo la complejidad técnica en decisiones de negocio claras que garanticen el cumplimiento legal (LOPDP), la seguridad operativa y el crecimiento escalable.',
  vision: 'Convertirnos para el año 2030 en la firma consultora de tecnología fraccional referente a nivel nacional, reconocida por democratizar el acceso al liderazgo de TI de nivel corporativo, erradicar la deuda técnica del ecosistema emprendedor y establecer el estándar de calidad y ciberseguridad en el país.',
  contactoEmail: 'info@eonconsulting.io',
  contactoTelefono: '+593 99 000-0000',
  contactoDireccion: 'Operación 100% Remota — Ecuador (Pichincha, Guayas, Azuay)'
};

const DEFAULT_SERVICES = [
  {
    id: 1,
    title: 'Aseguramiento de Calidad (QA)',
    icon: 'Shield',
    description: 'Automatización y pruebas rigurosas integradas en cada ciclo de desarrollo. Auditamos que tus productos cumplan con las especificaciones técnicas funcionales y no funcionales antes de cada despliegue, garantizando software libre de errores y deuda técnica.',
    features: ['Automatización de Pruebas', 'Auditorías de Código', 'QA Continuo por Sprint', 'Cumplimiento LOPDP']
  },
  {
    id: 2,
    title: 'Ciberseguridad & Pentesting',
    icon: 'Search',
    description: 'Simulaciones de ataques cibernéticos reales controlados sobre tus redes, servidores y software para identificar y mitigar vulnerabilidades antes de que sean explotadas. Blindaje total bajo el marco regulatorio de la Ley Orgánica de Protección de Datos Personales (LOPDP).',
    features: ['Pruebas de Penetración (Pentesting)', 'Análisis de Vulnerabilidades CVE', 'Auditorías LOPDP', 'Hardening de Infraestructura']
  },
  {
    id: 3,
    title: 'Consultoría de Código & Arquitectura',
    icon: 'Cloud',
    description: 'Dirección tecnológica estratégica (CTO Fraccional) y auditoría exhaustiva de arquitecturas de software. Traducimos la complejidad técnica en decisiones de negocio claras mediante Roadmaps ejecutables e integración segura en infraestructura AWS.',
    features: ['CTO as a Service', 'Auditorías de Arquitectura', 'Optimización Cloud (AWS)', 'Roadmaps Técnicos en 30 días']
  },
  {
    id: 4,
    title: 'Gestión de Hardware & Infraestructura',
    icon: 'Users',
    description: 'Soporte preventivo y correctivo de infraestructura física y en la nube. Desde el diagnóstico in situ, instalación de servidores NAS y redes, hasta la escalabilidad vertical y horizontal de tus sistemas, con cobertura en las provincias de Pichincha, Guayas y Azuay.',
    features: ['Mantenimiento Preventivo', 'Soporte Hardware In Situ', 'Servidores & Redes', 'Disaster Recovery']
  }
];

const DEFAULT_ROADMAP_PHASES = [
  {
    phase: 1,
    title: 'Fase 1: Diagnóstico Inicial (Sprint 1)',
    status: 'completed',
    percentage: 100,
    tasks: [
      { id: 1, label: 'Auditoría de código y arquitectura del sistema actual', done: true },
      { id: 2, label: 'Análisis de vulnerabilidades y cumplimiento LOPDP', done: true },
      { id: 3, label: 'Evaluación de infraestructura Cloud (AWS) y hardware in situ', done: true }
    ]
  },
  {
    phase: 2,
    title: 'Fase 2: Estrategia y Roadmap (Sprint 2)',
    status: 'current',
    percentage: 33,
    tasks: [
      { id: 4, label: 'Entrega del Roadmap Técnico con alternativas viables (≤30 días)', done: true },
      { id: 5, label: 'Definición del plan de blindaje LOPDP y protocolos de seguridad', done: false },
      { id: 6, label: 'Estructuración del backlog técnico priorizado por impacto de negocio', done: false }
    ]
  },
  {
    phase: 3,
    title: 'Fase 3: Ejecución y QA (Sprints 3-4)',
    status: 'upcoming',
    percentage: 0,
    tasks: [
      { id: 7, label: 'Implementación de automatización de pruebas QA por despliegue', done: false },
      { id: 8, label: 'Ejecución de Pentesting y corrección de vulnerabilidades críticas', done: false },
      { id: 9, label: 'Optimización de infraestructura Cloud y reducción de costos (≥20%)', done: false }
    ]
  },
  {
    phase: 4,
    title: 'Fase 4: Monitoreo Continuo (Retainer)',
    status: 'upcoming',
    percentage: 0,
    tasks: [
      { id: 10, label: 'Monitoreo 24/7 de repositorios, servidores y métricas de downtime', done: false },
      { id: 11, label: 'Pentesting mensual automático y alertas proactivas de seguridad', done: false },
      { id: 12, label: 'Reporte trimestral de salud tecnológica y plan de expansión (Fase 2)', done: false }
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
    if (storedData) {
      const parsed = JSON.parse(storedData);
      if (parsed.contactoDireccion && parsed.contactoDireccion.includes('Argentina')) {
        localStorage.setItem('eon_company_data', JSON.stringify(DEFAULT_COMPANY_DATA));
        return DEFAULT_COMPANY_DATA;
      }
      return parsed;
    }
    return DEFAULT_COMPANY_DATA;
  });

  const [roadmapPhases, setRoadmapPhases] = useState(() => {
    const storedPhases = localStorage.getItem('eon_roadmap_phases');
    if (storedPhases) {
      const parsed = JSON.parse(storedPhases);
      if (parsed[0] && !parsed[0].title.includes('Diagnóstico Inicial')) {
        localStorage.setItem('eon_roadmap_phases', JSON.stringify(DEFAULT_ROADMAP_PHASES));
        return DEFAULT_ROADMAP_PHASES;
      }
      return parsed;
    }
    return DEFAULT_ROADMAP_PHASES;
  });

  const [services] = useState(DEFAULT_SERVICES);
  const [documents] = useState(DEFAULT_DOCUMENTS);
  const [meetings, setMeetings] = useState(DEFAULT_MEETINGS);

  const [activePlan, setActivePlan] = useState(() => {
    return localStorage.getItem('eon_active_plan') || 'Estándar';
  });

  const [milestoneRequests, setMilestoneRequests] = useState(() => {
    const stored = localStorage.getItem('eon_milestone_requests');
    return stored ? JSON.parse(stored) : [
      {
        id: 'mr-1',
        title: 'Auditoría inicial de API y base de datos',
        type: 'Auditoría de Código',
        complexity: 'Media',
        description: 'Revisar endpoints críticos y query execution plan para optimizar tiempos de respuesta.',
        status: 'Aprobado',
        date: '2026-05-20',
        priceRange: '$2,250 - $3,000 USD'
      }
    ];
  });

  const login = (email) => {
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

  const register = (name, company, email) => {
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
    const finalPhases = updated.map((phase) => {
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

  const upgradePlan = (newPlan) => {
    setActivePlan(newPlan);
    localStorage.setItem('eon_active_plan', newPlan);
  };

  const addMilestoneRequest = (request) => {
    const newRequest = {
      id: `mr-${Date.now()}`,
      status: 'En Revisión',
      date: new Date().toISOString().split('T')[0],
      ...request
    };
    const updated = [newRequest, ...milestoneRequests];
    setMilestoneRequests(updated);
    localStorage.setItem('eon_milestone_requests', JSON.stringify(updated));
  };

  return (
    <AppContext.Provider value={{
      user,
      companyData,
      services,
      roadmapPhases,
      documents,
      meetings,
      activePlan,
      milestoneRequests,
      login,
      register,
      logout,
      updateCompanyData,
      toggleRoadmapTask,
      scheduleMeeting,
      upgradePlan,
      addMilestoneRequest
    }}>
      {children}
    </AppContext.Provider>
  );
};
