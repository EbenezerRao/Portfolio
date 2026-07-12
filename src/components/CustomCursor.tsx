'use client';

import { useEffect, useRef } from 'react';

const POINTS_COUNT = 30; // Increased buffer for a longer, richer trail
const MAX_THICKNESS = 8;
const MIN_THICKNESS = 1.0;
const LERP_FACTOR = 0.65;
const MAX_VELOCITY = 60; // Tuning for tension stretching

class Particle {
  x = -100;
  y = -100;

  lerp(targetX: number, targetY: number) {
    this.x += (targetX - this.x) * LERP_FACTOR;
    this.y += (targetY - this.y) * LERP_FACTOR;
  }
}

export default function CustomCursor() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: -100, y: -100 });
  const pointsRef = useRef<Particle[]>([]);

  useEffect(() => {
    // Initialize the physics buffer
    if (pointsRef.current.length === 0) {
      for (let i = 0; i < POINTS_COUNT; i++) {
        pointsRef.current.push(new Particle());
      }
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let animationFrameId: number;

    const onMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
    };

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.scale(dpr, dpr);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('resize', resize);
    resize(); 

    const render = () => {
      // Clear the canvas entirely for this frame
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      const points = pointsRef.current;
      const mouse = mouseRef.current;

      // 1. Head follows mouse
      points[0].lerp(mouse.x, mouse.y);

      // 2. Tail follows the leader
      for (let i = 1; i < POINTS_COUNT; i++) {
        points[i].lerp(points[i - 1].x, points[i - 1].y);
      }

      // Create a dynamic linear gradient spanning from the head of the trail to the tail
      const tailIndex = POINTS_COUNT - 1;
      
      // Prevent DOMException: IndexSizeError if the head and tail are at the exact same coordinate (length 0)
      const gradX1 = points[tailIndex].x + (points[0].x === points[tailIndex].x ? 0.01 : 0);
      const grad = ctx.createLinearGradient(
        points[0].x,
        points[0].y,
        gradX1,
        points[tailIndex].y
      );
      
      // Cyber-neon color spectrum
      grad.addColorStop(0, '#00ffff');    // Glowing Cyan at the tip
      grad.addColorStop(0.4, '#ff00ff');  // Vibrant Magenta in the mid-body
      grad.addColorStop(1, '#4a00e0');    // Cosmic Purple at the tail

      // Global rendering settings
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.shadowBlur = 15;
      ctx.shadowColor = '#ff00ff'; // Neon pink/violet glowing aura
      ctx.strokeStyle = grad;

      // Draw the segments with velocity-based thickness and decay opacity
      for (let i = 1; i < POINTS_COUNT; i++) {
        const pt1 = points[i - 1];
        const pt2 = points[i];

        const dx = pt1.x - pt2.x;
        const dy = pt1.y - pt2.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        // Thin out the line if it is moving fast (stretching)
        const tension = Math.min(distance / MAX_VELOCITY, 1);
        const thickness = MAX_THICKNESS - (MAX_THICKNESS - MIN_THICKNESS) * tension;

        const opacity = 1 - i / POINTS_COUNT;

        // Apply dynamic opacity per segment
        ctx.globalAlpha = opacity;
        
        ctx.beginPath();
        ctx.moveTo(pt1.x, pt1.y);
        ctx.lineTo(pt2.x, pt2.y);
        ctx.lineWidth = thickness;
        ctx.stroke();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-[9999]"
      style={{ pointerEvents: 'none' }}
    />
  );
}
