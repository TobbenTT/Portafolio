import type { CSSProperties } from "react";
import { featured, stats, work } from "@/lib/content";
import { Stats } from "./Stats";
import { TiltCard } from "./TiltCard";
import { Viz } from "./Viz";

// Líneas del «documento que se escribe solo» de la tarjeta de MagORAI: [ancho, retardo].
const docLines: [string, number][] = [
  ["100%", 0.3],
  ["94%", 0.6],
  ["78%", 0.9],
];
const docLines2: [string, number][] = [
  ["100%", 1.7],
  ["88%", 2],
  ["60%", 2.3],
];

const line = ([width, d]: [string, number]): CSSProperties => ({ width, animationDelay: `${d}s` });

export function Work() {
  return (
    <section id="trabajo" className="sec">
      <div className="sec__head rv">
        <h2 className="h2">Trabajo seleccionado</h2>
        <p className="sec__lead">
          Lo que construyo en ValueStrategy Consulting: dos plataformas con agentes de IA, de la base de datos a
          producción.
        </p>
      </div>

      <Stats items={stats} />

      <TiltCard className="feat rv">
        <div className="feat__txt">
          <div className="feat__top">
            <span className="feat__tag">{featured.tag}</span>
            <h3 className="feat__h">{featured.title}</h3>
            <p className="feat__p">{featured.desc}</p>
          </div>
          <dl className="feat__nums">
            {featured.nums.map((n) => (
              <div key={n.label} className="feat__num">
                <dt>{n.n}</dt>
                <dd>{n.label}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="doc" aria-hidden="true">
          <div className="doc__head">
            <span>Plan de mantenimiento · borrador</span>
            <b>agente escribiendo</b>
          </div>
          <div className="doc__ln doc__ln--t wl" />
          {docLines.map((l) => (
            <div key={l[1]} className="doc__ln wl" style={line(l)} />
          ))}
          <div className="doc__srcs">
            <span className="doc__src wl" style={{ animationDelay: "1.2s" }}>fuente 1</span>
            <span className="doc__src wl" style={{ animationDelay: "1.4s" }}>fuente 2</span>
          </div>
          {docLines2.map((l) => (
            <div key={l[1]} className="doc__ln wl" style={line(l)} />
          ))}
          <div className="stamp">Aprobado por experto</div>
        </div>
      </TiltCard>

      <div className="grid">
        {work.map((w) => (
          <TiltCard key={w.title} className="rv">
            <Viz id={w.viz} />
            <div className="card__body">
              <span className={w.product === "mageam" ? "card__tag card__tag--mint" : "card__tag"}>{w.tag}</span>
              <h3 className="card__t">{w.title}</h3>
              <p className="card__d">{w.desc}</p>
              <span className="card__stack">{w.stack}</span>
            </div>
          </TiltCard>
        ))}
      </div>
    </section>
  );
}
