'use client';

import { useRef } from 'react';
import dynamic from 'next/dynamic';
import { motion, useInView } from 'framer-motion';

// Dynamically import TechCanvas3D — Three.js requires browser APIs (no SSR)
const TechCanvas3D = dynamic(() => import('./TechCanvas3D'), {
  ssr: false,
  loading: () => (
    <div
      className="col-span-12 relative flex items-center justify-center"
      style={{
        minHeight: 380,
        background: 'rgba(255,255,255,0.025)',
        border: '1px solid rgba(255,255,255,0.07)',
        borderRadius: '16px',
      }}
    >
      <div className="flex flex-col items-center gap-3">
        <div className="w-7 h-7 border-2 border-purple-500/30 border-t-purple-400 rounded-full animate-spin" />
        <span className="font-mono text-[10px] text-slate-600 uppercase tracking-widest">
          Initialising planets…
        </span>
      </div>
    </div>
  ),
});
import {
  IconBrandReact,
  IconBrandPython,
  IconDatabase,
  IconDeviceMobile,
  IconServer,
  IconSchema,
  IconBolt,
  IconLayersSubtract,
} from '@tabler/icons-react';

// ── Tech pill sub-component ──────────────────────────────────────────────────
function TechPill({
  label,
  color, // Kept in signature so existing usages don't break
}: {
  label: string;
  color?: string;
}) {
  return (
    <span className="inline-flex items-center px-2.5 py-1 rounded md:rounded-md font-mono text-[10px] tracking-[0.08em] font-bold uppercase text-zinc-400 bg-white/[0.03] border border-white/10 transition-all duration-300 ease-out group-hover:text-white group-hover:border-cyan-400/50 group-hover:shadow-[0_0_15px_rgba(34,211,238,0.3)]">
      {label}
    </span>
  );
}

// ── Floating icon decoration ─────────────────────────────────────────────────
function FloatingIcon({
  icon: Icon,
  delay = 0,
  color,
}: {
  icon: React.ElementType;
  delay?: number;
  color: string;
}) {
  return (
    <motion.div
      animate={{ y: [0, -8, 0] }}
      transition={{ duration: 4, repeat: Infinity, delay, ease: 'easeInOut' }}
      className="absolute opacity-10"
      style={{ color }}
    >
      <Icon size={120} strokeWidth={0.5} />
    </motion.div>
  );
}

// ── Card component ──────────────────────────────────────────────────────────
interface BentoCardProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  glowColor?: 'purple' | 'blue' | 'cyan';
}

function BentoCard({
  children,
  className = '',
  delay = 0,
  glowColor = 'purple',
}: BentoCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={`group bg-zinc-900/40 border border-white/[0.05] transition-all duration-300 ease-out hover:scale-[1.02] hover:-translate-y-2 hover:shadow-[0_30px_60px_-15px_rgba(0,0,0,0.8)] hover:bg-purple-900/10 glass-card glass-card-${glowColor === 'blue' ? 'blue' : glowColor === 'cyan' ? 'cyan' : ''} bento-glow-border relative overflow-hidden p-6 lg:p-8 ${className}`}
    >
      {children}
    </motion.div>
  );
}

