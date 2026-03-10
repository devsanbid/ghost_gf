"use client";

import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  opacity: number;
  fadeSpeed: number;
  pulse: number;
  pulseSpeed: number;
}

export default function GhostParticles() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    const particles: Particle[] = [];
    const PARTICLE_COUNT = 35;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const createParticle = (): Particle => ({
      x: Math.random() * canvas.width,
      y: canvas.height + Math.random() * 100,
      size: Math.random() * 3 + 1,
      speedY: -(Math.random() * 0.4 + 0.1),
      speedX: (Math.random() - 0.5) * 0.3,
      opacity: 0,
      fadeSpeed: Math.random() * 0.005 + 0.002,
      pulse: 0,
      pulseSpeed: Math.random() * 0.02 + 0.01,
    });

    const init = () => {
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const p = createParticle();
        p.y = Math.random() * canvas.height;
        p.opacity = Math.random() * 0.4;
        particles.push(p);
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        p.x += p.speedX;
        p.y += p.speedY;
        p.pulse += p.pulseSpeed;

        // Fade in then out
        if (p.y > canvas.height * 0.7) {
          p.opacity = Math.min(p.opacity + p.fadeSpeed * 2, 0.5);
        } else if (p.y < canvas.height * 0.2) {
          p.opacity = Math.max(p.opacity - p.fadeSpeed * 3, 0);
        }

        const pulseSize = p.size + Math.sin(p.pulse) * 0.5;
        const pulseOpacity = p.opacity * (0.7 + Math.sin(p.pulse) * 0.3);

        // Glow
        const gradient = ctx.createRadialGradient(
          p.x, p.y, 0,
          p.x, p.y, pulseSize * 4
        );
        gradient.addColorStop(0, `rgba(177, 76, 255, ${pulseOpacity * 0.6})`);
        gradient.addColorStop(0.5, `rgba(177, 76, 255, ${pulseOpacity * 0.15})`);
        gradient.addColorStop(1, "rgba(177, 76, 255, 0)");

        ctx.beginPath();
        ctx.arc(p.x, p.y, pulseSize * 4, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();

        // Core
        ctx.beginPath();
        ctx.arc(p.x, p.y, pulseSize, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(220, 190, 255, ${pulseOpacity * 0.8})`;
        ctx.fill();

        // Reset if off screen
        if (p.y < -20 || p.opacity <= 0) {
          Object.assign(p, createParticle());
        }
      }

      animationId = requestAnimationFrame(draw);
    };

    resize();
    init();
    draw();

    window.addEventListener("resize", resize);

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      aria-hidden="true"
    />
  );
}
