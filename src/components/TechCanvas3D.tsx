'use client';

import { useRef, useMemo, useState, useEffect, Suspense } from 'react';
import { Canvas, useFrame, useThree, ThreeEvent } from '@react-three/fiber';
import { OrbitControls, Float, Html, Decal } from '@react-three/drei';
import * as THREE from 'three';

// ─── Tech definitions ─────────────────────────────────────────────────────────
// All icons map to their exact filename in public/icons/ — all 9 resolved ✅
// ─────────────────────────────────────────────────────────────────────────────
const TECHS = [
  { name: 'React Native', color: '#61DAFB', emissive: '#00506B', abbr: 'RN',  icon: '/icons/reactjs-svgrepo-com.svg'      },
  { name: 'Expo',         color: '#EEEEEE', emissive: '#2A2A2A', abbr: 'EXP', icon: '/icons/expo-svgrepo-com.svg'         },
  { name: 'FastAPI',      color: '#009688', emissive: '#003D35', abbr: 'FA',  icon: '/icons/fastapi-svgrepo-com.svg'      },
  { name: 'Python',       color: '#3776AB', emissive: '#0D2B5E', abbr: 'PY',  icon: '/icons/python-svgrepo-com.svg'       },
  { name: 'PostgreSQL',   color: '#336791', emissive: '#0D1F3C', abbr: 'PG',  icon: '/icons/postgresql-svgrepo-com.svg'   },
  { name: 'JavaScript',   color: '#F7DF1E', emissive: '#5A4C00', abbr: 'JS',  icon: '/icons/javascript-svgrepo-com.svg'   },
  { name: 'Figma',        color: '#A259FF', emissive: '#3B0B80', abbr: 'FIG', icon: '/icons/figma-svgrepo-com.svg'        },
  { name: 'Tailwind',     color: '#38BDF8', emissive: '#0D3A5E', abbr: 'TW',  icon: '/icons/tailwind-svgrepo-com.svg'     },
  { name: 'Git',          color: '#F05032', emissive: '#6B1500', abbr: 'GIT', icon: '/icons/git-svgrepo-com.svg'          },
] as const;

type TechDef = (typeof TECHS)[number];

// ─── Async texture builder — loads local SVG onto canvas ─────────────────────
async function buildDecalTexture(tech: TechDef): Promise<THREE.CanvasTexture> {
  const SIZE = 512;
  const cvs  = document.createElement('canvas');
  cvs.width  = SIZE;
  cvs.height = SIZE;
  const ctx  = cvs.getContext('2d')!;

  // Always paint a branded fallback first — guaranteed visible even if SVG fails
  const grad = ctx.createRadialGradient(SIZE/2, SIZE/2, SIZE*0.1, SIZE/2, SIZE/2, SIZE*0.5);
  grad.addColorStop(0, tech.color + 'dd');
  grad.addColorStop(0.55, tech.color + '55');
  grad.addColorStop(1, tech.color + '00');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(SIZE/2, SIZE/2, SIZE/2, 0, Math.PI*2);
  ctx.fill();

  ctx.beginPath();
  ctx.arc(SIZE/2, SIZE/2, SIZE*0.38, 0, Math.PI*2);
  ctx.fillStyle = tech.color + '22';
  ctx.fill();
  ctx.strokeStyle = tech.color;
  ctx.lineWidth = 7;
  ctx.stroke();

  const fontSize = tech.abbr.length > 2 ? 110 : 140;
  ctx.fillStyle    = '#fff';
  ctx.font         = `900 ${fontSize}px "Arial Black", Arial, sans-serif`;
  ctx.textAlign    = 'center';
  ctx.textBaseline = 'middle';
  ctx.shadowColor  = tech.color;
  ctx.shadowBlur   = 24;
  ctx.fillText(tech.abbr, SIZE/2, SIZE/2);

  // Try to overlay the actual SVG icon
  await new Promise<void>((resolve) => {
    const timer = setTimeout(() => resolve(), 5000);
    const img   = new window.Image();
    img.onload  = () => {
      clearTimeout(timer);
      // Clear and redraw with the real icon
      ctx.clearRect(0, 0, SIZE, SIZE);
      // Redraw subtle glow background
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(SIZE/2, SIZE/2, SIZE/2, 0, Math.PI*2);
      ctx.fill();
      // Draw icon centred, 80% of canvas
      const logoSize = SIZE * 0.80;
      const off      = (SIZE - logoSize) / 2;
      ctx.drawImage(img, off, off, logoSize, logoSize);
      resolve();
    };
    img.onerror = () => { clearTimeout(timer); resolve(); };
    img.src = tech.icon;
  });

  const tex      = new THREE.CanvasTexture(cvs);
  tex.needsUpdate = true;
  return tex;
}

