"use client";
import { useEffect, useRef } from "react";

const COUNT = 25;
const INITIAL_X = 667;
const INITIAL_Y = 400; // Bottom 1/3 (rule of thirds / Fibonacci composition)

function buildPath(base: number, x: number, y: number) {
  const pull = Math.max(0, 1 - Math.abs(base - y) / 330);
  const midY = base + (y - base) * pull * 1.3;
  return `M0 ${base}C${x - 260} ${base} ${x - 150} ${midY} ${x} ${midY}S${x + 260} ${base} 1000 ${base}`;
}

export default function Flex() {
  const svgRef = useRef<SVGSVGElement>(null);
  const downRefs = useRef<(SVGPathElement | null)[]>([]);
  const upCasingRefs = useRef<(SVGPathElement | null)[]>([]);
  const upRefs = useRef<(SVGPathElement | null)[]>([]);
  const target = useRef({ x: INITIAL_X, y: INITIAL_Y });
  const current = useRef({ x: INITIAL_X, y: INITIAL_Y });

  useEffect(() => {
    const syncToScreen = () => {
      const el = svgRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      if (r.width > 0 && r.height > 0) {
        const nextX = r.width < 640 ? 500 : 667;
        const nextY = 400;
        target.current = { x: nextX, y: nextY };
        current.current = { x: nextX, y: nextY };
        for (let i = 0; i < COUNT; i++) {
          const base = i * 25;
          const d = buildPath(base, nextX, nextY);
          const isUpward = base >= nextY;
          if (downRefs.current[i]) {
            downRefs.current[i]!.setAttribute("d", d);
            downRefs.current[i]!.style.display = isUpward ? "none" : "";
          }
          if (upCasingRefs.current[i]) {
            upCasingRefs.current[i]!.setAttribute("d", d);
            upCasingRefs.current[i]!.style.display = isUpward ? "" : "none";
          }
          if (upRefs.current[i]) {
            upRefs.current[i]!.setAttribute("d", d);
            upRefs.current[i]!.style.display = isUpward ? "" : "none";
          }
        }
      }
    };

    syncToScreen();

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    let rafId = 0;
    const tick = () => {
      const dx = target.current.x - current.current.x;
      const dy = target.current.y - current.current.y;

      if (Math.abs(dx) > 0.05 || Math.abs(dy) > 0.05) {
        current.current.x += dx * 0.12;
        current.current.y += dy * 0.12;
        const { x, y } = current.current;
        for (let i = 0; i < COUNT; i++) {
          const base = i * 25;
          const d = buildPath(base, x, y);
          const isUpward = base >= y;
          const downEl = downRefs.current[i];
          const casingEl = upCasingRefs.current[i];
          const upEl = upRefs.current[i];
          if (downEl) {
            downEl.setAttribute("d", d);
            downEl.style.display = isUpward ? "none" : "";
          }
          if (casingEl) {
            casingEl.setAttribute("d", d);
            casingEl.style.display = isUpward ? "" : "none";
          }
          if (upEl) {
            upEl.setAttribute("d", d);
            upEl.style.display = isUpward ? "" : "none";
          }
        }
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <svg
      ref={svgRef}
      className="flex-art"
      viewBox="0 0 1000 600"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        target.current.x = ((e.clientX - r.left) / r.width) * 1000;
        target.current.y = ((e.clientY - r.top) / r.height) * 600;
      }}
    >
      <g>
        {Array.from({ length: COUNT }, (_, i) => {
          const base = i * 25;
          return (
            <path
              key={`down-${i}`}
              ref={(el) => { downRefs.current[i] = el; }}
              d={buildPath(base, INITIAL_X, INITIAL_Y)}
              style={{ display: base >= INITIAL_Y ? "none" : undefined }}
            />
          );
        })}
      </g>
      <g>
        {Array.from({ length: COUNT }, (_, i) => {
          const base = i * 25;
          const d = buildPath(base, INITIAL_X, INITIAL_Y);
          const hidden = base < INITIAL_Y ? "none" : undefined;
          return (
            <g key={`up-${i}`}>
              <path
                ref={(el) => { upCasingRefs.current[i] = el; }}
                d={d}
                stroke="var(--black)"
                strokeWidth="6"
                style={{ display: hidden }}
              />
              <path
                ref={(el) => { upRefs.current[i] = el; }}
                d={d}
                style={{ display: hidden }}
              />
            </g>
          );
        })}
      </g>
    </svg>
  );
}
