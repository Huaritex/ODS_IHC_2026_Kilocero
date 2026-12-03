import { Check, Trash2, X } from "lucide-react";
import { BotonAccion } from "../BotonAccion";
import type { ReceptorRow } from "../tipos";

export const nombreReceptor = (r: ReceptorRow) => r.organizacion || r.nombre;

/** Casilla de selección por lote (los ya verificados no se pueden volver a aprobar). */
export function ReceptorCheck({
  r,
  checked,
  onToggle,
}: {
  r: ReceptorRow;
  checked: boolean;
  onToggle: () => void;
}) {
  if (r.estadoVerificacion === "VERIFICADO") return null;
  return (
    <input
      type="checkbox"
      className="mr-3 mt-0.5 h-6 w-6 shrink-0 accent-emerald-800"
      checked={checked}
      onChange={onToggle}
      aria-label={`Seleccionar a ${nombreReceptor(r)}`}
    />
  );
}

export function ReceptorContacto({ r }: { r: ReceptorRow }) {
  return (
    <>
      <p className="font-bold text-slate-950">{r.nombre}</p>
      <p className="text-xs text-slate-700">{r.email}</p>
      {r.telefono && <p className="text-xs text-slate-700">{r.telefono}</p>}
    </>
  );
}

/** Aprobar / eliminar / rechazar: solo iconos para reducir tamaño en tarjeta y tabla. */
export function ReceptorAcciones({
  r,
  busy,
  onAprobar,
  onEliminar,
  onRechazar,
}: {
  r: ReceptorRow;
  busy: boolean;
  full?: boolean;
  onAprobar: () => void;
  onEliminar: () => void;
  onRechazar: () => void;
}) {
  const n = nombreReceptor(r);
  return (
    <>
      {r.estadoVerificacion !== "VERIFICADO" && (
        <BotonAccion
          icono={Check}
          variante="aprobar"
          soloIcono
          disabled={busy}
          onClick={onAprobar}
          title={`Aprobar a ${n}`}
          aria-label={`Aprobar a ${n}`}
        >
          Aprobar
        </BotonAccion>
      )}
      <BotonAccion
        icono={Trash2}
        variante="neutro"
        soloIcono
        disabled={busy}
        onClick={onEliminar}
        title={`Eliminar a ${n}`}
        aria-label={`Eliminar a ${n}`}
      >
        Eliminar
      </BotonAccion>
      {r.estadoVerificacion !== "RECHAZADO" && (
        <BotonAccion
          icono={X}
          variante="peligro"
          soloIcono
          disabled={busy}
          onClick={onRechazar}
          title={`Rechazar a ${n}`}
          aria-label={`Rechazar a ${n}`}
        >
          Rechazar
        </BotonAccion>
      )}
    </>
  );
}
