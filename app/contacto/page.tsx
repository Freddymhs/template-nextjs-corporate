import type { Metadata } from "next";
import { createMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/ui/PageHero";
import { ContactForm } from "@/components/contacto/ContactForm";
import { CONTACT_EMAIL, CONTACT_PHONE, CONTACT_ADDRESS, SOCIAL_LINKS } from "@/constants/site";

export const metadata: Metadata = createMetadata({
  title: "Contacto",
  description: "Contactanos para empezar tu proyecto. Te respondemos en menos de 24 horas.",
  path: "/contacto",
});

const CONTACT_ITEMS = [
  { icon: "✉️", label: "Email", value: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` },
  { icon: "📞", label: "Teléfono", value: CONTACT_PHONE, href: `tel:${CONTACT_PHONE}` },
  { icon: "📍", label: "Ubicación", value: CONTACT_ADDRESS, href: null },
] as const;

export default function ContactoPage() {
  return (
    <>
      <PageHero
        badge="Contacto"
        title="Hablemos de tu proyecto"
        description="Completá el formulario y te respondemos en menos de 24 horas con un análisis inicial sin costo."
      />

      {/* Content */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            {/* Sidebar info */}
            <div className="lg:col-span-1 space-y-10">
              <div>
                <h2 className="text-xl font-semibold text-slate-900 mb-6">
                  Información de contacto
                </h2>
                <ul className="space-y-4">
                  {CONTACT_ITEMS.map((item) => (
                    <li key={item.label} className="flex items-start gap-3">
                      <span className="text-xl mt-0.5">{item.icon}</span>
                      <div>
                        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                          {item.label}
                        </p>
                        {item.href ? (
                          <a
                            href={item.href}
                            className="text-slate-900 hover:text-indigo-600 transition-colors"
                          >
                            {item.value}
                          </a>
                        ) : (
                          <p className="text-slate-900">{item.value}</p>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wider mb-4">
                  Redes sociales
                </h3>
                <div className="flex flex-col gap-2">
                  <a
                    href={SOCIAL_LINKS.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-indigo-600 hover:text-indigo-700 hover:underline"
                  >
                    LinkedIn →
                  </a>
                  <a
                    href={SOCIAL_LINKS.twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-indigo-600 hover:text-indigo-700 hover:underline"
                  >
                    Twitter →
                  </a>
                </div>
              </div>

              <div className="bg-indigo-50 rounded-2xl p-6 border border-indigo-100">
                <p className="text-sm font-semibold text-indigo-700 mb-2">⏱ Tiempo de respuesta</p>
                <p className="text-sm text-indigo-600">
                  Respondemos todos los mensajes en menos de 24 horas hábiles.
                </p>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-slate-200 p-8 md:p-10">
              <h2 className="text-xl font-semibold text-slate-900 mb-8">Envianos un mensaje</h2>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