// ─── Fibonacci sphere distribution ───────────────────────────────────────────
function fibonacciPositions(n: number, radius: number): [number, number, number][] {
  const phi = Math.PI * (3 - Math.sqrt(5));
  return Array.from({ length: n }, (_, i) => {
    const y     = 1 - (i / (n - 1)) * 2;
    const r     = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = phi * i;
    return [
      Math.cos(theta) * r * radius,
      y * radius * 0.7,
      Math.sin(theta) * r * radius * 0.5,
    ] as [number, number, number];
  });
}

// ─── Starfield ────────────────────────────────────────────────────────────────
function StarDust() {
  const COUNT = 3000;
  const { geometry, material } = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const pos = new Float32Array(COUNT * 3);
    const col = new Float32Array(COUNT * 3);
    const palette: [number, number, number][] = [
      [0.66, 0.33, 0.97], [0.23, 0.51, 0.96],
      [0.02, 0.71, 1.0],  [0.95, 0.95, 1.0],
    ];
    for (let i = 0; i < COUNT; i++) {
      // Expanded volume to completely fill the zoomed-out camera view (Z: 18)
      pos[i * 3]     = (Math.random() - 0.5) * 60;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 40;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 40 - 10;
      const c = palette[Math.floor(Math.random() * palette.length)];
      col[i * 3] = c[0]; col[i * 3 + 1] = c[1]; col[i * 3 + 2] = c[2];
    }
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('color',    new THREE.BufferAttribute(col, 3));
    const mat = new THREE.PointsMaterial({
      size: 0.045, vertexColors: true,
      transparent: true, opacity: 0.6, sizeAttenuation: true,
    });
    return { geometry: geo, material: mat };
  }, []);

  const ref = useRef<THREE.Points>(null);
  useFrame(({ clock }) => {
    if (ref.current) ref.current.rotation.y = clock.elapsedTime * 0.006;
  });
  return <points ref={ref} geometry={geometry} material={material} />;
}

// ─── Canvas-scoped camera tilt ────────────────────────────────────────────────
function CameraMouseTilt() {
  const { camera, gl } = useThree();
  const target  = useRef({ x: 0, y: 0 });
  const current = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const el = gl.domElement;
    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      target.current = {
        x:  ((e.clientX - rect.left) / rect.width  - 0.5) * 1.2,
        y: -((e.clientY - rect.top)  / rect.height - 0.5) * 0.6,
      };
    };
    el.addEventListener('mousemove', onMove);
    return () => el.removeEventListener('mousemove', onMove);
  }, [gl]);

  useFrame(() => {
    current.current.x += (target.current.x - current.current.x) * 0.04;
    current.current.y += (target.current.y - current.current.y) * 0.04;
    camera.position.x  = current.current.x;
    camera.position.y  = current.current.y + 0.2;
    camera.lookAt(0, 0, 0);
  });
  return null;
}

// ─── Individual planet ────────────────────────────────────────────────────────
interface PlanetProps {
  tech: TechDef;
  texture: THREE.CanvasTexture;
  position: [number, number, number];
  radius: number;
  index: number;
}

