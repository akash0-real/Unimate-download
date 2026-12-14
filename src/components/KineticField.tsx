import { useEffect, useRef } from 'react';

interface KineticFieldProps {
  paused: boolean;
}

interface Particle {
  x: number;
  y: number;
  homeX: number;
  homeY: number;
  vx: number;
  vy: number;
  size: number;
  angle: number;
  spin: number;
  phase: number;
  kind: 'dot' | 'dash' | 'ring';
  colorIndex: number;
}

export function KineticField({ paused }: KineticFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const styles = getComputedStyle(document.documentElement);
    const palette = [
      styles.getPropertyValue('--ink').trim() || '#141413',
      styles.getPropertyValue('--sage-pill').trim() || '#9ab8bc',
      styles.getPropertyValue('--terracotta').trim() || '#d97757',
      styles.getPropertyValue('--ink-subtle').trim() || '#999288',
    ];

    let width = 0;
    let height = 0;
    let dpr = 1;
    let particles: Particle[] = [];
    const pointer = { x: -9999, y: -9999, active: false };

    const buildParticles = () => {
      const count = Math.max(36, Math.min(72, Math.floor((width * height) / 18000)));
      const next: Particle[] = [];
      for (let i = 0; i < count; i += 1) {
        // Keep the center headline corridor airy by biasing particles around an orbital ring
        const theta = (i / count) * Math.PI * 2 + (i % 5) * 0.17;
        const ringFactor = 0.32 + ((i * 37) % 100) / 150;
        const rx = width * 0.46 * ringFactor;
        const ry = height * 0.44 * ringFactor;
        const hx = width * 0.5 + Math.cos(theta) * rx;
        const hy = height * 0.5 + Math.sin(theta) * ry;
        const kinds: Particle['kind'][] = ['dot', 'dash', 'ring'];
        next.push({
          x: hx,
          y: hy,
          homeX: hx,
          homeY: hy,
          vx: 0,
          vy: 0,
          size: 3 + (i % 4) * 1.4,
          angle: theta,
          spin: ((i % 2 === 0 ? 1 : -1) * (0.004 + (i % 5) * 0.0015)),
          phase: i * 0.7,
          kind: kinds[i % kinds.length],
          colorIndex: i % palette.length,
        });
      }
      particles = next;
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildParticles();
    };

    const drawFrame = (time: number, animate: boolean) => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        if (animate) {
          const driftX = Math.cos(time * 0.00055 + p.phase) * 14;
          const driftY = Math.sin(time * 0.0007 + p.phase) * 10;
          const targetX = p.homeX + driftX;
          const targetY = p.homeY + driftY;

          p.vx += (targetX - p.x) * 0.032;
          p.vy += (targetY - p.y) * 0.032;

          if (pointer.active) {
            const dx = p.x - pointer.x;
            const dy = p.y - pointer.y;
            const distSq = dx * dx + dy * dy;
            const radius = 150;
            if (distSq > 0.1 && distSq < radius * radius) {
              const dist = Math.sqrt(distSq);
              const force = ((radius - dist) / radius) * 2.6;
              p.vx += (dx / dist) * force;
              p.vy += (dy / dist) * force;
            }
          }

          p.vx *= 0.86;
          p.vy *= 0.86;
          p.x += p.vx;
          p.y += p.vy;
          p.angle += p.spin;
        }

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);
        ctx.globalAlpha = p.colorIndex === 0 ? 0.24 : 0.62;
        ctx.fillStyle = palette[p.colorIndex];
        ctx.strokeStyle = palette[p.colorIndex];
        ctx.lineWidth = 1.75;

        if (p.kind === 'dot') {
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.65, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.kind === 'ring') {
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.9, 0, Math.PI * 2);
          ctx.stroke();
        } else {
          ctx.beginPath();
          ctx.roundRect(-p.size * 1.15, -p.size * 0.35, p.size * 2.3, p.size * 0.7, p.size);
          ctx.fill();
        }
        ctx.restore();
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active =
        pointer.x >= 0 && pointer.x <= rect.width && pointer.y >= 0 && pointer.y <= rect.height;
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerleave', onPointerLeave);

    let rafId = 0;
    const shouldAnimate = !paused && !reducedMotion;

    if (shouldAnimate) {
      const tick = (now: number) => {
        drawFrame(now, true);
        rafId = window.requestAnimationFrame(tick);
      };
      rafId = window.requestAnimationFrame(tick);
    } else {
      drawFrame(0, false);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerleave', onPointerLeave);
    };
  }, [paused]);

  return <canvas ref={canvasRef} className="hero__canvas" aria-hidden="true" />;
}
