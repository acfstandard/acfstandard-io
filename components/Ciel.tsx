"use client";

import { useEffect, useRef, useState } from "react";

// Les constellations de la maquette (accueil.html, ciel) : la position ne dépend que du temps,
// donc une image fixe suffit quand les animations sont réduites ou mises en pause.
const TAU = Math.PI * 2;
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const alea = (i: number, s = 1) => {
  const x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453;
  return x - Math.floor(x);
};
const rebond = (v: number, max: number) => {
  const m = ((v % (2 * max)) + 2 * max) % (2 * max);
  return m > max ? 2 * max - m : m;
};

export function Ciel({ pause, reprise }: { pause: string; reprise: string }) {
  const toile = useRef<HTMLCanvasElement>(null);
  const [joue, setJoue] = useState(true);
  const [calme, setCalme] = useState(false);
  const joueRef = useRef(true);
  joueRef.current = joue;

  useEffect(() => {
    const cv = toile.current;
    const k = cv?.getContext("2d");
    if (!cv || !k) return;
    const reduit = matchMedia("(prefers-reduced-motion: reduce)").matches;
    setCalme(reduit);
    let L = 0, H = 0, N = 0, t = 3, avant = performance.now(), id = 0;

    const dessine = () => {
      if (L !== innerWidth || H !== innerHeight) {
        L = innerWidth;
        H = innerHeight;
        const d = Math.min(2, devicePixelRatio || 1);
        cv.width = L * d;
        cv.height = H * d;
        k.setTransform(d, 0, 0, d, 0, 0);
        N = Math.round(clamp((L * H) / 13000, 30, 130));
      }
      const lien = Math.min(160, L * 0.28), P: [number, number][] = [];
      k.clearRect(0, 0, L, H);
      k.lineWidth = 0.8;
      for (let i = 0; i < N; i++) {
        const x = rebond(alea(i, 71) * L * 2 + (alea(i, 72) - 0.5) * 24 * t, L);
        const y = rebond(alea(i, 73) * H * 2 + (alea(i, 74) - 0.5) * 24 * t, H);
        for (const [a, b] of P) {
          const q = Math.hypot(a - x, b - y);
          if (q < lien) {
            k.strokeStyle = `rgba(201,168,76,${(1 - q / lien) * 0.34})`;
            k.beginPath();
            k.moveTo(a, b);
            k.lineTo(x, y);
            k.stroke();
          }
        }
        P.push([x, y]);
        k.fillStyle = i % 6 ? "rgba(217,183,90,.62)" : "rgba(255,246,218,.85)";
        k.beginPath();
        k.arc(x, y, i % 6 ? 1.5 : 1.9, 0, TAU);
        k.fill();
      }
    };

    const tour = (n: number) => {
      if (joueRef.current) {
        t += Math.min(0.1, (n - avant) / 1000);
        dessine();
      }
      avant = n;
      id = requestAnimationFrame(tour);
    };
    const taille = () => dessine(); // redimensionner efface la toile, même en pause
    addEventListener("resize", taille);
    if (reduit) dessine();
    else id = requestAnimationFrame(tour);
    return () => {
      cancelAnimationFrame(id);
      removeEventListener("resize", taille);
    };
  }, []);

  return (
    <>
      <canvas ref={toile} className="ciel" aria-hidden="true" />
      {!calme && (
        <button
          type="button"
          onClick={() => setJoue((j) => !j)}
          className="min-h-[44px] text-[15px] text-gr-2 underline decoration-white/35 underline-offset-[5px] hover:text-white"
        >
          {joue ? pause : reprise}
        </button>
      )}
    </>
  );
}