function Planet({ tech, texture, position, radius, index }: PlanetProps) {
  const meshRef     = useRef<THREE.Mesh>(null);
  const materialRef = useRef<THREE.MeshPhysicalMaterial>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state, delta) => {
    if (!meshRef.current || !materialRef.current) return;

    // Doubled rotation speed for energetic, high-performance feel
    const spd = hovered ? 2.4 : 0.5;
    meshRef.current.rotation.y += delta * spd;
    meshRef.current.rotation.x  = 0;
    meshRef.current.rotation.z  = 0;

    // Gentle vertical bob per planet
    meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.8 + index) * 0.08;

    // Scale spring
    const targetScale = hovered ? 1.2 : 1.0;
    const cur = meshRef.current.scale.x;
    meshRef.current.scale.setScalar(cur + (targetScale - cur) * 0.1);

    // Emissive glow spring
    const targetEI = hovered ? 0.8 : 0.3;
    materialRef.current.emissiveIntensity +=
      (targetEI - materialRef.current.emissiveIntensity) * 0.08;
  });

  const handleOver = (e: ThreeEvent<PointerEvent>) => { e.stopPropagation(); setHovered(true); };
  const handleOut  = (e: ThreeEvent<PointerEvent>) => { e.stopPropagation(); setHovered(false); };

  return (
    <Float
      speed={1.0 + (index % 5) * 0.25}
      rotationIntensity={0}
      floatIntensity={0.3}
      floatingRange={[-0.08, 0.08]}
    >
      <group position={position}>
        <mesh
          ref={meshRef}
          rotation={[0, 0, 0]}
          onPointerOver={handleOver}
          onPointerOut={handleOut}
          castShadow
        >
          {/*
            High-poly sphereGeometry (64×64 segments):
            - Perfect circle silhouette with zero visible facet edges
            - Smooth normals ensure glossy reflections curve correctly
          */}
          <sphereGeometry args={[radius, 64, 64]} />

          {/*
            Glossy MeshStandardMaterial:
            - roughness 0.15 → sharp, premium specular highlights
            - metalness 0.2  → sleek obsidian sheen without full mirror
            - Emissive tint gives each planet its branded colour identity
          */}
          <meshStandardMaterial
            ref={materialRef}
            color="#0d0d14"
            emissive={new THREE.Color(tech.emissive)}
            emissiveIntensity={0.3}
            roughness={0.15}
            metalness={0.2}
          />

          {/*
            Decal scale increased to 1.35 (+35%):
            - Logo fills the front face prominently
            - Still contained within sphere curvature at this radius
            - alphaTest 0.05 retains soft logo edges
          */}
          <Decal
            position={[0, 0, radius + 0.05]}
            rotation={[0, 0, 0]}
            scale={1.35}
          >
            <meshStandardMaterial
              map={texture}
              emissiveMap={texture}
              emissive={new THREE.Color('#ffffff')}
              emissiveIntensity={1.0}
              transparent
              alphaTest={0.05}
              depthTest={false}
              depthWrite={false}
              polygonOffset
              polygonOffsetFactor={-10}
              toneMapped={false}
              roughness={1.0}
              metalness={0.0}
            />
          </Decal>
        </mesh>

        {hovered && (
          <pointLight color={tech.color} intensity={4.5} distance={4.5} decay={2} />
        )}

        {hovered && (
          <mesh scale={1.28}>
            <icosahedronGeometry args={[radius, 5]} />
            <meshBasicMaterial
              color={tech.color} transparent opacity={0.07}
              side={THREE.BackSide} depthWrite={false}
            />
          </mesh>
        )}

        {hovered && (
          <Html
            center
            position={[0, radius + 0.52, 0]}
            style={{ pointerEvents: 'none', userSelect: 'none' }}
            zIndexRange={[100, 0]}
          >
            <div style={{
              padding: '4px 12px',
              background: 'rgba(6,6,14,0.94)',
              border: `1px solid ${tech.color}55`,
              borderRadius: '3px',
              color: tech.color,
              fontFamily: '"Space Mono","Courier New",monospace',
              fontSize: '11px',
              fontWeight: 700,
              letterSpacing: '0.13em',
              textTransform: 'uppercase',
              whiteSpace: 'nowrap',
              boxShadow: `0 0 18px ${tech.color}28, 0 2px 12px rgba(0,0,0,0.6)`,
            }}>
              {tech.name}
            </div>
          </Html>
        )}
      </group>
    </Float>
  );
}

// ─── Scene — loads SVG textures async then renders planets ───────────────────
// 9 entries — one per tech in TECHS (Medium-large scale: base 0.9-1.0 × 1.4)
const RADII = [1.40, 1.26, 1.40, 1.33, 1.37, 1.26, 1.33, 1.26, 1.40];

