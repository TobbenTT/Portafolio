"use client";

import type { ComponentProps, PointerEvent } from "react";

/** Enlace «magnético»: se desplaza un poco hacia el cursor mientras este lo sobrevuela. */
export function MagLink(props: ComponentProps<"a">) {
  const onMove = (e: PointerEvent<HTMLAnchorElement>) => {
    if (e.pointerType !== "mouse") return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const dx = (e.clientX - (r.left + r.width / 2)) * 0.22;
    const dy = (e.clientY - (r.top + r.height / 2)) * 0.3;
    el.style.translate = `${dx.toFixed(1)}px ${dy.toFixed(1)}px`;
  };
  const onLeave = (e: PointerEvent<HTMLAnchorElement>) => {
    e.currentTarget.style.translate = "0px 0px";
  };
  return <a {...props} onPointerMove={onMove} onPointerLeave={onLeave} />;
}
