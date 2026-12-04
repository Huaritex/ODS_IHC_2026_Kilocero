"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Plus, Save } from "lucide-react";

/**
 * Confirmación de un aviso guardado en la cola local. Se muestra sin navegar:
 * cambiar de página necesita red y terminaría en el error del navegador.
 */
export function AvisoGuardado({
  motivo,
  onOtro,
}: {
  motivo: string;
  onOtro: () => void;
}) {
  const [online, setOnline] = useState(true);
  const tituloRef = useRef<HTMLHeadingElement | null>(null);

  useEffect(() => {
    const actualizar = () => setOnline(navigator.onLine);
    actualizar();
    tituloRef.current?.focus();
    window.addEventListener("online", actualizar);
    window.addEventListener("offline", actualizar);
    return () => {
      window.removeEventListener("online", actualizar);
      window.removeEventListener("offline", actualizar);
    };
  }, []);

  return (
    <section className="space-y-4">
      <div className="rounded-2xl border-2 border-amber-700 bg-amber-100 p-5 text-center text-amber-950">
        <Save className="mx-auto h-10 w-10" aria-hidden="true" />
        <h2
          ref={tituloRef}
          tabIndex={-1}
          className="mt-2 text-xl font-black"
        >
          Tu aviso quedó guardado
        </h2>
        <p className="mt-2 text-sm font-bold">{motivo}</p>
        <p className="mt-2 text-sm font-bold">
          No hace falta publicarlo otra vez. Se enviará cuando la aplicación
          esté abierta y vuelva la señal.
        </p>
      </div>

      <button
        type="button"
        onClick={onOtro}
        className="flex min-h-[56px] w-full items-center justify-center gap-2 rounded-2xl border-2 border-slate-950 bg-emerald-800 px-6 text-base font-black text-white hover:bg-emerald-900"
      >
        <Plus className="h-5 w-5" aria-hidden="true" />
        <span>Publicar otro excedente</span>
      </button>

      {online ? (
        <Link
          href="/comerciante"
          className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-2xl border-2 border-slate-900 bg-white px-6 text-sm font-extrabold text-slate-950 hover:bg-slate-100"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Volver a mis avisos</span>
        </Link>
      ) : (
        <p className="text-center text-sm font-bold text-slate-700">
          Podrás volver a tus avisos cuando regrese la señal.
        </p>
      )}
    </section>
  );
}
