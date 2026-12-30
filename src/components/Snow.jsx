import { useEffect, useRef } from "react";

/* Nieve ligera del tema sprite: copos en canvas a viewport fijo que
   caen con vaivén sinusoidal — tres bandas de profundidad (los
   cercanos van más grandes, rápidos y claros). Reaparecen arriba al
   salir por abajo, sin corte. Con movimiento reducido deja un
   espolvoreo quieto de un solo fotograma. */
export default function Snow({ reduceMotion }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const flakes = [];
    let w = 0;
    let h = 0;
    let dpr = 1;
    let raf = 0;
    let last = performance.now();

    const makeFlake = (scatter) => ({
      x: Math.random() * w,
      y: scatter ? Math.random() * h : -6,
      r: 0.7 + Math.random() * 2.1,
      vy: 16 + Math.random() * 34,
      sway: 8 + Math.random() * 20,
      freq: 0.4 + Math.random() * 0.8,
      phase: Math.random() * Math.PI * 2,
    });

    const resize = () => {
      dpr = Math.min(2, window.devicePixelRatio || 1);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.max(1, Math.round(w * dpr));
      canvas.height = Math.max(1, Math.round(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      /* Densidad por área, tope bajo: es una nevada ligera */
      const want = Math.min(85, Math.round((w * h) / 22000));
      while (flakes.length < want) flakes.push(makeFlake(true));
      flakes.length = Math.min(flakes.length, want);
    };
    window.addEventListener("resize", resize);
    resize();

    const paint = () => {
      ctx.clearRect(0, 0, w, h);
      for (const f of flakes) {
        /* Alfa según tamaño: los copos grandes son los de delante */
        ctx.globalAlpha = 0.28 + (f.r / 2.8) * 0.62;
        ctx.fillStyle = "#fff";
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const frame = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const t = now / 1000;
      for (const f of flakes) {
        f.y += f.vy * dt;
        f.x += Math.sin(t * f.freq + f.phase) * f.sway * dt;
        if (f.y > h + 6) {
          f.y = -6;
          f.x = Math.random() * w;
        }
        if (f.x < -8) f.x = w + 8;
        if (f.x > w + 8) f.x = -8;
      }
      paint();
      raf = requestAnimationFrame(frame);
    };

    if (reduceMotion) {
      /* Una sola pasada: la nieve ya caída, quieta */
      paint();
    } else {
      raf = requestAnimationFrame(frame);
    }

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [reduceMotion]);

  return <canvas className="snow" ref={ref} aria-hidden="true" />;
}
