"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { pattern } from "@/lib/content";
import { ChatArtifact } from "./ChatArtifact";

// Demo del patrón «acciones seguras con IA». Todo ocurre en el navegador:
// simula la propuesta, la validación del servidor y la confirmación de la persona.

type Stage = "idle" | "typing" | "validating" | "ready" | "done" | "expired";

const THINK_MS = 1200;
const VALIDATE_MS = 1900;
const TTL_MS = 40_000; // vida de la propuesta; igual que la barra que se vacía

// Cuántos pasos del patrón lleva recorridos cada estado.
const PROGRESS: Record<Stage, number> = { idle: 0, typing: 1, validating: 2, ready: 3, done: 4, expired: 2 };

const now = () => {
  try {
    return new Date().toLocaleTimeString("es-CL", { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false });
  } catch {
    return "ahora";
  }
};

export function Copilot() {
  const [stage, setStage] = useState<Stage>("idle");
  const [pick, setPick] = useState(0);
  const [stamp, setStamp] = useState("");
  const timers = useRef<number[]>([]);

  const clear = useCallback(() => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
  }, []);

  useEffect(() => clear, [clear]);

  const later = (fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms));
  };

  const ask = (i: number) => {
    clear();
    setPick(i);
    setStage("typing");
    later(() => setStage("validating"), THINK_MS);
    later(() => setStage("ready"), THINK_MS + VALIDATE_MS);
    later(() => setStage("expired"), THINK_MS + TTL_MS);
  };

  const confirm = () => {
    if (stage !== "ready") return;
    clear();
    setStamp(now());
    setStage("done");
  };

  const reset = () => {
    clear();
    setStage("idle");
  };

  const req = pattern.requests[pick];
  const progress = PROGRESS[stage];
  const showProposal = stage === "validating" || stage === "ready" || stage === "done" || stage === "expired";

  return (
    <section id="patron" className="sec sec--patron">
      <div className="patron rv">
        <div className="patron__l">
          <div className="patron__intro">
            <span className="kicker">el patrón que llevo a cada proyecto</span>
            <h2 className="h2">Acciones seguras con IA</h2>
            <p className="patron__p">
              El chat no solo responde: actúa. Pero nunca solo. Pruébalo en el copiloto de al lado.
            </p>
          </div>
          <ol className="steps">
            {pattern.steps.map((s, i) => {
              const state = i === progress - 1 ? "cur" : stage === "idle" || i < progress ? "on" : "off";
              return (
                <li key={s.n} className="step" data-s={stage === "idle" ? "idle" : state}>
                  <span className="step__n" aria-hidden="true">{s.n}</span>
                  <div className="step__txt">
                    <h3 className="step__t">{s.t}</h3>
                    <p className="step__d">{s.d}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        <div className="chat">
          <div className="chat__head">
            <span className="ping" aria-hidden="true" />
            <span>Copiloto de Mantenimiento</span>
            <span className="chat__badge">demo interactiva</span>
          </div>
          <div className="chat__body" aria-live="polite">
            {stage === "idle" ? (
              <div className="asks msg">
                <p>Elige qué pedirle al copiloto:</p>
                {pattern.requests.map((r, i) => (
                  <button key={r.q} type="button" className="ask" onClick={() => ask(i)}>
                    {r.q}
                  </button>
                ))}
              </div>
            ) : (
              <div className="bubble msg">{req.q}</div>
            )}

            {stage === "typing" && (
              <div className="typing msg" role="status" aria-label="El asistente está escribiendo">
                <i /><i /><i />
              </div>
            )}

            {showProposal && (
              <div className="prop msg" data-s={stage}>
                <div className="prop__meta">
                  <b>PROPUESTA DEL ASISTENTE</b>
                  <span>con dueño</span>
                  <span>un solo uso</span>
                  <span>caduca</span>
                </div>
                <div>
                  <span className="prop__t">{req.title}</span>
                  <span className="prop__d">{req.detail}</span>
                </div>
                {(stage === "validating" || stage === "ready") && (
                  <div className="prop__ttl" aria-hidden="true"><i /></div>
                )}
                {stage !== "done" && (
                <ul className="checks">
                  {pattern.checks.map((c, i) => (
                    <li key={c}>
                      <svg className="msg" style={{ animationDelay: `${300 + i * 550}ms` }} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#7CF2D6" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M4 12l6 6L20 6" />
                      </svg>
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
                )}

                {(stage === "validating" || stage === "ready") && (
                  <div className="prop__actions">
                    <button type="button" className="act act--go" onClick={confirm} disabled={stage !== "ready"}>
                      {stage === "ready" ? "Confirmar" : "Validando…"}
                    </button>
                    <button type="button" className="act" onClick={reset}>
                      Descartar
                    </button>
                  </div>
                )}

                {stage === "done" && (
                  <div className="result msg">
                    <ChatArtifact kind={pick} />
                    <div className="result__ok">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <circle cx="12" cy="12" r="10" />
                        <path d="M7.5 12.5l3 3 6-6.5" />
                      </svg>
                      <span>{req.done}</span>
                    </div>
                    <span className="result__log">
                      registro · {stamp} · confirmada por ti · propuesta usada y cerrada
                    </span>
                    <button type="button" className="act act--start" onClick={reset}>
                      Probar otra
                    </button>
                  </div>
                )}

                {stage === "expired" && (
                  <div className="result msg">
                    <div className="result__ok result__ok--warn">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <circle cx="12" cy="12" r="10" />
                        <path d="M12 7v5l3 2" />
                      </svg>
                      <span>La propuesta caducó</span>
                    </div>
                    <span className="result__log">nadie la confirmó a tiempo · no se ejecutó nada</span>
                    <button type="button" className="act act--start" onClick={reset}>
                      Pedir otra
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
