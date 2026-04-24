import type { Metadata } from "next";
import { createMetadata } from "@/lib/metadata";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { PageHero } from "@/components/ui/PageHero";
import { ServiceCard } from "@/components/servicios/ServiceCard";
import { Button } from "@/components/ui/Button";
import { SERVICES, SERVICE_PROCESS_STEPS } from "@/constants/services";

export const metadata: Metadata = createMetadata({
  title: "Servicios",
  description:
    "Desarrollo web, software a medida, cloud, e-commerce y apps móviles. Conocé todos nuestros servicios.",
  path: "/servicios",
});

export default function ServiciosPage() {
  return (
    <>
      <PageHero
        badge="Servicios"
        title="Todo lo que necesitás para crecer digitalmente"
        description="Desde una landing page hasta una plataforma enterprise — tenemos el equipo y el proceso para entregarlo con calidad."
      />

      {/* Services grid */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            badge="Lo que hacemos"
            title="Nuestros servicios"
            subtitle="Cada servicio incluye análisis inicial, propuesta técnica, desarrollo iterativo y soporte post-lanzamiento."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            badge="Cómo trabajamos"
            title="Nuestro proceso"
            subtitle="Un proceso claro y predecible en cada etapa del proyecto."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {SERVICE_PROCESS_STEPS.map((item) => (
              <div key={item.step} className="relative">
                <span className="text-5xl font-extrabold text-indigo-100 leading-none">
                  {item.step}
                </span>
                <h3 className="mt-2 text-lg font-semibold text-slate-900">{item.title}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-indigo-600 text-white text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold">¿No encontrás exactamente lo que buscás?</h2>
          <p className="mt-3 text-indigo-100">
            Contanos tu caso — lo analizamos y te damos una propuesta a medida.
          </p>
          <div className="mt-8">
            <Button
              href="/contacto"
              variant="secondary"
              size="lg"
              className="bg-white text-indigo-600 hover:bg-indigo-50"
            >
              Hablar con un experto
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
