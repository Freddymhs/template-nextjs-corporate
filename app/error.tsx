"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/Button";

type ErrorProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function Error({ error, reset }: ErrorProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="flex-1 flex items-center justify-center py-32 bg-white">
      <div className="text-center max-w-md px-4">
        <p className="text-5xl font-extrabold text-red-500">Error</p>
        <h2 className="mt-4 text-2xl font-bold text-slate-900">Algo salió mal</h2>
        <p className="mt-3 text-slate-600">
          Ocurrió un error inesperado. Podés intentar de nuevo o volver al inicio.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Button onClick={reset}>Intentar de nuevo</Button>
          <Button href="/" variant="outline">
            Ir al inicio
          </Button>
        </div>
      </div>
    </section>
  );
}
