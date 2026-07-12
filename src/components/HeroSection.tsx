'use client';

import { useState, useEffect, useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { Stars, OrbitControls } from '@react-three/drei';
import { motion } from 'framer-motion';
import {
  IconArrowRight,
  IconBrandGithub,
  IconMail,
  IconChevronDown,
} from '@tabler/icons-react';
import CyberScramble from './CyberScramble';
import MagneticButton from './MagneticButton';

// ─── Headline ─────────────────────────────────────────────────────────────────
const HEADLINE = 'Code wahi jo impact kare.\nI build mobile and backend\narchitectures that scale.';

// ─── Animation variants ───────────────────────────────────────────────────────
const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15, delayChildren: 0.2 } },
};
const itemVariants = {
  hidden:   { opacity: 0, y: 40 },
  visible:  { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] } },
};

// ─── Main component ───────────────────────────────────────────────────────────
export default function HeroSection() {
  const [scrambleDone, setScrambleDone] = useState(false);
  // Suspend the WebGL canvas when the section is not visible (saves GPU)
  const [canvasActive, setCanvasActive] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setCanvasActive(entry.isIntersecting),
      { threshold: 0.05 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
    >
      {/* ── 3D parallax starfield — only mounted when hero is in view ──────────────── */}
      <div className="absolute inset-0 z-0 pointer-events-auto">
        {canvasActive && (
          <Canvas
            camera={{ position: [0, 0, 1], fov: 75 }}
            gl={{ antialias: false, alpha: true, powerPreference: 'low-power' }}
            style={{ width: '100%', height: '100%', background: 'transparent' }}
            frameloop="demand"
          >
            <Stars
              radius={100}
              depth={50}
              count={8000}
              factor={4}
              saturation={0.8}
              fade
              speed={1.5}
            />
            {/* OrbitControls: drag to spin, autoRotate requests frames via frameloop=demand */}
            <OrbitControls
              enableZoom={false}
              enablePan={false}
              enableRotate
              autoRotate
              autoRotateSpeed={0.4}
              makeDefault
            />
          </Canvas>
        )}
      </div>

      {/* ── Dark vignette overlay — keeps text readable against the stars ──── */}
      <div
        className="absolute inset-0 z-[1] pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at center, transparent 0%, #09090b 80%)' }}
        aria-hidden="true"
      />

      {/* ── Existing static accent glows (sit above vignette, below text) ─── */}
      <div className="pointer-events-none absolute inset-0 z-[2]" aria-hidden="true">
        {/* Top-right purple bloom */}
        <div className="absolute -top-40 -right-40 w-[700px] h-[700px] rounded-full bg-gradient-radial from-purple-900/20 via-purple-900/5 to-transparent" />
        {/* Bottom-left blue bloom */}
        <div className="absolute -bottom-40 -left-40 w-[600px] h-[600px] rounded-full bg-gradient-radial from-blue-900/15 via-blue-900/5 to-transparent" />
      </div>

      {/* ── Grid lines decoration ──────────────────────────────────────────── */}
      <div
        className="pointer-events-none absolute inset-0 z-[2] opacity-[0.02]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(168,85,247,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(168,85,247,0.5) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
        }}
        aria-hidden="true"
      />

      {/* ── Main content — z-10, wrapper pointer-events-none so the canvas
           underneath still receives mouse events for parallax ─────────────── */}
      <div className="relative z-10 pointer-events-none max-w-7xl mx-auto px-6 lg:px-12 pt-24 pb-20">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-4xl"
        >
          {/* Pre-label */}
          <motion.div variants={itemVariants} className="mb-6">
            <span className="section-tag">
              Full-Stack Software Engineer · Est. 2022
            </span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            variants={itemVariants}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-[1.05] tracking-tight mb-6"
            style={{ fontFamily: 'var(--font-inter)' }}
          >
            <CyberScramble
              text={HEADLINE}
              startDelay={400}
              scrambleDuration={1500}
              resolveDuration={700}
              className="whitespace-pre-wrap"
              onComplete={() => setScrambleDone(true)}
            />
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            variants={itemVariants}
            className={`text-base sm:text-lg text-slate-400 max-w-xl leading-relaxed mb-10 font-light transition-opacity duration-700 ${
              scrambleDone ? 'opacity-100' : 'opacity-0'
            }`}
          >
            Full-Stack Software Engineer specializing in{' '}
            <span className="text-blue-400 font-medium">React Native ecosystems</span>{' '}
            and high-performance{' '}
            <span className="text-purple-400 font-medium">FastAPI infrastructures</span>.
          </motion.p>

          {/* CTA Row — pointer-events-auto restores clickability on buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap items-center gap-5 pointer-events-auto"
          >
            <MagneticButton strength={35} id="view-projects-btn">
              <a href="#war-room" className="ghost-btn group">
                <span>View My Projects</span>
                <IconArrowRight
                  size={16}
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </a>
            </MagneticButton>

            <div className="flex items-center gap-4">
              <motion.a
                href="https://github.com/EbenezerRao"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-10 h-10 rounded-full border border-white/10 text-slate-400 hover:text-white hover:border-white/30 transition-all duration-200"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
                aria-label="GitHub"
              >
                <IconBrandGithub size={18} />
              </motion.a>
              <motion.a
                href="mailto:ebenezerrao3@gmail.com"
                className="flex items-center justify-center w-10 h-10 rounded-full border border-white/10 text-slate-400 hover:text-white hover:border-white/30 transition-all duration-200"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
                aria-label="Email"
              >
                <IconMail size={18} />
              </motion.a>
            </div>
          </motion.div>

          {/* Stats row */}
          <motion.div
            variants={itemVariants}
            className="mt-16 flex flex-wrap gap-8"
          >
            {[
              { value: '3+',  label: 'Years Building'   },
              { value: '10+', label: 'Projects Shipped' },
              { value: '2',   label: 'Communities Led'  },
            ].map((stat) => (
              <div key={stat.label} className="flex flex-col gap-1">
                <span
                  className="text-3xl font-black neon-text-purple"
                  style={{ fontFamily: 'var(--font-space-mono)' }}
                >
                  {stat.value}
                </span>
                <span className="text-xs text-slate-500 uppercase tracking-widest font-mono">
                  {stat.label}
                </span>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* ── Scroll indicator — pointer-events-auto so it's hoverable ─────── */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 pointer-events-none">
        <span className="font-mono text-[10px] text-slate-600 uppercase tracking-widest">
          Scroll
        </span>
        <IconChevronDown
          size={16}
          className="text-purple-500 animate-scroll-bounce"
        />
      </div>
    </section>
  );
}
