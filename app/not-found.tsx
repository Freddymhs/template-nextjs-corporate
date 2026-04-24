import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="flex-1 flex items-center justify-center py-32 bg-white">
      <div className="text-center max-w-md px-4">
        <p className="text-8xl font-extrabold text-indigo-600">404</p>
        <h1 className="mt-4 text-2xl font-bold text-slate-900">Página no encontrada</h1>
        <p className="mt-3 text-slate-600">La página que buscás no existe o fue movida.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Button href="/">Ir al inicio</Button>
          <Button href="/contacto" variant="outline">
            Contactarnos
          </Button>
        </div>
      </div>
    </section>
  );
}
