export type PricingPlan = {
  id: string;
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  cta: string;
  highlighted: boolean;
};

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: "starter",
    name: "Starter",
    price: "$1.500",
    period: "/ proyecto",
    description: "Ideal para startups y pequeñas empresas que necesitan presencia digital.",
    features: [
      "Landing page o sitio informativo",
      "Hasta 5 secciones",
      "Diseño responsivo",
      "SEO básico",
      "Formulario de contacto",
      "1 mes de soporte",
    ],
    cta: "Empezar",
    highlighted: false,
  },
  {
    id: "pro",
    name: "Pro",
    price: "$4.500",
    period: "/ proyecto",
    description: "Para empresas que necesitan una solución web completa y escalable.",
    features: [
      "Todo lo del plan Starter",
      "Web app con autenticación",
      "Panel de administración",
      "Integración de pagos",
      "API propia",
      "3 meses de soporte",
      "Deploy + CI/CD incluido",
    ],
    cta: "Contratar",
    highlighted: true,
  },
  {
    id: "enterprise",
    name: "Enterprise",
    price: "A consultar",
    period: "",
    description: "Proyectos complejos, equipos dedicados y SLA garantizado.",
    features: [
      "Todo lo del plan Pro",
      "Equipo dedicado",
      "Arquitectura a medida",
      "Integraciones con ERP / CRM",
      "SLA 99.9% uptime",
      "Soporte 24/7",
      "Gerencia de proyecto incluida",
    ],
    cta: "Contactar",
    highlighted: false,
  },
];