function Scene() {
  // Orbit scaled proportionally with sphere size (3.5 → 5.0) to prevent inter-sphere clipping
  const positions = useMemo(() => fibonacciPositions(TECHS.length, 5.0), []);
  const [textures, setTextures] = useState<THREE.CanvasTexture[]>([]);

  useEffect(() => {
    Promise.all(TECHS.map(buildDecalTexture)).then(setTextures);
  }, []);

  if (textures.length === 0) return null;
  return (
    <>
      <ambientLight intensity={1.8} color="#d0d8f0" />

      {/* Soft front key light — illuminates logos without harsh specular */}
      <directionalLight position={[0, 0, 10]}  intensity={2.0} color="#e8eef8" />
      <directionalLight position={[-4, 4, 4]}  intensity={0.8} color="#e2e8f0" />
      <directionalLight position={[4,  4, 4]}  intensity={0.8} color="#e2e8f0" />
      {/* Soft back fill — prevents logos on dark side from going pure black */}
      <directionalLight position={[0, 0, -6]}  intensity={0.4} color="#a78bfa" />

      {/* Gentle accent fills — reduced intensity to not wash out logos */}
      <pointLight position={[ 5,  6,  5]} intensity={0.6} color="#a855f7" distance={20} decay={2} />
      <pointLight position={[-6, -2,  4]} intensity={0.5} color="#3b82f6" distance={18} decay={2} />
      <pointLight position={[ 0,  4, -6]} intensity={0.3} color="#06b6d4" distance={15} decay={2} />

      <StarDust />

      {TECHS.map((tech, i) => (
        <Planet
          key={tech.name}
          tech={tech}
          texture={textures[i]}
          position={positions[i]}
          radius={RADII[i] ?? 0.65}
          index={i}
        />
      ))}

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate
        autoRotateSpeed={0.7}
        rotateSpeed={0.6}
        dampingFactor={0.08}
        enableDamping
        minPolarAngle={Math.PI * 0.2}
        maxPolarAngle={Math.PI * 0.8}
      />
      <CameraMouseTilt />
    </>
  );
}

// ─── Root export ──────────────────────────────────────────────────────────────
export default function TechCanvas3D() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);

  return (
    <div
      className="col-span-12 relative overflow-hidden"
      style={{
        background: 'rgba(255,255,255,0.025)',
        backdropFilter: 'blur(16px)',
        border: '1px solid rgba(255,255,255,0.07)',
        borderRadius: '16px',
        minHeight: '400px',
      }}
    >
      {/* Header */}
      <div
        className="absolute top-0 left-0 right-0 z-10 px-6 pt-5 flex items-start justify-between"
        style={{ pointerEvents: 'none' }}
      >
        <div>
          <p className="font-mono text-[10px] text-slate-500 uppercase tracking-[0.2em]">
            Also fluent in
          </p>
          <h3 className="text-white/75 font-bold text-sm mt-0.5 tracking-tight">
            Tools &amp; Ecosystem
          </h3>
        </div>
        <div className="flex items-center gap-2 opacity-50">
          <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-pulse" />
          <span className="font-mono text-[10px] text-purple-400 uppercase tracking-wider">
            drag · hover
          </span>
        </div>
      </div>

      {/* Bottom tech strip */}
      <div
        className="absolute bottom-0 left-0 right-0 z-10 px-6 pb-3 flex flex-wrap gap-x-4 gap-y-1 justify-center"
        style={{ pointerEvents: 'none' }}
      >
        {TECHS.map((tech) => (
          <span
            key={tech.name}
            className="font-mono text-[9px] uppercase tracking-[0.14em]"
            style={{ color: tech.color + '60' }}
          >
            {tech.name}
          </span>
        ))}
      </div>

      {/* Loading skeleton */}
      {!mounted && (
        <div className="absolute inset-0 z-20 flex items-center justify-center rounded-2xl"
          style={{ background: 'rgba(7,7,14,0.75)', backdropFilter: 'blur(4px)' }}
        >
          <div className="flex flex-col items-center gap-3">
            <div className="w-7 h-7 border-2 border-purple-500/30 border-t-purple-400 rounded-full animate-spin" />
            <span className="font-mono text-[10px] text-slate-600 uppercase tracking-widest">
              Loading planets…
            </span>
          </div>
        </div>
      )}

      {/* Three.js Canvas — no Suspense needed, textures built synchronously */}
      {mounted && (
        <Canvas
          dpr={[1, 1.5]}
          // Brought camera closer (Z: 18 → 14) to give larger spheres more visual presence
          camera={{ position: [0, 0.2, 14.0], fov: 50, near: 0.1, far: 120 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: 'high-performance',
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.15,
          }}
          style={{
            background: 'transparent',
            width: '100%',
            height: '100%',
            position: 'absolute',
            inset: 0,
          }}
          frameloop="always"
        >
          <Scene />
        </Canvas>
      )}
    </div>
  );
}
