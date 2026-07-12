'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  IconBrandReact,
  IconBrandPython,
  IconDatabase,
  IconShoppingCart,
  IconMap,
  IconArrowUpRight,
  IconSchema,
  IconX,
  IconExternalLink,
} from '@tabler/icons-react';

// ── Tag pill ─────────────────────────────────────────────────────────────────
function Tag({ label, color }: { label: string; color: string }) {
  return (
    <span
      className="inline-block px-2.5 py-0.5 rounded-sm font-mono text-[10px] uppercase tracking-wider font-bold border"
      style={{
        background: `${color}18`,
        borderColor: `${color}45`,
        color: color,
      }}
    >
      {label}
    </span>
  );
}

// ── Schema Modal ──────────────────────────────────────────────────────────────
function SchemaModal({ onClose }: { onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, y: 30, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.9, y: 30, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
        className="glass-card max-w-2xl w-full p-6 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-500 hover:text-white transition-colors"
          aria-label="Close modal"
        >
          <IconX size={18} />
        </button>

        <div className="mb-5 flex items-center gap-3">
          <div className="p-2 rounded-lg bg-purple-500/15 border border-purple-500/25">
            <IconSchema size={18} className="text-purple-400" />
          </div>
          <div>
            <p className="font-mono text-[10px] text-slate-500 uppercase tracking-widest">
              Database Schema
            </p>
            <h3 className="text-white font-bold">KaryaSetu · ERD Overview</h3>
          </div>
        </div>

        {/* Mock ERD as styled boxes */}
        <div className="bg-black/40 rounded-xl p-5 border border-white/5 font-mono text-xs overflow-x-auto">
          <pre className="text-slate-300 leading-relaxed">{`┌─────────────────┐         ┌─────────────────┐
│   👤 users      │         │   📋 tasks      │
├─────────────────┤         ├─────────────────┤
│ id          UUID│─────────│ id          UUID│
│ email       TEXT│   1:N   │ user_id     UUID│
│ full_name   TEXT│         │ title       TEXT│
│ role        ENUM│         │ status      ENUM│
│ created_at  TS  │         │ priority    INT │
└─────────────────┘         │ due_date    DATE│
                            │ created_at  TS  │
┌─────────────────┐         └─────────────────┘
│ 🏢 orgs         │                 │
├─────────────────┤                 │ N:1
│ id          UUID│         ┌───────▼─────────┐
│ name        TEXT│─────────│ 💬 comments     │
│ plan        ENUM│   1:N   ├─────────────────┤
│ member_cap  INT │         │ id          UUID│
│ created_at  TS  │         │ task_id     UUID│
└─────────────────┘         │ author_id   UUID│
                            │ body        TEXT│
                            │ created_at  TS  │
                            └─────────────────┘`}</pre>
        </div>

        <p className="mt-4 text-slate-500 text-xs">
          Normalized to 3NF · PostgreSQL · Alembic migrations · Row-Level Security
        </p>
      </motion.div>
    </motion.div>
  );
}

// ── Project data ──────────────────────────────────────────────────────────────
const PROJECTS = [
  {
    id: 'karyasetu',
    number: '01',
    name: 'KaryaSetu',
    tagline: 'The Task Bridge for Modern Teams',
    description:
      'A full-stack task management platform engineered for distributed teams. Real-time collaboration, org-level role management, and a React Native mobile app — all powered by a FastAPI backend and a normalized PostgreSQL schema.',
    tags: [
      { label: 'React Native', color: '#3b82f6' },
      { label: 'PostgreSQL', color: '#06b6d4' },
      { label: 'FastAPI', color: '#a855f7' },
      { label: 'Expo', color: '#06b6d4' },
      { label: 'JWT', color: '#22c55e' },
    ],
    icon: IconBrandReact,
    accentColor: '#3b82f6',
    hasSchema: true,
    status: 'In Progress',
    githubUrl: 'https://github.com/EbenezerRao/KaryaSetu',
    liveUrl: '',
  },
  {
    id: 'green-kart',
    number: '02',
    name: 'Green Kart',
    tagline: 'Eco-First Full-Stack E-Commerce Store',
    description:
      'A fully deployed green e-commerce platform built with React.js and Node.js/Express.js. Features product listings, cart management, Firebase authentication, MongoDB data layer, and a live Vercel deployment — end-to-end from code to production.',
    tags: [
      { label: 'React.js',    color: '#22c55e' },
      { label: 'Node.js',     color: '#86efac' },
      { label: 'Express.js',  color: '#4ade80' },
      { label: 'MongoDB',     color: '#22c55e' },
      { label: 'Firebase',    color: '#f97316' },
    ],
    icon: IconShoppingCart,
    accentColor: '#22c55e',
    hasSchema: false,
    status: 'Shipped',
    githubUrl: 'https://github.com/EbenezerRao/GreenKart',
    liveUrl: 'https://green-kart-xi.vercel.app/',
  },
  {
    id: 'travelmate',
    number: '03',
    name: 'TravelMate',
    tagline: 'AI-Powered Travel Itinerary Planner',
    description:
      'A full-stack travel itinerary planner built with React.js, Node.js, and Express.js. Plan trips, organise day-wise schedules, and discover destinations — backed by MongoDB, Firebase auth, and deployed live on Vercel.',
    tags: [
      { label: 'React.js',   color: '#06b6d4' },
      { label: 'Node.js',    color: '#67e8f9' },
      { label: 'Express.js', color: '#22d3ee' },
      { label: 'MongoDB',    color: '#22c55e' },
      { label: 'Firebase',   color: '#f97316' },
    ],
    icon: IconMap,
    accentColor: '#06b6d4',
    hasSchema: false,
    status: 'Shipped',
    githubUrl: 'https://github.com/EbenezerRao/TravelMate',
    liveUrl: 'https://travel-mate-six.vercel.app/',
  },
];

