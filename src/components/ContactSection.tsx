'use client';

import { useState, useEffect, useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { Stars, OrbitControls } from '@react-three/drei';

// ─── Full-bleed background starfield ─────────────────────────────────────────
function StarfieldBackground() {
  return (
    <Canvas
      camera={{ position: [0, 0, 1], fov: 75 }}
      gl={{ antialias: false, alpha: true, powerPreference: 'low-power' }}
      style={{ width: '100%', height: '100%', background: 'transparent' }}
      frameloop="demand"
    >
      <Stars
        radius={100}
        depth={50}
        count={2500}
        factor={2}
        saturation={0}
        fade
        speed={0.5}
      />
      {/* Auto-rotates; drag open space to look around */}
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate
        autoRotateSpeed={0.5}
      />
    </Canvas>
  );
}

// ─── Form state types ─────────────────────────────────────────────────────────
type FormStatus = 'idle' | 'loading' | 'success' | 'error';

// ─── Main Section ─────────────────────────────────────────────────────────────
export default function ContactSection() {
  // ── Canvas visibility (suspend when off-screen to save GPU) ────────────────
  const sectionRef = useRef<HTMLElement>(null);
  const [canvasActive, setCanvasActive] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setCanvasActive(entry.isIntersecting),
      { threshold: 0.05 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  // ── Form state ──────────────────────────────────────────────────────────────
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<FormStatus>('idle');

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus('loading');
    try {
      // ── Web3Forms: no account needed ───────────────────────────────────────
      // 1. Go to https://web3forms.com/
      // 2. Enter your email → you'll get an access key instantly
      // 3. Replace YOUR_ACCESS_KEY below with that key
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: '0197c13a-d4df-4b75-85ab-c088b1a09feb',
          name: formData.name,
          email: formData.email,
          message: formData.message,
          subject: `New message from ${formData.name} — Portfolio`,
        }),
      });
      const json = await res.json();
      if (json.success) {
        setStatus('success');
        setFormData({ name: '', email: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  }

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative w-full overflow-hidden bg-[#030303] text-white py-20 px-4 md:px-10"
      style={{ minHeight: '700px' }}
    >
      {/* ── Full-bleed starfield (z-0) — suspended when not in viewport ──── */}
      <div className="absolute inset-0 z-0">
        {canvasActive && <StarfieldBackground />}
      </div>

      {/* ── Ambient depth glows (z-1, non-interactive) ──────────────────── */}
      <div className="pointer-events-none absolute inset-0 z-[1]">
        <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-purple-600/10 blur-[120px] rounded-full" />
        <div className="absolute top-0 right-1/4 w-72 h-72 bg-cyan-500/8 blur-[90px] rounded-full" />
      </div>

      {/* ── Content grid (z-10) ─────────────────────────────────────────── */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">

        {/* ── Left Column: Form Card ──────────────────────────────────────── */}
        <div
          className="
            backdrop-blur-xl
            bg-gradient-to-br from-white/[0.04] to-white/[0.01]
            border border-white/10
            rounded-3xl p-8 lg:p-12
            shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5),0_0_40px_rgba(34,211,238,0.05)]
            relative overflow-hidden
            pointer-events-auto
          "
        >
          {/* Top glare */}
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
          {/* Corner glow */}
          <div className="absolute -top-8 -right-8 w-48 h-48 bg-cyan-500/5 blur-3xl rounded-full pointer-events-none" />

          {/* Header */}
          <div className="mb-10">
            <p className="font-mono text-[11px] tracking-[0.25em] uppercase text-cyan-400 mb-3 flex items-center gap-3">
              <span className="w-8 h-px bg-cyan-400/60" />
              Get In Touch
            </p>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white">
              Contact.
            </h2>
            <p className="mt-3 text-zinc-400 text-sm leading-relaxed max-w-sm">
              Open to full-time roles and ambitious freelance projects. Let&apos;s build something remarkable.
            </p>
          </div>

          {/* ── Success state ── */}
          {status === 'success' ? (
            <div className="flex flex-col items-center justify-center gap-4 py-12 text-center">
              <div className="w-12 h-12 rounded-full bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center">
                <svg className="w-6 h-6 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <p className="font-mono text-[11px] uppercase tracking-widest text-emerald-400">Message sent</p>
              <p className="text-zinc-400 text-sm">I&apos;ll get back to you as soon as possible.</p>
              <button
                onClick={() => setStatus('idle')}
                className="font-mono text-[10px] uppercase tracking-widest text-zinc-600 hover:text-white transition-colors"
              >
                Send another →
              </button>
            </div>
          ) : (
            /* ── Form ── */
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="contact-name" className="sr-only">Your Name</label>
                <input
                  type="text"
                  id="contact-name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your Name"
                  required
                  className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3.5 text-white text-sm placeholder:text-zinc-500 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 transition-all duration-300"
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="sr-only">Your Email</label>
                <input
                  type="email"
                  id="contact-email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Your Email"
                  required
                  className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3.5 text-white text-sm placeholder:text-zinc-500 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 transition-all duration-300"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="sr-only">Your Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  placeholder="Your Message"
                  required
                  className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3.5 text-white text-sm placeholder:text-zinc-500 focus:outline-none focus:border-purple-500/50 focus:ring-1 focus:ring-purple-500/50 transition-all duration-300 resize-none"
                />
              </div>

              {status === 'error' && (
                <p className="font-mono text-[10px] uppercase tracking-widest text-red-400">
                  Something went wrong. Please try again or email directly.
                </p>
              )}

              <button
                type="submit"
                id="contact-submit"
                disabled={status === 'loading'}
                className="w-full bg-gradient-to-r from-cyan-600 to-purple-600 hover:from-cyan-500 hover:to-purple-500 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold py-4 rounded-xl border border-white/10 shadow-[0_0_20px_rgba(34,211,238,0.15)] hover:shadow-[0_0_35px_rgba(34,211,238,0.35)] transition-all duration-300 transform hover:-translate-y-0.5 text-sm tracking-wide"
              >
                {status === 'loading' ? 'Sending…' : 'Send Message →'}
              </button>
            </form>
          )}

          {/* Location pin */}
          <div className="mt-8 pt-6 border-t border-white/[0.06] flex items-center gap-3">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400" />
            </span>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-cyan-400">
                Lucknow, Uttar Pradesh
              </p>
              <p className="font-mono text-[9px] text-zinc-600 tracking-widest mt-0.5">
                India · UTC+5:30 · Open to remote
              </p>
            </div>
          </div>
        </div>

        {/* ── Right Column: Open starfield vista ──────────────────────────── */}
        <div className="hidden lg:flex flex-col items-center justify-center gap-6 h-full pointer-events-none select-none">
          <p className="text-zinc-700 font-mono text-[11px] uppercase tracking-[0.3em] text-center">
            drag the stars to explore
          </p>
          <div className="w-px h-20 bg-gradient-to-b from-transparent via-zinc-700/40 to-transparent" />
          <p className="text-zinc-800 font-mono text-[10px] uppercase tracking-widest text-center max-w-[200px] leading-relaxed">
            2,500 stars · infinite space
          </p>
        </div>

      </div>
    </section>
  );
}
