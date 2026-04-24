export const SITE_NAME = "Acme Corp";
export const SITE_TAGLINE = "Soluciones digitales que impulsan tu negocio";
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://acmecorp.com";
export const SITE_DESCRIPTION =
  "Desarrollamos software a medida, plataformas web y soluciones cloud para empresas que quieren crecer.";

export const CONTACT_EMAIL = "hola@acmecorp.com";
export const CONTACT_PHONE = "+54 11 1234-5678";
export const CONTACT_ADDRESS = "Buenos Aires, Argentina";

export const SOCIAL_LINKS = {
  linkedin: "https://linkedin.com/company/acmecorp",
  twitter: "https://twitter.com/acmecorp",
  github: "https://github.com/acmecorp",
} as const;

export const NAV_LINKS = [
  { label: "Inicio", href: "/" },
  { label: "Nosotros", href: "/nosotros" },
  { label: "Servicios", href: "/servicios" },
  { label: "Precios", href: "/precios" },
  { label: "Contacto", href: "/contacto" },
] as const;

export const FOOTER_LINKS = [
  {
    section: "Empresa",
    links: [
      { label: "Nosotros", href: "/nosotros" },
      { label: "Servicios", href: "/servicios" },
      { label: "Precios", href: "/precios" },
    ],
  },
  {
    section: "Legal",
    links: [
      { label: "Privacidad", href: "/privacidad" },
      { label: "Términos", href: "/terminos" },
    ],
  },
] as const;

export const STATS = [
  { value: "120+", label: "Clientes satisfechos" },
  { value: "300+", label: "Proyectos entregados" },
  { value: "8 años", label: "De experiencia" },
  { value: "99%", label: "Uptime garantizado" },
] as const;
