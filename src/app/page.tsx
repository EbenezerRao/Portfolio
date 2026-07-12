'use client';

import dynamic from 'next/dynamic';
import NavBar from '@/components/NavBar';
import HeroSection from '@/components/HeroSection';
import Footer from '@/components/Footer';

// ─── Section-accurate skeleton placeholders (prevents CLS on hydration) ────────

// BentoGrid: header (~80px) + bento grid (~380px canvas + 2 rows of cards ~400px) = ~900px
function BentoGridSkeleton() {
  return (
    <div className="w-full py-24 px-6 lg:px-12 max-w-7xl mx-auto">
      {/* Section header */}
      <div className="h-5 w-32 bg-zinc-900 rounded animate-pulse mb-3" />
      <div className="h-9 w-72 bg-zinc-900 rounded animate-pulse mb-3" />
      <div className="h-4 w-80 bg-zinc-900/60 rounded animate-pulse mb-10" />
      {/* Bento grid area */}
      <div className="grid gap-4" style={{ gridTemplateColumns: 'repeat(12, 1fr)', gridAutoRows: 'minmax(180px, auto)' }}>
        <div className="col-span-12 lg:col-span-7 row-span-2 bg-zinc-900/40 rounded-2xl animate-pulse" style={{ minHeight: 360 }} />
        <div className="col-span-12 sm:col-span-6 lg:col-span-5 bg-zinc-900/40 rounded-2xl animate-pulse" style={{ minHeight: 180 }} />
        <div className="col-span-12 sm:col-span-6 lg:col-span-5 bg-zinc-900/40 rounded-2xl animate-pulse" style={{ minHeight: 180 }} />
        {/* TechCanvas3D placeholder — matches minHeight: 400px */}
        <div className="col-span-12 bg-zinc-900/40 rounded-2xl animate-pulse" style={{ minHeight: 400 }} />
      </div>
    </div>
  );
}

// WarRoom: header + 3 project cards (~520px each on mobile, ~340px on desktop) ≈ 800px
function WarRoomSkeleton() {
  return (
    <div className="w-full py-24 px-6 lg:px-12 max-w-7xl mx-auto">
      <div className="h-5 w-28 bg-zinc-900 rounded animate-pulse mb-3" />
      <div className="h-9 w-64 bg-zinc-900 rounded animate-pulse mb-3" />
      <div className="h-4 w-72 bg-zinc-900/60 rounded animate-pulse mb-10" />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {[0, 1, 2].map(i => (
          <div key={i} className="bg-zinc-900/40 rounded-2xl animate-pulse" style={{ minHeight: 340 }} />
        ))}
      </div>
    </div>
  );
}

// Ecosystem: header + 2 timeline cards (~280px each) ≈ 700px
function EcosystemSkeleton() {
  return (
    <div className="w-full py-24 px-6 lg:px-12 max-w-7xl mx-auto">
      <div className="h-5 w-28 bg-zinc-900 rounded animate-pulse mb-3" />
      <div className="h-9 w-72 bg-zinc-900 rounded animate-pulse mb-3" />
      <div className="h-4 w-64 bg-zinc-900/60 rounded animate-pulse mb-10" />
      <div className="space-y-6 pl-12">
        {[0, 1].map(i => (
          <div key={i} className="bg-zinc-900/40 rounded-2xl animate-pulse" style={{ minHeight: 260 }} />
        ))}
      </div>
    </div>
  );
}

// ContactSection: split-screen grid — form ~480px, canvas placeholder ~400px
function ContactSkeleton() {
  return (
    <div className="w-full py-24 px-6 lg:px-12 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="bg-zinc-900/40 rounded-2xl animate-pulse" style={{ minHeight: 480 }} />
        <div className="bg-zinc-900/40 rounded-2xl animate-pulse" style={{ minHeight: 400 }} />
      </div>
    </div>
  );
}

// ─── Dynamically import heavy below-fold sections (defers JS bundle + WebGL) ──
const BentoGrid = dynamic(() => import('@/components/BentoGrid'), {
  ssr: false,
  loading: () => <BentoGridSkeleton />,
});

const WarRoom = dynamic(() => import('@/components/WarRoom'), {
  ssr: false,
  loading: () => <WarRoomSkeleton />,
});

const Ecosystem = dynamic(() => import('@/components/Ecosystem'), {
  ssr: false,
  loading: () => <EcosystemSkeleton />,
});

const ContactSection = dynamic(() => import('@/components/ContactSection'), {
  ssr: false,
  loading: () => <ContactSkeleton />,
});

// ─── CustomCursor: browser-only (window / mousemove APIs) ─────────────────────
const CustomCursor = dynamic(() => import('@/components/CustomCursor'), {
  ssr: false,
});

// ─── Divider shared utility ────────────────────────────────────────────────────
function Divider() {
  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-12">
      <div className="h-px bg-gradient-to-r from-transparent via-white/8 to-transparent" />
    </div>
  );
}

export default function Home() {
  return (
    <main className="relative flex-1">
      {/* Global custom cursor — rendered outside all section stacking contexts */}
      <CustomCursor />

      {/* Navigation — server-rendered for instant paint */}
      <NavBar />

      {/* Section 1: Hero — synchronous; priority content for LCP */}
      <HeroSection />

      <Divider />

      {/* Section 2: Tech Arsenal Bento Grid — lazy loaded; contains WebGL (TechCanvas3D) */}
      <BentoGrid />

      <Divider />

      {/* Section 3: War Room (Projects) — lazy loaded */}
      <WarRoom />

      <Divider />

      {/* Section 4: Ecosystem (Leadership) — lazy loaded */}
      <Ecosystem />

      <Divider />

      {/* Section 5: Contact — lazy loaded */}
      <ContactSection />

      {/* Site Footer — lightweight; no JS dependencies */}
      <Footer />
    </main>
  );
}
