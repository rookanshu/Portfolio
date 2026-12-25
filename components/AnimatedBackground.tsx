'use client';

import { useEffect, useRef } from 'react';

type Particle = { x: number; y: number; vx: number; vy: number; r: number; depth: number; phase: number };
type Ripple = { x: number; y: number; born: number };
const TAU = Math.PI * 2;
const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));
const lerp = (from: number, to: number, amount: number) => from + (to - from) * amount;
function random(seed: number) {
  let value = seed;
  return () => {
    value = (value * 1664525 + 1013904223) >>> 0;
    return value / 4294967296;
  };
}

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.trim().replace('#', '');
  if (clean.length !== 6) return [199, 96, 58];
  const n = parseInt(clean, 16);
  if (Number.isNaN(n)) return [199, 96, 58];
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

export default function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext('2d');
    if (!context) return;

    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    let width = 0,
      height = 0,
      frame = 0,
      scroll = 0,
      lastTime = 0,
      nextStreak = 3400;
    const pointer = { x: -1000, y: -1000, targetX: -1000, targetY: -1000, energy: 0 };
    const particles: Particle[] = [],
      ripples: Ripple[] = [],
      rng = random(82941);

    let palette = {
      dark: false,
      accent: [199, 96, 58] as [number, number, number],
      node: [65, 100, 122] as [number, number, number],
    };

    const syncPalette = () => {
      const root = document.documentElement;
      const theme = root.getAttribute('data-theme') || 'paper';
      const dark = theme === 'blueprint' || theme === 'phosphor';
      const styles = getComputedStyle(root);
      const accentHex = styles.getPropertyValue('--accent');
      const blueHex = styles.getPropertyValue('--blue');
      palette = {
        dark,
        accent: hexToRgb(accentHex || '#c7603a'),
        node: dark
          ? hexToRgb(blueHex || (theme === 'phosphor' ? '#5c9979' : '#6d95b5'))
          : hexToRgb(blueHex || '#516a7d'),
      };
    };

    const observer = new MutationObserver(syncPalette);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme', 'data-accent'],
    });
    syncPalette();

    const count = () => Math.round(clamp((width * height) / 26000, 24, 58));
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      particles.length = 0;
      for (let index = 0; index < count(); index += 1) {
        const depth = rng() * 0.8 + 0.2;
        particles.push({
          x: rng() * width,
          y: rng() * height,
          vx: (rng() - 0.5) * 0.14,
          vy: (rng() - 0.5) * 0.14,
          r: rng() * 1.7 + 0.6,
          depth,
          phase: rng() * TAU,
        });
      }
    };

    const move = (event: PointerEvent) => {
      pointer.targetX = event.clientX;
      pointer.targetY = event.clientY;
      pointer.energy = Math.min(1, pointer.energy + 0.18);
    };
    const leave = () => {
      pointer.targetX = -1000;
      pointer.targetY = -1000;
    };
    const click = (event: PointerEvent) => {
      if (!media.matches && document.documentElement.getAttribute('data-atmosphere') !== 'off') {
        ripples.push({ x: event.clientX, y: event.clientY, born: performance.now() });
        if (ripples.length > 5) ripples.shift();
      }
    };
    const onScroll = () => {
      scroll = window.scrollY / Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    };

    const draw = (time: number) => {
      if (document.documentElement.getAttribute('data-atmosphere') === 'off') {
        context.clearRect(0, 0, width, height);
        frame = requestAnimationFrame(draw);
        return;
      }

      const [ar, ag, ab] = palette.accent;
      const [nr, ng, nb] = palette.node;
      const alphaBoost = palette.dark ? 1.45 : 1;

      const delta = Math.min(40, time - (lastTime || time));
      lastTime = time;
      const motion = media.matches ? 0 : delta / 16.67;
      pointer.x = lerp(pointer.x, pointer.targetX, motion * 0.05);
      pointer.y = lerp(pointer.y, pointer.targetY, motion * 0.05);
      pointer.energy *= Math.pow(0.91, motion);
      context.clearRect(0, 0, width, height);

      const cursorVisible = pointer.x > -500;
      const px = pointer.x;
      const py = pointer.y - scroll * 24;
      const radius = 120 + pointer.energy * 105;
      const light = context.createRadialGradient(px, py, 0, px, py, radius);
      light.addColorStop(0, `rgba(${ar},${ag},${ab},${(0.065 + pointer.energy * 0.055) * alphaBoost})`);
      light.addColorStop(0.45, `rgba(${nr},${ng},${nb},${0.022 * alphaBoost})`);
      light.addColorStop(1, `rgba(${ar},${ag},${ab},0)`);
      context.fillStyle = light;
      context.fillRect(px - radius, py - radius, radius * 2, radius * 2);

      context.lineWidth = 0.7;
      for (let index = 0; index < particles.length; index += 1) {
        const particle = particles[index];
        if (!media.matches) {
          const dx = px - particle.x;
          const dy = py - particle.y;
          const distance = Math.hypot(dx, dy);
          if (cursorVisible && distance < 220 && distance > 0) {
            const force = (1 - distance / 220) * 0.018 * motion;
            particle.vx += (dx / distance) * force;
            particle.vy += (dy / distance) * force;
          }
          particle.vx = particle.vx * 0.992 + Math.sin(time * 0.00025 + particle.phase) * 0.0008;
          particle.vy = particle.vy * 0.992 + Math.cos(time * 0.00022 + particle.phase) * 0.0008;
          particle.x += particle.vx * motion;
          particle.y += particle.vy * motion;
        }
        if (particle.x < -20) particle.x = width + 20;
        if (particle.x > width + 20) particle.x = -20;
        if (particle.y < -20) particle.y = height + 20;
        if (particle.y > height + 20) particle.y = -20;

        const twinkle = (0.18 + (Math.sin(time * 0.0012 + particle.phase) + 1) * 0.09) * alphaBoost;
        context.fillStyle = `rgba(${nr},${ng},${nb},${twinkle * particle.depth})`;
        context.beginPath();
        context.arc(particle.x, particle.y, particle.r, 0, TAU);
        context.fill();

        for (let next = index + 1; next < particles.length; next += 1) {
          const other = particles[next];
          const distance = Math.hypot(particle.x - other.x, particle.y - other.y);
          if (distance < 124) {
            context.strokeStyle = `rgba(${nr},${ng},${nb},${(1 - distance / 124) * 0.075 * alphaBoost})`;
            context.beginPath();
            context.moveTo(particle.x, particle.y);
            context.lineTo(other.x, other.y);
            context.stroke();
          }
        }
      }

      for (let index = ripples.length - 1; index >= 0; index -= 1) {
        const ripple = ripples[index];
        const age = Math.max(0, (time - ripple.born) / 1100);
        if (age > 1) {
          ripples.splice(index, 1);
          continue;
        }
        context.strokeStyle = `rgba(${ar},${ag},${ab},${(1 - age) * 0.28 * alphaBoost})`;
        context.lineWidth = 1.1 - age * 0.65;
        context.beginPath();
        context.arc(ripple.x, ripple.y, age * 185, 0, TAU);
        context.stroke();
      }

      if (!media.matches && time > nextStreak) {
        nextStreak = time + 4800 + rng() * 3800;
        const y = height * (0.2 + rng() * 0.6);
        const gradient = context.createLinearGradient(0, y, width, y - 100);
        gradient.addColorStop(0, `rgba(${ar},${ag},${ab},0)`);
        gradient.addColorStop(0.48, `rgba(${ar},${ag},${ab},${0.32 * alphaBoost})`);
        gradient.addColorStop(1, `rgba(${nr},${ng},${nb},0)`);
        context.strokeStyle = gradient;
        context.lineWidth = 1.2;
        context.beginPath();
        context.moveTo(0, y + 35);
        context.quadraticCurveTo(width * 0.5, y - 30, width, y - 70);
        context.stroke();
      }

      frame = requestAnimationFrame(draw);
    };

    resize();
    onScroll();
    window.addEventListener('resize', resize);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('pointerleave', leave);
    window.addEventListener('pointerdown', click, { passive: true });
    frame = requestAnimationFrame(draw);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerleave', leave);
      window.removeEventListener('pointerdown', click);
    };
  }, []);

  return <canvas ref={canvasRef} className="atmosphere-canvas" aria-hidden="true" />;
}
