import type { Metadata } from "next";
import { createMetadata } from "@/lib/metadata";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { PageHero } from "@/components/ui/PageHero";
import { PricingCard } from "@/components/precios/PricingCard";
import { PRICING_PLANS } from "@/constants/pricing";
import { CONTACT_EMAIL } from "@/constants/site";

export const metadata: Metadata = createMetadata({
  title: "Precios",
  description:
    "Planes claros y transparentes. Starter desde $1.500, Pro desde $4.500, Enterprise a consultar.",
  path: "/precios",
});

const FAQS = [
  {
    question: "¿Los precios incluyen impuestos?",
    answer:
      "Los precios están expresados en USD y no incluyen impuestos locales. Te detallamos esto en la propuesta formal.",
  },
  {
    question: "¿Puedo empezar con Starter y escalar después?",
    answer:
      "Sí. Diseñamos cada proyecto pensando en la escalabilidad futura, incluso en el plan Starter.",
  },
  {
    question: "¿Qué pasa si el proyecto es más complejo de lo estimado?",
    answer:
      "Definimos el alcance al inicio y lo respetamos. Si hay cambios en el alcance, lo conversamos y acordamos antes de avanzar.",
  },
  {
    question: "¿Hay contrato?",
    answer:
      "Siempre. Trabajamos con contrato de servicios con alcance, hitos, pagos y condiciones claras.",
  },
] as const;

export default function PreciosPage() {
  return (
    <>
      <PageHero
        badge="Precios"
        title="Transparencia en cada número"
        description="Sin letra chica. Elegís el plan que mejor se adapta a tu proyecto y sabés exactamente qué incluye."
        centered
      />

      {/* Pricing grid */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            badge="Planes"
            title="Elegí el que más se adapta"
            subtitle="Todos los planes incluyen propuesta técnica detallada antes de firmar."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
            {PRICING_PLANS.map((plan) => (
              <PricingCard key={plan.id} plan={plan} />
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle badge="FAQ" title="Preguntas frecuentes" />
          <dl className="space-y-8">
            {FAQS.map((faq) => (
              <div key={faq.question}>
                <dt className="text-base font-semibold text-slate-900">{faq.question}</dt>
                <dd className="mt-2 text-slate-600 leading-relaxed">{faq.answer}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-12 text-center">
            <p className="text-slate-600">
              ¿Tenés más preguntas?{" "}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="text-indigo-600 font-medium hover:underline"
              >
                Escribinos
              </a>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