// ── Main BentoGrid ──────────────────────────────────────────────────────────
export default function BentoGrid() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="stack" ref={ref} className="relative py-24 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <div className="section-tag mb-4">02 — Tech Arsenal</div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-100 tracking-tight">
            The Stack That Ships
          </h2>
          <p className="mt-3 text-slate-500 text-sm max-w-md">
            Every tool chosen with intent. Every layer optimized for scale.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div
          className="grid gap-4"
          style={{
            gridTemplateColumns: 'repeat(12, 1fr)',
            gridAutoRows: 'minmax(180px, auto)',
          }}
        >
          {/* ── Card 1: Mobile Frontend (large — spans 7 cols, 2 rows) ── */}
          <BentoCard
            className="col-span-12 lg:col-span-7 row-span-2"
            delay={0}
            glowColor="blue"
          >
            {/* Floating decorative icon */}
            <div className="absolute -right-8 -bottom-8 opacity-[0.06]">
              <IconBrandReact size={200} strokeWidth={0.5} color="#3b82f6" />
            </div>

            <div className="relative z-10 h-full flex flex-col">
              {/* Card header */}
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-blue-500/15 border border-blue-500/25">
                    <IconDeviceMobile size={22} className="text-blue-400" />
                  </div>
                  <div>
                    <p className="font-mono text-[10px] text-slate-500 uppercase tracking-widest">
                      Mobile Frontend
                    </p>
                    <h3 className="text-white font-bold text-lg leading-tight">
                      React Native Core
                    </h3>
                  </div>
                </div>
                <span className="font-mono text-[10px] text-blue-400/60 tracking-wider hidden sm:block">
                  01
                </span>
              </div>

              {/* Tech pills */}
              <div className="flex flex-wrap gap-2 mb-6">
                <TechPill label="React Native" color="blue" />
                <TechPill label="Expo" color="cyan" />
                <TechPill label="TypeScript" color="blue" />
                <TechPill label="Figma" color="purple" />
                <TechPill label="React Navigation" color="blue" />
                <TechPill label="Redux Toolkit" color="purple" />
              </div>

              {/* Description */}
              <p className="text-slate-400 text-sm leading-relaxed mb-auto">
                Pixel-perfect mobile interfaces prototyped in Figma, then
                engineered in React Native with Expo for cross-platform
                consistency. Smooth 60fps animations, native gesture handling,
                and adaptive layouts that feel native on both iOS and Android.
              </p>

              {/* Skill indicators */}
              <div className="mt-6 space-y-3">
                {[
                  { label: 'React Native', pct: 92, color: '#3b82f6' },
                  { label: 'Expo & EAS', pct: 85, color: '#06b6d4' },
                  { label: 'Figma Prototyping', pct: 80, color: '#a855f7' },
                ].map((skill) => (
                  <div key={skill.label} className="space-y-1">
                    <div className="flex justify-between items-center">
                      <span className="font-mono text-[10px] text-slate-500 uppercase tracking-wider transition-colors duration-500 ease-out group-hover:text-slate-400">
                        {skill.label}
                      </span>
                      <span
                        className="font-mono text-[10px] transition-all duration-500 ease-out opacity-80 group-hover:opacity-100 group-hover:drop-shadow-[0_0_4px_rgba(255,255,255,0.4)]"
                        style={{ color: skill.color }}
                      >
                        {skill.pct}%
                      </span>
                    </div>
                    <div className="h-px bg-white/5 rounded-full overflow-hidden transition-colors duration-500 ease-out group-hover:bg-white/10">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.pct}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.5, ease: 'easeOut' }}
                        className="h-full rounded-full transition-all duration-500 ease-out opacity-85 group-hover:opacity-100"
                        style={{ background: skill.color, boxShadow: `0 0 10px ${skill.color}50` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </BentoCard>

          {/* ── Card 2: Backend Core (spans 5 cols, 1 row) ── */}
          <BentoCard
            className="col-span-12 sm:col-span-6 lg:col-span-5 row-span-1"
            delay={0.1}
            glowColor="purple"
          >
            <div className="absolute -right-6 -top-6 opacity-[0.06]">
              <IconBrandPython size={120} strokeWidth={0.5} color="#a855f7" />
            </div>
            <div className="relative z-10 h-full flex flex-col">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2.5 rounded-xl bg-purple-500/15 border border-purple-500/25">
                  <IconServer size={20} className="text-purple-400" />
                </div>
                <div>
                  <p className="font-mono text-[10px] text-slate-500 uppercase tracking-widest">
                    Backend Core
                  </p>
                  <h3 className="text-white font-bold text-base leading-tight">
                    FastAPI + Python
                  </h3>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5 mb-4">
                <TechPill label="FastAPI" color="purple" />
                <TechPill label="Python" color="purple" />
                <TechPill label="Pydantic" color="blue" />
                <TechPill label="JWT Auth" color="green" />
                <TechPill label="Docker" color="cyan" />
              </div>

              <p className="text-slate-400 text-xs leading-relaxed mt-auto">
                Blazing-fast REST APIs with automatic OpenAPI docs, async
                endpoints, and type-safe request validation via Pydantic.
              </p>

              <div className="mt-3 flex items-center gap-2 font-mono text-[10px] text-green-400">
                <IconBolt size={12} />
                <span>Sub-10ms avg response time</span>
              </div>
            </div>
          </BentoCard>

          {/* ── Card 3: Database Architecture (spans 5 cols, 1 row) ── */}
          <BentoCard
            className="col-span-12 sm:col-span-6 lg:col-span-5 row-span-1"
            delay={0.2}
            glowColor="cyan"
          >
            <div className="absolute -right-6 -bottom-6 opacity-[0.06]">
              <IconDatabase size={120} strokeWidth={0.5} color="#06b6d4" />
            </div>
            <div className="relative z-10 h-full flex flex-col">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2.5 rounded-xl bg-cyan-500/15 border border-cyan-500/25">
                  <IconDatabase size={20} className="text-cyan-400" />
                </div>
                <div>
                  <p className="font-mono text-[10px] text-slate-500 uppercase tracking-widest">
                    Data Layer
                  </p>
                  <h3 className="text-white font-bold text-base leading-tight">
                    Database Architecture
                  </h3>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5 mb-4">
                <TechPill label="PostgreSQL" color="cyan" />
                <TechPill label="MySQL" color="cyan" />
                <TechPill label="SQLAlchemy" color="orange" />
                <TechPill label="Alembic" color="orange" />
                <TechPill label="Redis" color="orange" />
              </div>

              <p className="text-slate-400 text-xs leading-relaxed mt-auto">
                Robust relational database schemas — normalized designs,
                indexed queries, and migration-driven development.
              </p>

              <div className="mt-3 flex items-center gap-2 font-mono text-[10px] text-cyan-400">
                <IconLayersSubtract size={12} />
                <span>Advanced SQL · Indexing · Migrations</span>
              </div>
            </div>
          </BentoCard>

          {/* ── Card 4: 3D Floating Tech Canvas ── */}
          <TechCanvas3D />
        </div>
      </div>
    </section>
  );
}
