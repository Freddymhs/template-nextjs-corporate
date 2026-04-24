export type ProcessStep = {
  step: string;
  title: string;
  description: string;
};

export const SERVICE_PROCESS_STEPS: ProcessStep[] = [
  {
    step: "01",
    title: "Descubrimiento",
    description: "Entendemos tu negocio, el problema real y los usuarios involucrados.",
  },
  {
    step: "02",
    title: "Propuesta técnica",
    description: "Definimos arquitectura, stack, hitos y costos antes de escribir una línea.",
  },
  {
    step: "03",
    title: "Desarrollo iterativo",
    description: "Entregas cada 2 semanas. Siempre con demos funcionales y feedback real.",
  },
  {
    step: "04",
    title: "Lanzamiento y soporte",
    description: "Deploy, monitoreo, capacitación del equipo y soporte continuo.",
  },
];

export type Service = {
  id: string;
  icon: string;
  title: string;
  description: string;
  features: string[];
};

export const SERVICES: Service[] = [
  {
    id: "desarrollo-web",
    icon: "🌐",
    title: "Desarrollo Web",
    description:
      "Aplicaciones web modernas, rápidas y escalables construidas con tecnología de vanguardia.",
    features: ["Next.js / React", "APIs REST y GraphQL", "Optimización SEO", "Diseño responsivo"],
  },
  {
    id: "software-a-medida",
    icon: "⚙️",
    title: "Software a Medida",
    description:
      "Sistemas internos, ERP, CRM y plataformas personalizadas adaptadas exactamente a tu negocio.",
    features: [
      "Análisis de requisitos",
      "Arquitectura escalable",
      "Integraciones con terceros",
      "Mantenimiento continuo",
    ],
  },
  {
    id: "cloud-devops",
    icon: "☁️",
    title: "Cloud & DevOps",
    description:
      "Infraestructura en la nube, CI/CD, monitoreo y alta disponibilidad para que tu producto nunca se detenga.",
    features: ["AWS / GCP / Azure", "Docker + Kubernetes", "CI/CD pipelines", "Uptime 99.9%"],
  },
  {
    id: "consultoria",
    icon: "💡",
    title: "Consultoría Técnica",
    description:
      "Revisión de arquitectura, auditorías de código, roadmap tecnológico y asesoramiento estratégico.",
    features: [
      "Auditoría de código",
      "Revisión de arquitectura",
      "Roadmap tecnológico",
      "Workshops de equipo",
    ],
  },
  {
    id: "ecommerce",
    icon: "🛒",
    title: "E-Commerce",
    description:
      "Tiendas online de alto rendimiento con gestión de inventario, pagos y logística integrada.",
    features: [
      "Catálogo y carrito",
      "Pagos con MercadoPago / Stripe",
      "Panel de administración",
      "Integración de envíos",
    ],
  },
  {
    id: "mobile",
    icon: "📱",
    title: "Apps Móviles",
    description: "Aplicaciones iOS y Android con experiencia nativa usando React Native y Flutter.",
    features: [
      "iOS y Android",
      "React Native / Flutter",
      "Push notifications",
      "Publicación en stores",
    ],
  },
];
