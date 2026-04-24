import type { Metadata } from "next";
import { createMetadata } from "@/lib/metadata";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Button } from "@/components/ui/Button";
import { PageHero } from "@/components/ui/PageHero";

export const metadata: Metadata = createMetadata({
  title: "Nosotros",
  description:
    "Conocé al equipo detrás de Acme Corp — nuestra historia, valores y forma de trabajar.",
  path: "/nosotros",
});

const VALUES = [
  {
    icon: "🎯",
    title: "Foco en resultados",
    description:
      "No entregamos código — entregamos soluciones que mueven el negocio. Medimos el éxito por el impacto real.",
  },
  {
    icon: "🤝",
    title: "Transparencia total",
    description:
      "Comunicación directa desde el día uno. Sin sorpresas en tiempos, costos ni alcances.",
  },
  {
    icon: "⚡",
    title: "Calidad sin compromisos",
    description:
      "Code reviews, tests automatizados, CI/CD. La calidad no es negociable en ningún proyecto.",
  },
  {
    icon: "🌱",
    title: "Mejora continua",
    description:
      "Adoptamos tecnología moderna con criterio. Siempre aprendemos, siempre mejoramos.",
  },
] as const;

export default function NosotrosPage() {
  return (
    <>
      <PageHero
        badge="Quiénes somos"
        title="Construimos software como si fuera nuestro propio negocio"
        description="Somos un equipo de ingenieros, diseñadores y estrategas digitales con más de 8 años desarrollando productos que escalan."
      />

      {/* Story */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <SectionTitle
                badge="Nuestra historia"
                title="De consultora a product studio"
                centered={false}
              />
              <div className="space-y-4 text-slate-600 leading-relaxed">
                <p>
                  Empezamos en 2016 como una consultora de desarrollo freelance. Con el tiempo,
                  aprendimos que el mayor valor no estaba en escribir código más rápido, sino en
                  entender profundamente el problema del cliente antes de escribir la primera línea.
                </p>
                <p>
                  Hoy somos un equipo de más de 20 personas, distribuido entre Buenos Aires,
                  Montevideo y Madrid, trabajando para clientes en América Latina, Europa y Estados
                  Unidos.
                </p>
                <p>
                  Combinamos la velocidad de una startup con la solidez de una consultora senior.
                  Cada proyecto tiene un líder técnico dedicado y un proceso claro de entrega.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              {[
                { value: "2016", label: "Año de fundación" },
                { value: "20+", label: "Profesionales" },
                { value: "12", label: "Países con clientes" },
                { value: "300+", label: "Proyectos entregados" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="bg-slate-50 rounded-2xl p-6 text-center border border-slate-200"
                >
                  <p className="text-3xl font-extrabold text-indigo-600">{stat.value}</p>
                  <p className="mt-1 text-sm text-slate-600">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            badge="Nuestros valores"
            title="Lo que nos define"
            subtitle="No son palabras en una pared — son criterios concretos que guían cada decisión técnica y de negocio."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {VALUES.map((value) => (
              <div key={value.title} className="bg-white p-6 rounded-2xl border border-slate-200">
                <span className="text-3xl">{value.icon}</span>
                <h3 className="mt-4 text-lg font-semibold text-slate-900">{value.title}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-white text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-slate-900">¿Querés trabajar con nosotros?</h2>
          <p className="mt-4 text-lg text-slate-600">
            Siempre estamos buscando talentos y proyectos desafiantes.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button href="/contacto" size="lg">
              Contactar
            </Button>
            <Button href="/servicios" variant="outline" size="lg">
              Ver servicios
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
