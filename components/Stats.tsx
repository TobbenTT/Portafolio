"use client";

import { useEffect, useRef } from "react";

type Stat = { n: number; label: string };

/**
 * Cifras que cuentan desde cero al entrar en pantalla. El HTML del servidor ya trae
 * el número final (buscadores, sin JavaScript, movimiento reducido): la cuenta es un extra.
 */
export function Stats({ items }: { items: readonly Stat[] }) {
  const ref = useRef<HTMLDListElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return; // ya está a la vista
    const nums = Array.from(el.querySelectorAll<HTMLElement>("[data-n]"));
    const paint = (k: number) => {
      const ease = 1 - Math.pow(1 - k, 3);
      for (const n of nums) n.textContent = String(Math.round(Number(n.dataset.n) * ease));
    };
    paint(0);
    let raf = 0;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return;
        io.disconnect();
        const t0 = performance.now();
        const tick = () => {
          const k = Math.min(1, (performance.now() - t0) / 1500);
          paint(k);
          if (k < 1) raf = requestAnimationFrame(tick);
        };
        tick();
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      paint(1);
    };
  }, []);

  return (
    <dl ref={ref} className="stats rv">
      {items.map((s) => (
        <div key={s.label} className="stat">
          <dt className="stat__n" data-n={s.n}>
            {s.n}
          </dt>
          <dd className="stat__l" style={{ margin: 0 }}>
            {s.label}
          </dd>
        </div>
      ))}
    </dl>
  );
}
