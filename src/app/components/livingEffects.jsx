"use client";

import { useEffect, useRef } from "react";

export default function LivingEffects() {
  const ref = useRef(null);
  useEffect(() => {
    const element = ref.current;
    if (!element) return undefined;
    let frame = 0;
    function onPointerMove(event) {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        element.style.setProperty("--pointer-x", `${event.clientX}px`);
        element.style.setProperty("--pointer-y", `${event.clientY}px`);
      });
    }
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => { cancelAnimationFrame(frame); window.removeEventListener("pointermove", onPointerMove); };
  }, []);
  return <div className="living-effects" ref={ref} aria-hidden="true"><span className="cursor-orb" /><span className="bubble bubble--one" /><span className="bubble bubble--two" /><span className="bubble bubble--three" /><span className="bubble bubble--four" /></div>;
}
