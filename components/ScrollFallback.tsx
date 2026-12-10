"use client";

import { useEffect } from "react";

/**
 * Las apariciones al hacer scroll son CSS puro (animation-timeline: view()).
 * Donde el navegador aún no lo soporta, este componente las reemplaza con un
 * IntersectionObserver; donde sí, no hace nada.
 */
export function ScrollFallback() {
  useEffect(() => {
    if (CSS.supports("animation-timeline: view()")) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;
    const root = document.documentElement;
    root.classList.add("io-rv");
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    document.querySelectorAll(".rv").forEach((el) => io.observe(el));
    return () => {
      io.disconnect();
      root.classList.remove("io-rv");
    };
  }, []);
  return null;
}
