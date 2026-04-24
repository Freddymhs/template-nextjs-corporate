import Link from "next/link";
import { SERVICES } from "@/constants/services";
import { SectionTitle } from "@/components/ui/SectionTitle";

// Show first 3 services as preview on home
const PREVIEW_COUNT = 3;

export function ServicesPreview() {
  const preview = SERVICES.slice(0, PREVIEW_COUNT);

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          badge="Lo que hacemos"
          title="Servicios diseñados para crecer"
          subtitle="Desde una landing page hasta una plataforma enterprise — tenemos el equipo y la experiencia para llevarlo a cabo."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {preview.map((service) => (
            <div
              key={service.id}
              className="p-6 rounded-2xl border border-slate-200 hover:border-indigo-300 hover:shadow-md transition-all"
            >
              <span className="text-3xl">{service.icon}</span>
              <h3 className="mt-4 text-lg font-semibold text-slate-900">{service.title}</h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/servicios"
            className="text-sm font-medium text-indigo-600 hover:text-indigo-700 underline underline-offset-4"
          >
            Ver todos los servicios →
          </Link>
        </div>
      </div>
    </section>
  );
}
