import { Button } from "@/components/ui/Button";
import { SITE_NAME, SITE_TAGLINE } from "@/constants/site";

export function Hero() {
  return (
    <section className="bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-36">
        <div className="max-w-3xl">
          <span className="inline-block mb-4 px-3 py-1 text-xs font-semibold tracking-wider uppercase text-indigo-400 bg-indigo-950 rounded-full">
            {SITE_NAME}
          </span>
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl leading-tight">
            {SITE_TAGLINE}
          </h1>
          <p className="mt-6 text-lg text-slate-400 max-w-xl leading-relaxed">
            Construimos productos digitales de alta calidad — desde sitios corporativos hasta
            plataformas cloud — con tecnología moderna y equipos expertos.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Button href="/servicios" size="lg">
              Ver servicios
            </Button>
            <Button href="/contacto" variant="outline-dark" size="lg">
              Hablar con un experto
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