export default function WarRoom() {
  const [schemaOpen, setSchemaOpen] = useState(false);

  return (
    <>
      <section id="war-room" className="relative py-24 px-6 lg:px-12">
        {/* Background accent */}
        <div className="pointer-events-none absolute inset-0 z-0">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24 bg-gradient-to-b from-transparent via-purple-500/40 to-transparent" />
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          {/* Section header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <div className="section-tag mb-4">03 — War Room</div>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-100 tracking-tight">
              Projects That Went Live
            </h2>
            <p className="mt-3 text-slate-500 text-sm max-w-md">
              Real-world systems. Real constraints. Real results.
            </p>
          </motion.div>

          {/* Project cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {PROJECTS.map((project, i) => {
              const Icon = project.icon;
              return (
                <motion.article
                  key={project.id}
                  id={`project-${project.id}`}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{
                    duration: 0.6,
                    delay: i * 0.12,
                    ease: [0.25, 0.46, 0.45, 0.94],
                  }}
                  whileHover={{ y: -8 }}
                  className="glass-card flex flex-col group relative overflow-hidden"
                  style={{ padding: 0 }}
                >
                  {/* Colored top line */}
                  <div
                    className="h-px w-full"
                    style={{
                      background: `linear-gradient(90deg, transparent, ${project.accentColor}80, transparent)`,
                    }}
                  />

                  <div className="p-6 flex flex-col h-full">
                    {/* Header row */}
                    <div className="flex items-start justify-between mb-4">
                      <div
                        className="p-2.5 rounded-xl border"
                        style={{
                          background: `${project.accentColor}15`,
                          borderColor: `${project.accentColor}30`,
                        }}
                      >
                        <Icon size={20} style={{ color: project.accentColor }} />
                      </div>
                      <div className="flex items-center gap-2">
                        <span
                          className="font-mono text-[10px] px-2 py-0.5 rounded-full border uppercase tracking-wider"
                          style={{
                            color:
                              project.status === 'In Progress'
                                ? '#f97316'
                                : '#22c55e',
                            borderColor:
                              project.status === 'In Progress'
                                ? '#f9731630'
                                : '#22c55e30',
                            background:
                              project.status === 'In Progress'
                                ? '#f9731610'
                                : '#22c55e10',
                          }}
                        >
                          {project.status}
                        </span>
                        <span className="font-mono text-[10px] text-slate-600">
                          {project.number}
                        </span>
                      </div>
                    </div>

                    {/* Title */}
                    <h3 className="text-white font-bold text-xl mb-1 group-hover:text-slate-100 transition-colors">
                      {project.name}
                    </h3>
                    <p
                      className="font-mono text-[11px] mb-4 uppercase tracking-wider"
                      style={{ color: project.accentColor }}
                    >
                      {project.tagline}
                    </p>

                    {/* Description */}
                    <p className="text-slate-400 text-sm leading-relaxed mb-5 flex-grow">
                      {project.description}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5 mb-5">
                      {project.tags.map((tag) => (
                        <Tag key={tag.label} label={tag.label} color={tag.color} />
                      ))}
                    </div>

                    {/* Action buttons */}
                    <div className="flex items-center gap-3 mt-auto flex-wrap">
                      {project.hasSchema && (
                        <motion.button
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => setSchemaOpen(true)}
                          id="view-schema-btn"
                          className="flex items-center gap-2 px-4 py-2 rounded-sm text-xs font-mono uppercase tracking-wider border transition-all duration-200"
                          style={{
                            borderColor: `${project.accentColor}40`,
                            color: project.accentColor,
                            background: `${project.accentColor}08`,
                          }}
                        >
                          <IconSchema size={13} />
                          View Schema
                        </motion.button>
                      )}
                      {/* Live Demo button — only renders when liveUrl is set */}
                      {'liveUrl' in project && project.liveUrl && (
                        <motion.a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          className="flex items-center gap-2 px-4 py-2 rounded-sm text-xs font-mono uppercase tracking-wider border transition-all duration-200"
                          style={{
                            borderColor: `${project.accentColor}50`,
                            color: project.accentColor,
                            background: `${project.accentColor}10`,
                          }}
                        >
                          <IconArrowUpRight size={13} />
                          Live Demo
                        </motion.a>
                      )}
                      <motion.a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="flex items-center gap-2 px-4 py-2 rounded-sm text-xs font-mono uppercase tracking-wider border border-white/10 text-slate-400 hover:text-white hover:border-white/25 transition-all duration-200 ml-auto"
                      >
                        <IconExternalLink size={13} />
                        View Project
                      </motion.a>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Schema Modal */}
      <AnimatePresence>
        {schemaOpen && <SchemaModal onClose={() => setSchemaOpen(false)} />}
      </AnimatePresence>
    </>
  );
}
