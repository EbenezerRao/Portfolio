'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  IconBrandGoogle,
  IconUsers,
  IconCode,
  IconMapPin,
  IconCalendar,
} from '@tabler/icons-react';

const ECOSYSTEM_ITEMS = [
  {
    id: 'gdg',
    role: 'Core Team Member',
    org: 'GDG Prayagraj',
    period: '2024 — Present',
    location: 'Prayagraj, IN',
    description:
      'Core team member at Google Developer Group Prayagraj. Organizing developer events, workshops, and study jams. Bridging the gap between students and industry-grade engineering practices.',
    highlights: [
      'Co-organized 5+ tech events',
      'Mentored 30+ student developers',
      'Google ecosystem advocacy',
    ],
    icon: IconBrandGoogle,
    accentColor: '#3b82f6',
    bgColor: 'rgba(59,130,246,0.08)',
    borderColor: 'rgba(59,130,246,0.2)',
  },
  {
    id: 'wikiclub',
    role: 'Community & Operations Manager',
    org: 'WikiClub Tech',
    period: '2023 — Present',
    location: 'Remote / Prayagraj',
    description:
      'Leading community operations and strategy at WikiClub Tech. Managing developer onboarding, content pipelines, open-source contribution workflows, and coordination across multi-disciplinary teams.',
    highlights: [
      'Community growth strategy',
      'Open-source workflow design',
      'Cross-team operations lead',
    ],
    icon: IconUsers,
    accentColor: '#a855f7',
    bgColor: 'rgba(168,85,247,0.08)',
    borderColor: 'rgba(168,85,247,0.2)',
  },
];

export default function Ecosystem() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section
      id="leadership"
      ref={ref}
      className="relative py-24 px-6 lg:px-12"
    >
      {/* Separator line at top */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-16 bg-gradient-to-b from-transparent via-purple-500/30 to-transparent" />

      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <div className="section-tag mb-4">04 — Ecosystem</div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-100 tracking-tight">
            Leadership & Community
          </h2>
          <p className="mt-3 text-slate-500 text-sm max-w-md">
            Code is collaborative. Communities multiply impact.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-4 md:left-8 top-0 bottom-0 flex justify-center">
            <div className="timeline-line w-px" />
          </div>

          <div className="space-y-8 pl-12 md:pl-24">
            {ECOSYSTEM_ITEMS.map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.id}
                  id={`ecosystem-${item.id}`}
                  initial={{ opacity: 0, x: -40 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{
                    duration: 0.65,
                    delay: 0.2 + i * 0.2,
                    ease: [0.25, 0.46, 0.45, 0.94],
                  }}
                  className="relative"
                >
                  {/* Timeline dot */}
                  <div
                    className="absolute -left-[2.75rem] md:-left-[4.75rem] top-6 flex items-center justify-center"
                    style={{ width: 20 }}
                  >
                    <div
                      className="w-3 h-3 rounded-full border-2 flex-shrink-0"
                      style={{
                        background: item.accentColor,
                        borderColor: item.accentColor,
                        boxShadow: `0 0 12px ${item.accentColor}80`,
                      }}
                    />
                  </div>

                  {/* Card */}
                  <motion.div
                    whileHover={{ y: -4 }}
                    className="glass-card p-6 sm:p-8 relative overflow-hidden"
                  >
                    {/* Background accent */}
                    <div
                      className="absolute inset-0 opacity-30"
                      style={{
                        background: `radial-gradient(ellipse at top left, ${item.accentColor}15, transparent 60%)`,
                      }}
                    />

                    <div className="relative z-10">
                      {/* Header */}
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-5">
                        <div className="flex items-center gap-4">
                          <div
                            className="p-3 rounded-xl border flex-shrink-0"
                            style={{
                              background: item.bgColor,
                              borderColor: item.borderColor,
                            }}
                          >
                            <Icon size={22} style={{ color: item.accentColor }} />
                          </div>
                          <div>
                            <p
                              className="font-mono text-[10px] uppercase tracking-widest mb-1"
                              style={{ color: item.accentColor }}
                            >
                              {item.role}
                            </p>
                            <h3 className="text-white font-bold text-xl">
                              {item.org}
                            </h3>
                          </div>
                        </div>

                        {/* Meta */}
                        <div className="flex flex-col items-start sm:items-end gap-1.5 flex-shrink-0">
                          <div className="flex items-center gap-1.5 text-slate-500">
                            <IconCalendar size={12} />
                            <span className="font-mono text-[11px]">
                              {item.period}
                            </span>
                          </div>
                          <div className="flex items-center gap-1.5 text-slate-500">
                            <IconMapPin size={12} />
                            <span className="font-mono text-[11px]">
                              {item.location}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Description */}
                      <p className="text-slate-400 text-sm leading-relaxed mb-5">
                        {item.description}
                      </p>

                      {/* Highlights */}
                      <div className="flex flex-wrap gap-2">
                        {item.highlights.map((h) => (
                          <div
                            key={h}
                            className="flex items-center gap-1.5 px-3 py-1.5 rounded-sm border"
                            style={{
                              background: `${item.accentColor}08`,
                              borderColor: `${item.accentColor}25`,
                            }}
                          >
                            <IconCode
                              size={11}
                              style={{ color: item.accentColor }}
                            />
                            <span
                              className="font-mono text-[10px] uppercase tracking-wide"
                              style={{ color: item.accentColor }}
                            >
                              {h}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
