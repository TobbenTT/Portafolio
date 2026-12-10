import type { CSSProperties } from "react";

// Lo que produce cada acción confirmada en la demo del copiloto. Todo es de ejemplo.

const d = (s: number): CSSProperties => ({ animationDelay: `${s}s` });

function Lines({ widths, from }: { widths: number[]; from: number }) {
  return (
    <>
      {widths.map((w, i) => (
        <i key={i} className="paper__ln" style={{ width: `${w}%`, ...d(from + i * 0.12) }} />
      ))}
    </>
  );
}

function WordDoc() {
  return (
    <figure className="art">
      <div className="paper">
        <div className="paper__brand" style={d(0.15)}>
          <span className="paper__logo" />
          <span>Planta Concentradora · Área Molienda</span>
        </div>
        <h4 className="paper__h" style={d(0.3)}>Plan de mantenimiento</h4>
        <span className="paper__sub" style={d(0.4)}>Revisión 0 · Borrador para aprobación</span>
        <dl className="paper__meta" style={d(0.5)}>
          <div><dt>Equipo</dt><dd>Bomba B-12</dd></div>
          <div><dt>Estrategia</dt><dd>Preventiva</dd></div>
          <div><dt>Frecuencia</dt><dd>500 h</dd></div>
        </dl>
        <span className="paper__sec" style={d(0.65)}>1. Tareas</span>
        <Lines widths={[100, 92, 78]} from={0.75} />
        <span className="paper__sec" style={d(1.15)}>2. Repuestos críticos</span>
        <Lines widths={[96, 64]} from={1.25} />
        <span className="paper__cite" style={d(1.55)}>[1] Manual del fabricante · [2] Historial de fallas</span>
        <span className="paper__stamp">Aprobado</span>
      </div>
      <figcaption className="file" style={d(1.7)}>
        <span className="file__ico">W</span>
        <span className="file__name">plan-mantenimiento-B12.docx<small>48 KB · formato corporativo</small></span>
        <span className="file__dl" aria-hidden="true">↓</span>
      </figcaption>
    </figure>
  );
}

function WorkOrder() {
  const ops = ["Aislar y bloquear energía", "Cambiar sello mecánico", "Prueba de funcionamiento"];
  return (
    <figure className="art">
      <div className="paper">
        <div className="paper__brand" style={d(0.15)}>
          <span className="paper__logo" />
          <span>Orden de trabajo</span>
          <b className="paper__no">OT-2026-0412</b>
        </div>
        <dl className="paper__meta paper__meta--4" style={d(0.35)}>
          <div><dt>Equipo</dt><dd>Bomba B-12</dd></div>
          <div><dt>Prioridad</dt><dd className="hot">Alta</dd></div>
          <div><dt>Puesto</dt><dd>Mecánico</dd></div>
          <div><dt>Duración</dt><dd>4 h</dd></div>
        </dl>
        <span className="paper__sec" style={d(0.55)}>Operaciones</span>
        <ol className="paper__ops">
          {ops.map((o, i) => (
            <li key={o} style={d(0.7 + i * 0.18)}>
              <span>{String(i + 1).padStart(2, "0")}</span>
              {o}
            </li>
          ))}
        </ol>
        <span className="paper__cite" style={d(1.35)}>Materiales: sello 45 mm ×1 · empaquetadura ×2</span>
        <span className="paper__stamp">Liberada</span>
      </div>
    </figure>
  );
}

function Reschedule() {
  const days = ["Lun", "Mar", "Mié", "Jue", "Vie"];
  return (
    <figure className="art">
      <div className="cal">
        <div className="cal__head">
          {days.map((x, i) => (
            <span key={x} className={i === 3 ? "on" : undefined}>{x}</span>
          ))}
        </div>
        <div className="cal__grid">
          {days.map((x) => (
            <i key={x} />
          ))}
          <span className="cal__ev cal__ev--fixed">Bomba B-12</span>
          <span className="cal__ev cal__ev--move">Correa</span>
        </div>
      </div>
      <figcaption className="cal__note" style={d(1.6)}>
        Lunes → <b>Jueves</b> · sin choques con otros trabajos
      </figcaption>
    </figure>
  );
}

export function ChatArtifact({ kind }: { kind: number }) {
  return kind === 0 ? <WorkOrder /> : kind === 1 ? <Reschedule /> : <WordDoc />;
}
