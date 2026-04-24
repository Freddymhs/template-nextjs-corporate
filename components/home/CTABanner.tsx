import { Button } from "@/components/ui/Button";

export function CTABanner() {
  return (
    <section className="bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
          ¿Listo para llevar tu proyecto al siguiente nivel?
        </h2>
        <p className="mt-4 text-lg text-slate-400 max-w-xl mx-auto">
          Contanos qué necesitás y te respondemos en menos de 24 horas.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Button href="/contacto" size="lg">
            Contactar ahora
          </Button>
          <Button href="/precios" variant="outline-dark" size="lg">
            Ver precios
          </Button>
        </div>
      </div>
    </section>
  );
}
