'use client';

import { useEffect, useRef } from 'react';

type Particle = { x: number; y: number; vx: number; vy: number; r: number; depth: number; phase: number };
type Ripple = { x: number; y: number; born: number };
const TAU = Math.PI * 2;
const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));
const lerp = (from: number, to: number, amount: number) => from + (to - from) * amount;
function random(seed: number) { let value = seed; return () => { value = (value * 1664525 + 1013904223) >>> 0; return value / 4294967296; }; }

export default function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current; if (!canvas) return;
    const context = canvas.getContext('2d'); if (!context) return;
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    let width = 0, height = 0, frame = 0, scroll = 0, lastTime = 0, nextStreak = 3600;
    const pointer = { x: -1000, y: -1000, targetX: -1000, targetY: -1000, energy: 0 };
    const particles: Particle[] = [], ripples: Ripple[] = [], rng = random(82941);
    const count = () => Math.round(clamp(width * height / 28000, 22, 54));
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5); width = window.innerWidth; height = window.innerHeight;
      canvas.width = Math.round(width * dpr); canvas.height = Math.round(height * dpr); canvas.style.width = `${width}px`; canvas.style.height = `${height}px`; context.setTransform(dpr, 0, 0, dpr, 0, 0);
      particles.length = 0;
      for (let index = 0; index < count(); index += 1) { const depth = rng() * .8 + .2; particles.push({ x: rng() * width, y: rng() * height, vx: (rng() - .5) * .12, vy: (rng() - .5) * .12, r: rng() * 1.7 + .5, depth, phase: rng() * TAU }); }
    };
    const move = (event: PointerEvent) => { pointer.targetX = event.clientX; pointer.targetY = event.clientY; pointer.energy = Math.min(1, pointer.energy + .18); };
    const leave = () => { pointer.targetX = -1000; pointer.targetY = -1000; };
    const click = (event: PointerEvent) => { if (!media.matches) { ripples.push({ x: event.clientX, y: event.clientY, born: performance.now() }); if (ripples.length > 5) ripples.shift(); } };
    const onScroll = () => { scroll = window.scrollY / Math.max(1, document.documentElement.scrollHeight - window.innerHeight); };

    const draw = (time: number) => {
      const delta = Math.min(40, time - (lastTime || time)); lastTime = time; const motion = media.matches ? 0 : delta / 16.67;
      pointer.x = lerp(pointer.x, pointer.targetX, motion * .045); pointer.y = lerp(pointer.y, pointer.targetY, motion * .045); pointer.energy *= Math.pow(.91, motion); context.clearRect(0, 0, width, height);
      const cursorVisible = pointer.x > -500, px = pointer.x, py = pointer.y - scroll * 26, radius = 110 + pointer.energy * 95;
      const light = context.createRadialGradient(px, py, 0, px, py, radius); light.addColorStop(0, `rgba(200,90,46,${.055 + pointer.energy * .045})`); light.addColorStop(.45, 'rgba(65,100,122,.018)'); light.addColorStop(1, 'rgba(200,90,46,0)'); context.fillStyle = light; context.fillRect(px - radius, py - radius, radius * 2, radius * 2);
      context.lineWidth = .65;
      for (let index = 0; index < particles.length; index += 1) { const particle = particles[index];
        if (!media.matches) { const dx = px - particle.x, dy = py - particle.y, distance = Math.hypot(dx, dy); if (cursorVisible && distance < 220 && distance > 0) { const force = (1 - distance / 220) * .018 * motion; particle.vx += dx / distance * force; particle.vy += dy / distance * force; } particle.vx = particle.vx * .992 + Math.sin(time * .00025 + particle.phase) * .0008; particle.vy = particle.vy * .992 + Math.cos(time * .00022 + particle.phase) * .0008; particle.x += particle.vx * motion; particle.y += particle.vy * motion; }
        if (particle.x < -20) particle.x = width + 20; if (particle.x > width + 20) particle.x = -20; if (particle.y < -20) particle.y = height + 20; if (particle.y > height + 20) particle.y = -20;
        const twinkle = .16 + (Math.sin(time * .0012 + particle.phase) + 1) * .08; context.fillStyle = `rgba(65,100,122,${twinkle * particle.depth})`; context.beginPath(); context.arc(particle.x, particle.y, particle.r, 0, TAU); context.fill();
        for (let next = index + 1; next < particles.length; next += 1) { const other = particles[next], distance = Math.hypot(particle.x - other.x, particle.y - other.y); if (distance < 118) { context.strokeStyle = `rgba(65,100,122,${(1 - distance / 118) * .055})`; context.beginPath(); context.moveTo(particle.x, particle.y); context.lineTo(other.x, other.y); context.stroke(); } }
      }
      for (let index = ripples.length - 1; index >= 0; index -= 1) {
        const ripple = ripples[index];
        const age = Math.max(0, (time - ripple.born) / 1100);
        if (age > 1) { ripples.splice(index, 1); continue; }
        context.strokeStyle = `rgba(200,90,46,${(1 - age) * .22})`;
        context.lineWidth = 1 - age * .6;
        context.beginPath();
        context.arc(ripple.x, ripple.y, age * 170, 0, TAU);
        context.stroke();
      }
      if (!media.matches && time > nextStreak) { nextStreak = time + 5200 + rng() * 4200; const y = height * (.2 + rng() * .6), gradient = context.createLinearGradient(0, y, width, y - 100); gradient.addColorStop(0, 'rgba(200,90,46,0)'); gradient.addColorStop(.48, 'rgba(200,90,46,.3)'); gradient.addColorStop(1, 'rgba(65,100,122,0)'); context.strokeStyle = gradient; context.lineWidth = 1.2; context.beginPath(); context.moveTo(0, y + 35); context.quadraticCurveTo(width * .5, y - 30, width, y - 70); context.stroke(); }
      frame = requestAnimationFrame(draw);
    };
    resize(); onScroll(); window.addEventListener('resize', resize); window.addEventListener('scroll', onScroll, { passive: true }); window.addEventListener('pointermove', move, { passive: true }); window.addEventListener('pointerleave', leave); window.addEventListener('pointerdown', click, { passive: true }); frame = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(frame); window.removeEventListener('resize', resize); window.removeEventListener('scroll', onScroll); window.removeEventListener('pointermove', move); window.removeEventListener('pointerleave', leave); window.removeEventListener('pointerdown', click); };
  }, []);
  return <canvas ref={canvasRef} className="atmosphere-canvas" aria-hidden="true" />;
}
