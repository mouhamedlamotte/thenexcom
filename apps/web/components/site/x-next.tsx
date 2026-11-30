"use client";

import { useEffect, useRef } from "react";
import { monterX } from "./x-3d";

/** Durées (s) du cycle : le « next » d'abord et longtemps, le x ensuite. */
const EN_NEXT = 4;
const CYCLE = 6;

/**
 * Le x de l'appel final : la même pièce que celui du héros, sans fond ni halo. Il arrive en « >> » (next)
 * et fonce, repasse un instant en x, et reste en « >> » tant qu'on vise les boutons.
 * prefers-reduced-motion : « >> » immobile. Sans WebGL : rien.
 */
export function XNext({ next }: { next: boolean }) {
  const toile = useRef<HTMLCanvasElement>(null);
  const vise = useRef(next);

  useEffect(() => {
    vise.current = next;
  }, [next]);

  useEffect(() => {
    const canvas = toile.current;
    if (!canvas) return;
    const reduit = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let arrete = false;
    let raf = 0;
    let nettoyer = () => {};

    const monter = async () => {
      let THREE: typeof import("three");
      let renderer: import("three").WebGLRenderer;
      try {
        THREE = await import("three");
        if (arrete) return;
        renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
      } catch {
        canvas.style.display = "none";
        return;
      }
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
      camera.position.set(0, 0, 14);
      const { logo, cg, cd, suiveuse, gG, gD } = monterX(THREE, renderer, scene);

      const souris = { x: 0, y: 0, cx: 0, cy: 0 };
      const bouger = (e: PointerEvent) => {
        souris.cx = (e.clientX / window.innerWidth) * 2 - 1;
        souris.cy = -((e.clientY / window.innerHeight) * 2 - 1);
      };
      let u = 1;
      let debut = 0;
      let visible = false;
      const image = (now: number) => {
        raf = 0;
        if (!visible || arrete) return;
        if (!debut) debut = now;
        const t = (now - debut) / 1000;
        const a = reduit || t >= 0.6 ? 1 : 1 - Math.pow(2, (-10 * t) / 0.6);
        const enNext = reduit || vise.current || t % CYCLE < EN_NEXT;
        u += ((enNext ? 1 : 0) - u) * 0.11;
        souris.x += (souris.cx - souris.x) * 0.06;
        souris.y += (souris.cy - souris.y) * 0.06;
        const fonce = reduit ? 0 : Math.max(0, Math.sin(t * 4.5)) * 0.45 * u;
        cg.position.set(gG.cx - (1 - a) * 0.9 - 0.25 * u, 0, 0);
        cd.position.set(gD.cx + (1 - a) * 0.9 - 0.5 * u, 0, 0);
        cg.rotation.y = -(1 - a) * 1.4;
        cd.rotation.y = (1 - a) * 1.4 + Math.PI * u;
        logo.position.set(fonce, reduit ? 0 : Math.sin(t * 0.9) * 0.07, 0);
        logo.rotation.y += (-0.3 + souris.x * 0.35 - logo.rotation.y) * (reduit ? 1 : 0.07);
        logo.rotation.x += (-souris.y * 0.2 - logo.rotation.x) * 0.07;
        suiveuse.position.set(souris.x * 6, souris.y * 3.5, 5);
        renderer.render(scene, camera);
        raf = requestAnimationFrame(image);
      };
      const tailler = () => {
        const r = canvas.getBoundingClientRect();
        renderer.setSize(r.width, r.height, false);
        camera.aspect = r.width / r.height;
        camera.updateProjectionMatrix();
      };
      const io = new IntersectionObserver(
        ([e]) => {
          visible = !!e?.isIntersecting;
          if (visible && !raf) raf = requestAnimationFrame(image);
        },
        { threshold: 0.15 },
      );
      tailler();
      io.observe(canvas);
      window.addEventListener("resize", tailler);
      if (!reduit) window.addEventListener("pointermove", bouger, { passive: true });
      nettoyer = () => {
        io.disconnect();
        window.removeEventListener("resize", tailler);
        window.removeEventListener("pointermove", bouger);
        renderer.dispose();
      };
    };
    void monter();

    return () => {
      arrete = true;
      cancelAnimationFrame(raf);
      nettoyer();
    };
  }, []);

  return (
    <div className="xnext" aria-hidden>
      <canvas ref={toile} />
    </div>
  );
}
