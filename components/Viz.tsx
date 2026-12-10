import type { CSSProperties, ReactNode } from "react";
import type { VizId } from "@/lib/content";

// Mini-animaciones decorativas de las tarjetas: solo HTML y CSS, sin JavaScript.

const delay = (s: number): CSSProperties => ({ animationDelay: `${s}s` });

const anon = [
  ["nombre", "María Soto"],
  ["RUT", "12.345.678-5"],
  ["teléfono", "+56 9 5555 0199"],
  ["correo", "m.soto@ejemplo.cl"],
];

const gantt = [
  { left: 4, width: 36 },
  { left: 22, width: 44, color: "var(--mint)" },
  { left: 48, width: 30 },
  { left: 10, width: 26 },
  { left: 62, width: 32, color: "var(--amber)" },
];

const bars = [34, 52, 44, 66, 58, 80, 62, 88, 74];

const viz: Record<VizId, ReactNode> = {
  flow: (
    <div className="viz viz--flow">
      <span className="tk lt">ticket</span>
      <span className="tk lt" style={delay(1.1)}>pruebas</span>
      <span className="tk lt" style={delay(2.2)}>PR</span>
      <span className="tk tk--mint lt" style={delay(3.3)}>revisión humana</span>
    </div>
  ),
  cube: (
    <div className="viz viz--cube">
      <div className="cube">
        <i /><i /><i /><i /><i /><i />
      </div>
      <div className="cube__meta">
        <span className="tk tk--mint tk--sm lt">TAG · B-12</span>
        <span>capa 4D: fechas y retrasos</span>
      </div>
    </div>
  ),
  anon: (
    <div className="viz viz--anon">
      {anon.map(([k, v], i) => (
        <div key={k} className="anon">
          <span className="anon__k">{k}</span>
          <span className="anon__v" style={{ "--d": `${i * 0.25}s` } as CSSProperties}>{v}</span>
        </div>
      ))}
    </div>
  ),
  rounds: (
    <div className="viz">
      <div className="viz__col">
        {[0, 0.9, 1.8].map((d, i) => (
          <div key={d} className="round">
            <span>ronda {i + 1}</span>
            <div className="track"><i className="wl" style={delay(d)} /></div>
          </div>
        ))}
        <span className="tk tk--mint tk--sm wl" style={delay(2.7)}>especificación → plan → tickets</span>
      </div>
    </div>
  ),
  diff: (
    <div className="viz viz--diff">
      <div className="sheet"><i /><i /><i className="hot lt" /><i /><i /></div>
      <span className="neq">≠</span>
      <div className="sheet"><i /><i className="hot lt" /><i /><i /><i /></div>
    </div>
  ),
  dots: (
    <div className="viz viz--dots">
      <div className="dots">
        {Array.from({ length: 24 }, (_, i) => (
          <i key={i} className={i === 13 ? "warn" : undefined} style={{ animationDelay: `${i * 130}ms` }} />
        ))}
      </div>
      <span>casos de referencia · corrida nocturna</span>
    </div>
  ),
  gantt: (
    <div className="viz">
      <div className="gantt">
        {gantt.map((g, i) => (
          <div key={g.left}>
            <i className="wl" style={{ left: `${g.left}%`, width: `${g.width}%`, background: g.color, ...delay(i * 0.4) }} />
          </div>
        ))}
      </div>
    </div>
  ),
  merge: (
    <div className="viz viz--merge">
      <div className="merge__in">
        {[0, 0.5, 1].map((d) => (
          <span key={d} className="tk tk--amber tk--sm lt" style={delay(d)}>aviso · bomba</span>
        ))}
      </div>
      <span className="pipe pipe--fix" />
      <span className="tk tk--mint lt" style={delay(2.2)}>1 orden de trabajo</span>
    </div>
  ),
  kpi: (
    <div className="viz viz--kpi">
      <div className="bars">
        {bars.map((h, i) => (
          <i key={i} style={{ height: h, animationDelay: `${i * 90}ms` }} />
        ))}
      </div>
      <div className="sema">
        <i className="lt" />
        <i className="lt" style={delay(1.47)} />
        <i className="lt" style={delay(2.93)} />
      </div>
    </div>
  ),
};

export function Viz({ id }: { id: VizId }) {
  return <div aria-hidden="true">{viz[id]}</div>;
}
