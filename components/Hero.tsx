"use client";

import { useCallback, useEffect, useRef, useState, type PointerEvent } from "react";
import { shapes, site } from "@/lib/content";
import { createHeroScene, type HeroScene } from "@/lib/hero-scene";
import { MagLink } from "./MagLink";

const GLYPHS = "abcdefghijklmnopqrstuvwxyz01<>/_";
const AUTO_EVERY = 4800; // ms entre cambios automáticos de forma
const MANUAL_HOLD = 9000; // tras elegir a mano, el ciclo automático espera

export function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sceneRef = useRef<HeroScene | null>(null);
  const shapeRef = useRef(0);
  const lastPick = useRef(0);
  const scrambleTimer = useRef(0);
  const [shape, setShape] = useState(0);
  const [label, setLabel] = useState<string>(shapes[0]);

  const scramble = useCallback((target: string) => {
    window.clearInterval(scrambleTimer.current);
    let k = 0;
    scrambleTimer.current = window.setInterval(() => {
      k++;
      const cut = Math.floor((k / 10) * target.length);
      const out = target
        .split("")
        .map((ch, i) => (i < cut || ch === " " ? ch : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]))
        .join("");
      setLabel(k >= 10 ? target : out);
      if (k >= 10) window.clearInterval(scrambleTimer.current);
    }, 45);
  }, []);

  const go = useCallback(
    (index: number, manual: boolean) => {
      if (manual) lastPick.current = Date.now();
      shapeRef.current = index;
      sceneRef.current?.setShape(index);
      setShape(index);
      scramble(shapes[index]);
    },
    [scramble],
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const scene = createHeroScene(canvas, { reduce });
    sceneRef.current = scene;
    scene?.setShape(shapeRef.current);
    const cycle = reduce
      ? 0
      : window.setInterval(() => {
          if (document.hidden || Date.now() - lastPick.current < MANUAL_HOLD) return;
          go((shapeRef.current + 1) % shapes.length, false);
        }, AUTO_EVERY);
    return () => {
      window.clearInterval(cycle);
      window.clearInterval(scrambleTimer.current);
      scene?.destroy();
      sceneRef.current = null;
    };
  }, [go]);

  const onMove = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType === "mouse") sceneRef.current?.pointer(e.clientX, e.clientY);
  };

  return (
    <header className="hero" onPointerMove={onMove} onPointerLeave={() => sceneRef.current?.leave()}>
      <canvas ref={canvasRef} className="hero__canvas" aria-hidden="true" />
      <div className="hero__in">
        <p className="hero__eyebrow fd" style={{ animationDelay: "1.9s" }}>
          Full-stack · agentes de IA · Santiago de Chile
        </p>
        <h1 className="hero__h1">
          <span className="lu">
            <span style={{ animationDelay: "2s" }}>Agentes que proponen.</span>
          </span>{" "}
          <span className="lu">
            <span style={{ animationDelay: "2.15s" }}>
              <em>Personas que deciden.</em>
            </span>
          </span>
        </h1>
        <p className="hero__lead fd" style={{ animationDelay: "2.5s" }}>
          Diseño y construyo plataformas donde la IA hace el trabajo pesado y una persona firma: de MagORAI en
          ValueStrategy Consulting a las tiendas y apps de TobbenCorp.
        </p>
        <div className="hero__cta fd" style={{ animationDelay: "2.65s" }}>
          <MagLink href="#trabajo" className="btn btn--primary">
            Ver el trabajo
          </MagLink>
          <MagLink href={site.github} className="btn btn--ghost" rel="noopener">
            GitHub
          </MagLink>
        </div>
        <div className="hero__build fd" style={{ animationDelay: "2.9s" }}>
          <p className="hero__scr">
            <span className="sr">Construyo agentes de IA, tiendas online, apps Android e infraestructura.</span>
            <span aria-hidden="true">
              construyo → <b>{label}</b>
            </span>
          </p>
          <div className="hero__chips" role="group" aria-label="Forma de la nube de partículas">
            {shapes.map((s, i) => (
              <button key={s} type="button" className="chip" aria-pressed={i === shape} onClick={() => go(i, true)}>
                {s}
              </button>
            ))}
          </div>
        </div>
      </div>
      <p className="hero__hint" aria-hidden="true">
        mueve el cursor · cambia la forma
      </p>
    </header>
  );
}
