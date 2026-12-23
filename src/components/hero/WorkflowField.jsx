import { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

/**
 * Decorative 3D texture behind the hero: an abstract automation workflow
 * (columns of nodes joined by wires, with small pulses travelling along them).
 * Points live in 3D, are rotated slightly by the pointer, then projected to 2D.
 *
 * Kept cheap on purpose:
 *  - plain canvas 2D, no 3D library to download
 *  - phones / low-core devices get a smaller graph, 1x resolution and 30 fps
 *  - stops completely when off-screen or when the tab is hidden
 *  - prefers-reduced-motion: draws one still frame and never animates
 */
const FULL = { columns: 9, rows: 6, dpr: 1.5, fps: 60, pulses: 14 };
const LITE = { columns: 5, rows: 5, dpr: 1, fps: 30, pulses: 5 };

/** Small seeded random generator, so the layout is the same on every visit. */
function seeded(seed) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
}

function buildGraph({ columns, rows, pulses }) {
  const rand = seeded(47);
  const nodes = [];
  const edges = [];
  for (let c = 0; c < columns; c++) {
    for (let r = 0; r < rows; r++) {
      nodes.push({
        x: (c / (columns - 1) - 0.5) * 2.5 + (rand() - 0.5) * 0.2,
        y: (r / (rows - 1) - 0.5) * 1.8 + (rand() - 0.5) * 0.22,
        z: (rand() - 0.5) * 1.3,
      });
      if (c === 0) continue;
      // Each node takes input from one or two nodes in the previous column.
      const prev = (row) => (c - 1) * rows + Math.min(rows - 1, Math.max(0, row));
      const here = c * rows + r;
      edges.push([prev(r + Math.round((rand() - 0.5) * 2)), here]);
      if (rand() > 0.65) edges.push([prev(r + (rand() > 0.5 ? 1 : -1)), here]);
    }
  }
  const travellers = Array.from({ length: pulses }, () => ({
    edge: Math.floor(rand() * edges.length),
    t: rand(),
    speed: 0.12 + rand() * 0.16, // wire-lengths per second
  }));
  return { nodes, edges, travellers };
}

export default function WorkflowField({ className = '' }) {
  const ref = useRef(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const lite = !finePointer || window.innerWidth < 1024 || (navigator.hardwareConcurrency ?? 8) <= 4;
    const quality = lite ? LITE : FULL;
    const { nodes, edges, travellers } = buildGraph(quality);
    const points = nodes.map(() => ({ x: 0, y: 0, k: 1 }));

    let width = 0;
    let height = 0;
    let frame = 0;
    let last = 0;
    let visible = true;
    const target = { x: 0, y: 0 };
    const tilt = { x: 0, y: 0 };

    // Wires are S-curves, like connections on a workflow canvas.
    const curve = (a, b, t) => {
      const mid = (a.x + b.x) / 2;
      const u = 1 - t;
      return {
        x: u * u * u * a.x + 3 * u * u * t * mid + 3 * u * t * t * mid + t * t * t * b.x,
        y: u * u * u * a.y + 3 * u * u * t * a.y + 3 * u * t * t * b.y + t * t * t * b.y,
      };
    };

    const draw = (time) => {
      const yaw = tilt.x * 0.22 + Math.sin(time * 0.00012) * 0.08;
      const pitch = tilt.y * 0.14;
      const [cy, sy, cp, sp] = [Math.cos(yaw), Math.sin(yaw), Math.cos(pitch), Math.sin(pitch)];
      nodes.forEach((n, i) => {
        const x = n.x * cy + n.z * sy;
        const z = n.z * cy - n.x * sy;
        const y = n.y * cp - z * sp;
        const k = 2.6 / (2.6 + z * cp + n.y * sp); // perspective: nearer = bigger
        points[i].x = width * (0.5 + x * k * 0.5);
        points[i].y = height * (0.5 + y * k * 0.5);
        points[i].k = k;
      });

      ctx.clearRect(0, 0, width, height);
      ctx.lineWidth = 1;
      ctx.strokeStyle = 'rgba(255, 145, 66, 0.2)';
      ctx.beginPath();
      for (const [from, to] of edges) {
        const a = points[from];
        const b = points[to];
        const mid = (a.x + b.x) / 2;
        ctx.moveTo(a.x, a.y);
        ctx.bezierCurveTo(mid, a.y, mid, b.y, b.x, b.y);
      }
      ctx.stroke();

      ctx.fillStyle = '#1b0d05';
      ctx.strokeStyle = 'rgba(255, 145, 66, 0.55)';
      ctx.beginPath();
      for (const p of points) {
        const size = 7 * p.k;
        ctx.rect(p.x - size / 2, p.y - size / 2, size, size);
      }
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#ffb36b';
      ctx.beginPath();
      for (const pulse of travellers) {
        const [from, to] = edges[pulse.edge];
        const p = curve(points[from], points[to], pulse.t);
        ctx.moveTo(p.x + 1.8, p.y);
        ctx.arc(p.x, p.y, 1.8, 0, Math.PI * 2);
      }
      ctx.fill();
    };

    const loop = (time) => {
      frame = requestAnimationFrame(loop);
      const elapsed = time - last;
      if (elapsed < 1000 / quality.fps - 2) return;
      last = time;
      const dt = Math.min(elapsed, 100) / 1000;
      tilt.x += (target.x - tilt.x) * Math.min(1, dt * 3);
      tilt.y += (target.y - tilt.y) * Math.min(1, dt * 3);
      for (const pulse of travellers) {
        pulse.t += pulse.speed * dt;
        if (pulse.t >= 1) {
          pulse.t = 0;
          pulse.edge = (pulse.edge * 7 + 3) % edges.length;
        }
      }
      draw(time);
    };

    const sync = () => {
      cancelAnimationFrame(frame);
      if (!reducedMotion && visible && !document.hidden) frame = requestAnimationFrame(loop);
    };

    const onPointerMove = (e) => {
      target.x = (e.clientX / window.innerWidth - 0.5) * 2;
      target.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const resize = new ResizeObserver(([entry]) => {
      ({ width, height } = entry.contentRect);
      const dpr = Math.min(window.devicePixelRatio || 1, quality.dpr);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw(last);
    });
    const onScreen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });

    resize.observe(canvas);
    onScreen.observe(canvas);
    document.addEventListener('visibilitychange', sync);
    if (finePointer && !reducedMotion) window.addEventListener('pointermove', onPointerMove, { passive: true });
    sync();

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      onScreen.disconnect();
      document.removeEventListener('visibilitychange', sync);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, [reducedMotion]);

  return <canvas ref={ref} aria-hidden="true" className={className} />;
}
