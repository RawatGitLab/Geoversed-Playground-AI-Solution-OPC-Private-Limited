import React, { useEffect, useRef, useState } from "react";
import createGlobe, { type COBEOptions, type Marker } from "cobe";
import { cn } from "@/lib/utils";

// Almora, Uttarakhand (GEOVERSED HQ) and key Himalayan / global geospatial hubs
const DEFAULT_MARKERS: Marker[] = [
  { location: [29.595064, 79.634922], size: 0.09, color: [0.06, 0.52, 0.92], id: "almora-hq" },
  { location: [30.3165, 78.0322], size: 0.05, color: [0.15, 0.39, 0.92], id: "dehradun" },
  { location: [29.3919, 79.4542], size: 0.05, color: [0.15, 0.39, 0.92], id: "nainital" },
  { location: [29.8396, 79.7694], size: 0.05, color: [0.15, 0.39, 0.92], id: "bageshwar" },
  { location: [28.6139, 77.209], size: 0.055, color: [0.08, 0.45, 0.9], id: "delhi" },
  { location: [7.8731, 80.7718], size: 0.045, color: [0.22, 0.55, 0.95], id: "srilanka" },
  { location: [1.3521, 103.8198], size: 0.045, color: [0.22, 0.55, 0.95], id: "singapore" },
  { location: [44.3148, -85.6024], size: 0.045, color: [0.22, 0.55, 0.95], id: "michigan" },
  // Earth's North & South geographic poles
  { location: [90, 0], size: 0.08, color: [0.86, 0.16, 0.16], id: "north-pole" },
  { location: [-90, 0], size: 0.08, color: [0.12, 0.23, 0.45], id: "south-pole" },
];

type SatelliteShape = "optical" | "radar" | "dish";

interface SatelliteOrbitConfig {
  id: string;
  shape: SatelliteShape;
  tiltDeg: number;
  rxRatio: number;
  ryRatio: number;
  periodMs: number;
  direction: 1 | -1;
  initialAngle: number;
  sizeFactor: number;
}

// 3 distinct satellites (different shapes & colors) on 3 separate 3D orbital axes
const SATELLITE_ORBITS: SatelliteOrbitConfig[] = [
  {
    id: "sat-optical",
    shape: "optical",
    tiltDeg: -22,
    rxRatio: 0.51,
    ryRatio: 0.175,
    periodMs: 16000,
    direction: 1,
    initialAngle: 0.65,
    sizeFactor: 1.0,
  },
  {
    id: "sat-radar",
    shape: "radar",
    tiltDeg: 78,
    rxRatio: 0.53,
    ryRatio: 0.165,
    periodMs: 21500,
    direction: 1,
    initialAngle: 2.5,
    sizeFactor: 0.92,
  },
  {
    id: "sat-dish",
    shape: "dish",
    tiltDeg: 36,
    rxRatio: 0.55,
    ryRatio: 0.21,
    periodMs: 24500,
    direction: -1,
    initialAngle: 4.55,
    sizeFactor: 0.96,
  },
];

// Shape 1: Classic gold-foil & deep-navy Earth-observation optical satellite
function OpticalSatellite({ uid }: { uid: string }) {
  return (
    <svg
      viewBox="0 0 120 72"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full drop-shadow-[0_4px_10px_rgba(15,32,66,0.35)]"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`${uid}-foil`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FDE68A" />
          <stop offset="50%" stopColor="#C89346" />
          <stop offset="100%" stopColor="#8A5E22" />
        </linearGradient>
        <linearGradient id={`${uid}-solar`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1E3A63" />
          <stop offset="50%" stopColor="#0F2042" />
          <stop offset="100%" stopColor="#264C7D" />
        </linearGradient>
        <linearGradient id={`${uid}-dish`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#F8FAFC" />
          <stop offset="100%" stopColor="#94A3B8" />
        </linearGradient>
      </defs>

      {/* Left Solar Wing */}
      <rect x="2" y="22" width="38" height="24" rx="2" fill={`url(#${uid}-solar)`} stroke="#475569" strokeWidth="1.2" />
      <line x1="14.5" y1="22.5" x2="14.5" y2="45.5" stroke="#93B4D8" strokeWidth="0.6" strokeOpacity="0.55" />
      <line x1="27" y1="22.5" x2="27" y2="45.5" stroke="#93B4D8" strokeWidth="0.6" strokeOpacity="0.55" />
      <line x1="2.5" y1="30" x2="39.5" y2="30" stroke="#93B4D8" strokeWidth="0.6" strokeOpacity="0.55" />
      <line x1="2.5" y1="38" x2="39.5" y2="38" stroke="#93B4D8" strokeWidth="0.6" strokeOpacity="0.55" />
      <rect x="40" y="32" width="8" height="4" rx="0.8" fill="#64748B" />

      {/* Right Solar Wing */}
      <rect x="72" y="32" width="8" height="4" rx="0.8" fill="#64748B" />
      <rect x="80" y="22" width="38" height="24" rx="2" fill={`url(#${uid}-solar)`} stroke="#475569" strokeWidth="1.2" />
      <line x1="92.5" y1="22.5" x2="92.5" y2="45.5" stroke="#93B4D8" strokeWidth="0.6" strokeOpacity="0.55" />
      <line x1="105" y1="22.5" x2="105" y2="45.5" stroke="#93B4D8" strokeWidth="0.6" strokeOpacity="0.55" />
      <line x1="80.5" y1="30" x2="117.5" y2="30" stroke="#93B4D8" strokeWidth="0.6" strokeOpacity="0.55" />
      <line x1="80.5" y1="38" x2="117.5" y2="38" stroke="#93B4D8" strokeWidth="0.6" strokeOpacity="0.55" />

      {/* Top Comm Dish */}
      <line x1="60" y1="21" x2="60" y2="12" stroke="#475569" strokeWidth="1.8" />
      <path d="M51 12 Q60 19 69 12" stroke="#64748B" strokeWidth="2.2" fill={`url(#${uid}-dish)`} strokeLinecap="round" />
      <line x1="60" y1="13.5" x2="60" y2="7" stroke="#334155" strokeWidth="1.2" />
      <circle cx="60" cy="6.5" r="1.8" fill="#B3864B" />

      {/* Gold Rectangular Bus */}
      <rect x="47" y="20" width="26" height="28" rx="3" fill={`url(#${uid}-foil)`} stroke="#78511C" strokeWidth="1.2" />
      <rect x="49" y="22" width="22" height="6" rx="1.2" fill="#FFF8E6" fillOpacity="0.35" />
      <rect x="52" y="30" width="16" height="10" rx="1.5" fill="#1E293B" stroke="#475569" strokeWidth="0.9" />
      <circle cx="60" cy="35" r="2.8" fill="#0EA5E9" fillOpacity="0.8" />
      <circle cx="59.1" cy="34.1" r="0.9" fill="#FFFFFF" fillOpacity="0.9" />
      <circle cx="51" cy="44" r="1.4" fill="#22C55E" />

      {/* Nadir Optical Camera */}
      <path d="M55 48 L65 48 L67 56 L53 56 Z" fill="#334155" stroke="#1E293B" strokeWidth="1" />
      <rect x="52" y="56" width="16" height="4" rx="1" fill="#0F172A" />
      <ellipse cx="60" cy="60.2" rx="4.8" ry="1.6" fill="#38BDF8" fillOpacity="0.7" />
    </svg>
  );
}

// Shape 2: Hexagonal silver-platinum & teal-cyan SAR radar satellite with 4 swept angled fins
function RadarHexSatellite({ uid }: { uid: string }) {
  return (
    <svg
      viewBox="0 0 120 84"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full drop-shadow-[0_4px_10px_rgba(8,145,178,0.32)]"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`${uid}-hull`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F8FAFC" />
          <stop offset="52%" stopColor="#94A3B8" />
          <stop offset="100%" stopColor="#475569" />
        </linearGradient>
        <linearGradient id={`${uid}-fin`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0891B2" />
          <stop offset="55%" stopColor="#0E7490" />
          <stop offset="100%" stopColor="#164E63" />
        </linearGradient>
      </defs>

      {/* 4 Swept X-Shaped Teal-Cyan Solar Fins */}
      <g>
        <polygon points="48,34 12,12 18,6 52,29" fill={`url(#${uid}-fin)`} stroke="#67E8F9" strokeWidth="0.9" />
        <polygon points="72,34 108,12 102,6 68,29" fill={`url(#${uid}-fin)`} stroke="#67E8F9" strokeWidth="0.9" />
        <polygon points="48,48 12,70 18,76 52,53" fill={`url(#${uid}-fin)`} stroke="#67E8F9" strokeWidth="0.9" />
        <polygon points="72,48 108,70 102,76 68,53" fill={`url(#${uid}-fin)`} stroke="#67E8F9" strokeWidth="0.9" />
      </g>

      {/* Side-Mounted Flat SAR Radar Array Bar */}
      <rect x="30" y="61" width="60" height="7" rx="3.5" fill="#155E75" stroke="#22D3EE" strokeWidth="1.1" />
      <line x1="60" y1="56" x2="60" y2="61" stroke="#64748B" strokeWidth="2.4" />
      <circle cx="40" cy="64.5" r="1.3" fill="#67E8F9" />
      <circle cx="50" cy="64.5" r="1.3" fill="#67E8F9" />
      <circle cx="60" cy="64.5" r="1.3" fill="#67E8F9" />
      <circle cx="70" cy="64.5" r="1.3" fill="#67E8F9" />
      <circle cx="80" cy="64.5" r="1.3" fill="#67E8F9" />

      {/* Top Spire Antenna */}
      <line x1="60" y1="22" x2="60" y2="9" stroke="#334155" strokeWidth="1.8" />
      <circle cx="60" cy="8" r="2.6" fill="#06B6D4" stroke="#ECFEFF" strokeWidth="0.8" />

      {/* Hexagonal Silver-Platinum Core */}
      <polygon
        points="60,22 76,31 76,50 60,59 44,50 44,31"
        fill={`url(#${uid}-hull)`}
        stroke="#334155"
        strokeWidth="1.4"
      />
      <polygon points="60,27 71,33.5 71,47.5 60,54 49,47.5 49,33.5" fill="#0F172A" fillOpacity="0.82" />
      {/* Glowing Radar Core Ring */}
      <circle cx="60" cy="40.5" r="6.2" stroke="#22D3EE" strokeWidth="1.4" fill="#0891B2" fillOpacity="0.35" />
      <circle cx="60" cy="40.5" r="2.4" fill="#67E8F9" />
    </svg>
  );
}

// Shape 3: Round copper-coral & violet parabolic dish weather probe with vertical solar sail
function DishProbeSatellite({ uid }: { uid: string }) {
  return (
    <svg
      viewBox="0 0 120 82"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full drop-shadow-[0_4px_10px_rgba(124,58,237,0.3)]"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`${uid}-copper`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FDBA74" />
          <stop offset="50%" stopColor="#EA580C" />
          <stop offset="100%" stopColor="#9A3412" />
        </linearGradient>
        <linearGradient id={`${uid}-sail`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#7C3AED" />
          <stop offset="55%" stopColor="#4C1D95" />
          <stop offset="100%" stopColor="#312E81" />
        </linearGradient>
        <radialGradient id={`${uid}-parabola`} cx="38%" cy="32%" r="68%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="68%" stopColor="#E2E8F0" />
          <stop offset="100%" stopColor="#94A3B8" />
        </radialGradient>
      </defs>

      {/* Left Vertical Violet Solar Sail */}
      <rect x="6" y="10" width="22" height="58" rx="3" fill={`url(#${uid}-sail)`} stroke="#C4B5FD" strokeWidth="1.1" />
      <line x1="17" y1="10.5" x2="17" y2="67.5" stroke="#DDD6FE" strokeWidth="0.6" strokeOpacity="0.5" />
      <line x1="6.5" y1="24" x2="27.5" y2="24" stroke="#DDD6FE" strokeWidth="0.6" strokeOpacity="0.5" />
      <line x1="6.5" y1="39" x2="27.5" y2="39" stroke="#DDD6FE" strokeWidth="0.6" strokeOpacity="0.5" />
      <line x1="6.5" y1="54" x2="27.5" y2="54" stroke="#DDD6FE" strokeWidth="0.6" strokeOpacity="0.5" />
      <rect x="28" y="37" width="14" height="4" rx="1" fill="#64748B" />

      {/* Right Counterweight Magnetometer Boom */}
      <line x1="76" y1="39" x2="112" y2="39" stroke="#64748B" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="112" cy="39" r="3.5" fill="#F97316" stroke="#FFEDD5" strokeWidth="0.9" />
      <circle cx="96" cy="39" r="2" fill="#A78BFA" />

      {/* Large Top Parabolic Weather Dish */}
      <g>
        <path d="M40 24 Q58 6 76 24" stroke="#64748B" strokeWidth="2" fill={`url(#${uid}-parabola)`} />
        <ellipse cx="58" cy="24" rx="18" ry="5.5" fill={`url(#${uid}-parabola)`} stroke="#64748B" strokeWidth="1.1" />
        <line x1="58" y1="23" x2="58" y2="11" stroke="#475569" strokeWidth="1.4" />
        <circle cx="58" cy="10" r="2.2" fill="#F59E0B" />
      </g>

      {/* Round Copper-Coral Drum Body */}
      <circle cx="58" cy="44" r="19" fill={`url(#${uid}-copper)`} stroke="#7C2D12" strokeWidth="1.4" />
      {/* White Thermal Ring */}
      <circle cx="58" cy="44" r="13.5" fill="none" stroke="#FFF7ED" strokeWidth="1.6" strokeOpacity="0.65" />
      {/* Radiometer Eye */}
      <circle cx="58" cy="44" r="6.5" fill="#1E1B4B" stroke="#C4B5FD" strokeWidth="1.1" />
      <circle cx="58" cy="44" r="3" fill="#A78BFA" />
      <circle cx="56.8" cy="42.8" r="1" fill="#FFFFFF" />
      {/* Bottom Thruster Nozzle */}
      <path d="M52 62 L64 62 L66 69 L50 69 Z" fill="#334155" stroke="#0F172A" strokeWidth="1" />
    </svg>
  );
}

function SatelliteModel({ shape, uid }: { shape: SatelliteShape; uid: string }) {
  if (shape === "radar") {
    return <RadarHexSatellite uid={uid} />;
  }
  if (shape === "dish") {
    return <DishProbeSatellite uid={uid} />;
  }
  return <OpticalSatellite uid={uid} />;
}

function positionSatelliteElement(
  el: HTMLDivElement,
  angle: number,
  size: number,
  orbit: SatelliteOrbitConfig
) {
  const tiltRad = (orbit.tiltDeg * Math.PI) / 180;
  const cosT = Math.cos(tiltRad);
  const sinT = Math.sin(tiltRad);

  const rx = size * orbit.rxRatio;
  const ry = size * orbit.ryRatio;
  const baseWidth = Math.max(46, Math.min(82, size * 0.145));
  const satWidth = baseWidth * orbit.sizeFactor;
  const aspectRatio = orbit.shape === "optical" ? 72 / 120 : orbit.shape === "radar" ? 84 / 120 : 82 / 120;
  const satHeight = satWidth * aspectRatio;

  const rawX = Math.cos(angle) * rx;
  const rawY = Math.sin(angle) * ry;
  const x = rawX * cosT - rawY * sinT;
  const y = rawX * sinT + rawY * cosT;

  // depth: -1 (farthest behind globe) -> +1 (closest in front of globe)
  const depth = Math.sin(angle);
  const scale = 0.64 + 0.44 * ((depth + 1) / 2);
  // Subtle banking tilt aligned with each satellite's orbital axis
  const bankDeg = orbit.tiltDeg * 0.55 + Math.sin(angle) * 10 + Math.cos(angle) * 14 * orbit.direction;

  // Fade cleanly when passing behind the central translucent disk of the globe
  const distFromCenter = Math.hypot(x, y);
  const globeRadiusApprox = size * 0.41;
  let opacity = 1;
  if (depth < 0) {
    if (distFromCenter < globeRadiusApprox * 0.88) {
      opacity = 0;
    } else if (distFromCenter < globeRadiusApprox * 1.03) {
      opacity = (distFromCenter - globeRadiusApprox * 0.88) / (globeRadiusApprox * 0.15);
    } else {
      opacity = 0.76 + 0.24 * (1 + depth);
    }
  }

  el.style.width = `${satWidth}px`;
  el.style.height = `${satHeight}px`;
  el.style.transform = `translate3d(${size / 2 + x}px, ${size / 2 + y}px, 0) translate3d(-50%, -50%, 0) scale(${scale}) rotate(${bankDeg}deg)`;
  el.style.zIndex = depth >= 0 ? "20" : "0";
  el.style.opacity = opacity.toFixed(3);
}

const GLOBE_RADIUS = 39.8;
const GLOBE_THETA = 0.32;
const PRIME_MERIDIAN_SAMPLES = 48;
const PM_LABEL_LAT = (-11 * Math.PI) / 180; // Open South Atlantic band between Equator & Tropic of Capricorn

interface PrimeMeridianElements {
  frontPath: SVGPathElement | null;
  backPath: SVGPathElement | null;
  originDot: SVGCircleElement | null;
  label: SVGTextElement | null;
}

function projectGlobePoint(latRad: number, sRad: number) {
  const cosLat = Math.cos(latRad);
  const sinLat = Math.sin(latRad);
  const sinS = Math.sin(sRad);
  const cosS = Math.cos(sRad);
  const cosT = Math.cos(GLOBE_THETA);
  const sinT = Math.sin(GLOBE_THETA);

  const x = cosLat * sinS;
  const y = cosT * sinLat - sinT * cosLat * cosS;
  const z = sinT * sinLat + cosT * cosLat * cosS;

  return {
    svgX: 50 + GLOBE_RADIUS * x,
    svgY: 50 - GLOBE_RADIUS * y,
    z,
  };
}

function buildMeridianSegment(startLat: number, endLat: number, sRad: number) {
  let d = "";
  for (let i = 0; i <= PRIME_MERIDIAN_SAMPLES; i++) {
    const t = i / PRIME_MERIDIAN_SAMPLES;
    const lat = startLat + (endLat - startLat) * t;
    const { svgX, svgY } = projectGlobePoint(lat, sRad);
    d += `${i === 0 ? "M" : "L"}${svgX.toFixed(2)} ${svgY.toFixed(2)}`;
  }
  return d;
}

function updatePrimeMeridian(els: PrimeMeridianElements, phi: number) {
  // Matches COBE's shader & marker projection exactly: lon = 0° sits at s = phi + PI/2
  const s = phi + Math.PI / 2;
  const latHorizon = Math.atan2(-Math.cos(s), Math.tan(GLOBE_THETA));
  const halfPi = Math.PI / 2;

  if (els.frontPath) {
    els.frontPath.setAttribute("d", buildMeridianSegment(latHorizon, halfPi, s));
  }
  if (els.backPath) {
    els.backPath.setAttribute("d", buildMeridianSegment(-halfPi, latHorizon, s));
  }

  if (els.originDot) {
    const pt = projectGlobePoint(0, s);
    els.originDot.setAttribute("cx", pt.svgX.toFixed(2));
    els.originDot.setAttribute("cy", pt.svgY.toFixed(2));
    const opacity = pt.z > 0 ? Math.min(1, pt.z / 0.18) * 0.92 : 0;
    els.originDot.setAttribute("opacity", opacity.toFixed(3));
  }

  if (els.label) {
    const pt = projectGlobePoint(PM_LABEL_LAT, s);
    els.label.setAttribute("x", pt.svgX.toFixed(2));
    els.label.setAttribute("y", pt.svgY.toFixed(2));
    const opacity = pt.z > 0.16 ? Math.min(1, (pt.z - 0.16) / 0.28) * 0.9 : 0;
    els.label.setAttribute("opacity", opacity.toFixed(3));
  }
}

export interface GlobeProps {
  className?: string;
  config?: Partial<COBEOptions>;
}

export default function Globe({ className, config }: GlobeProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const satelliteRefs = useRef<(HTMLDivElement | null)[]>([]);
  const primeMeridianRefs = useRef<PrimeMeridianElements>({
    frontPath: null,
    backPath: null,
    originDot: null,
    label: null,
  });
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const getContainerSize = () =>
      containerRef.current?.offsetWidth || canvasRef.current?.offsetWidth || 480;

    let size = getContainerSize();
    // Start centered near India / Himalayas longitude (~79°E)
    let phi = -1.25;
    const angles = SATELLITE_ORBITS.map((orbit) => orbit.initialAngle);
    let lastTime = performance.now();
    let rafId: number | undefined;
    let globe: ReturnType<typeof createGlobe> | null = null;

    const updateAllSatellites = (currentSize: number) => {
      SATELLITE_ORBITS.forEach((orbit, idx) => {
        const el = satelliteRefs.current[idx];
        if (el) {
          positionSatelliteElement(el, angles[idx], currentSize, orbit);
        }
      });
    };

    updateAllSatellites(size);
    updatePrimeMeridian(primeMeridianRefs.current, phi);

    const canvas = canvasRef.current;
    if (canvas) {
      try {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        globe = createGlobe(canvas, {
          devicePixelRatio: dpr,
          width: size * dpr,
          height: size * dpr,
          phi,
          theta: GLOBE_THETA,
          dark: 0,
          diffuse: 1.15,
          mapSamples: 16000,
          mapBrightness: 5.5,
          baseColor: [0.95, 0.97, 1],
          markerColor: [0.15, 0.39, 0.92],
          glowColor: [0.85, 0.92, 1],
          opacity: 1,
          markers: config?.markers ?? DEFAULT_MARKERS,
          arcs: config?.arcs ?? [],
          ...config,
        });
      } catch {
        setWebglUnavailable(true);
      }
    }

    const animate = (now: number) => {
      const dt = Math.min(now - lastTime, 64);
      lastTime = now;

      const nextSize = getContainerSize();
      const resized = nextSize !== size;
      if (resized) {
        size = nextSize;
      }

      if (!prefersReducedMotion) {
        phi += 0.0028;
        SATELLITE_ORBITS.forEach((orbit, idx) => {
          const speed = (Math.PI * 2) / orbit.periodMs;
          angles[idx] = (angles[idx] + orbit.direction * dt * speed + Math.PI * 2) % (Math.PI * 2);
        });
      }

      updateAllSatellites(size);
      updatePrimeMeridian(primeMeridianRefs.current, phi);

      if (globe) {
        if (resized) {
          const dpr = Math.min(window.devicePixelRatio || 1, 2);
          globe.update({ phi, width: size * dpr, height: size * dpr });
        } else if (!prefersReducedMotion) {
          globe.update({ phi });
        }
      }

      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(animate);
      }
    };

    const timer = window.setTimeout(() => {
      if (canvasRef.current) {
        canvasRef.current.style.opacity = "1";
      }
    }, 60);

    if (!prefersReducedMotion) {
      rafId = requestAnimationFrame(animate);
    }

    const handleResize = () => {
      const nextSize = getContainerSize();
      size = nextSize;
      updateAllSatellites(size);
      if (globe && canvasRef.current) {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        globe.update({ width: size * dpr, height: size * dpr });
      }
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("resize", handleResize);
      if (rafId !== undefined) cancelAnimationFrame(rafId);
      globe?.destroy();
    };
  }, [config]);

  return (
    <div
      ref={containerRef}
      className={cn(
        "relative isolate w-[340px] h-[340px] sm:w-[440px] sm:h-[440px] lg:w-[560px] lg:h-[560px] aspect-square overflow-visible",
        className
      )}
      aria-hidden="true"
    >
      {/* 3 distinct satellites revolving on different orbital axes */}
      {SATELLITE_ORBITS.map((orbit, idx) => (
        <div
          key={orbit.id}
          ref={(el) => {
            satelliteRefs.current[idx] = el;
          }}
          className="absolute top-0 left-0 pointer-events-none will-change-transform"
          style={{ zIndex: 20 }}
        >
          <SatelliteModel uid={orbit.id} shape={orbit.shape} />
        </div>
      ))}

      {/* North Pole Pin (in front of the upper tilted polar cap, aligned to theta=0.32) */}
      <svg
        viewBox="0 0 100 100"
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{ zIndex: 20, transform: "rotate(23.44deg)", transformOrigin: "50% 50%" }}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="poleRodNorth" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#475569" />
            <stop offset="45%" stopColor="#CBD5E1" />
            <stop offset="100%" stopColor="#334155" />
          </linearGradient>
          {/* Exact 3D front-arc paths (R=39.8, theta=0.32) for upright latitude labels */}
          <path id="tropicCancerFrontPath" d="M 13.86 33.32 A 36.52 11.49 0 1 0 86.14 33.32" />
          <path id="equatorFrontPath" d="M 10.2 50 A 39.8 12.52 0 0 0 89.8 50" />
          <path id="tropicCapricornFrontPath" d="M 13.86 66.68 A 36.52 11.49 0 0 0 86.14 66.68" />
        </defs>
        {/* Base flange on surface at (50, 12.1) */}
        <ellipse cx="50" cy="12.1" rx="2.6" ry="0.9" fill="#334155" fillOpacity="0.45" />
        <line x1="50" y1="12.1" x2="50" y2="4.4" stroke="url(#poleRodNorth)" strokeWidth="0.9" strokeLinecap="round" />
        {/* North finial */}
        <circle cx="50" cy="3.6" r="2.2" fill="#DC2626" stroke="#FFFFFF" strokeWidth="0.55" />
        <text
          x="50"
          y="4.45"
          textAnchor="middle"
          fontSize="2.55"
          fontWeight="800"
          fill="#FFFFFF"
          fontFamily="ui-sans-serif, system-ui, sans-serif"
        >
          N
        </text>
        {/* Front Tropic of Cancer arc (+23.44°N, R=39.8, theta=0.32) */}
        <path
          d="M 13.86 33.32 A 36.52 11.49 0 1 0 86.14 33.32"
          fill="none"
          stroke="#B3864B"
          strokeWidth="0.46"
          strokeOpacity="0.68"
          strokeDasharray="1.5 1.1"
          strokeLinecap="round"
        />
        <text
          dy="-0.85"
          fontSize="1.9"
          fontWeight="600"
          fill="#7C5A2B"
          fillOpacity="0.88"
          stroke="#FFFFFF"
          strokeWidth="0.42"
          strokeOpacity="0.82"
          paintOrder="stroke"
          letterSpacing="0.06"
          fontFamily="ui-sans-serif, system-ui, sans-serif"
        >
          <textPath href="#tropicCancerFrontPath" startOffset="50%" textAnchor="middle">
            Tropic of Cancer
          </textPath>
        </text>
        {/* Front Equator arc (curves downward across the front hemisphere, R=40, theta=0.32) */}
        <path
          d="M 10.2 50 A 39.8 12.52 0 0 0 89.8 50"
          fill="none"
          stroke="#B3864B"
          strokeWidth="0.55"
          strokeOpacity="0.72"
          strokeDasharray="2.2 1.2"
          strokeLinecap="round"
        />
        <text
          dy="-0.85"
          fontSize="1.9"
          fontWeight="600"
          fill="#7C5A2B"
          fillOpacity="0.88"
          stroke="#FFFFFF"
          strokeWidth="0.42"
          strokeOpacity="0.82"
          paintOrder="stroke"
          letterSpacing="0.06"
          fontFamily="ui-sans-serif, system-ui, sans-serif"
        >
          <textPath href="#equatorFrontPath" startOffset="50%" textAnchor="middle">
            Equator
          </textPath>
        </text>
        {/* Front Tropic of Capricorn arc (-23.44°S, R=39.8, theta=0.32) */}
        <path
          d="M 13.86 66.68 A 36.52 11.49 0 0 0 86.14 66.68"
          fill="none"
          stroke="#B3864B"
          strokeWidth="0.46"
          strokeOpacity="0.68"
          strokeDasharray="1.5 1.1"
          strokeLinecap="round"
        />
        <text
          dy="-0.85"
          fontSize="1.9"
          fontWeight="600"
          fill="#7C5A2B"
          fillOpacity="0.88"
          stroke="#FFFFFF"
          strokeWidth="0.42"
          strokeOpacity="0.82"
          paintOrder="stroke"
          letterSpacing="0.06"
          fontFamily="ui-sans-serif, system-ui, sans-serif"
        >
          <textPath href="#tropicCapricornFrontPath" startOffset="50%" textAnchor="middle">
            Tropic of Capricorn
          </textPath>
        </text>
        {/* Revolving Prime Meridian front arc (0° longitude, locked to COBE's phi) */}
        <path
          ref={(el) => {
            primeMeridianRefs.current.frontPath = el;
          }}
          fill="none"
          stroke="#B3864B"
          strokeWidth="0.52"
          strokeOpacity="0.72"
          strokeDasharray="2 1.2"
          strokeLinecap="round"
        />
        <circle
          ref={(el) => {
            primeMeridianRefs.current.originDot = el;
          }}
          r="0.75"
          fill="#B3864B"
          stroke="#FFFFFF"
          strokeWidth="0.35"
          opacity="0"
        />
        <text
          ref={(el) => {
            primeMeridianRefs.current.label = el;
          }}
          textAnchor="middle"
          fontSize="1.9"
          fontWeight="600"
          fill="#7C5A2B"
          stroke="#FFFFFF"
          strokeWidth="0.42"
          strokeOpacity="0.85"
          paintOrder="stroke"
          letterSpacing="0.05"
          fontFamily="ui-sans-serif, system-ui, sans-serif"
          opacity="0"
        >
          Prime Meridian
        </text>
      </svg>

      {/* South Pole Pin (behind the lower limb, emerging cleanly underneath) */}
      <svg
        viewBox="0 0 100 100"
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{ zIndex: 0, transform: "rotate(23.44deg)", transformOrigin: "50% 50%" }}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="poleRodSouth" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#334155" />
            <stop offset="45%" stopColor="#94A3B8" />
            <stop offset="100%" stopColor="#1E293B" />
          </linearGradient>
        </defs>
        <line x1="50" y1="86.5" x2="50" y2="95.4" stroke="url(#poleRodSouth)" strokeWidth="0.9" strokeLinecap="round" />
        {/* South finial */}
        <circle cx="50" cy="96.4" r="2.2" fill="#1E3A8A" stroke="#FFFFFF" strokeWidth="0.55" />
        <text
          x="50"
          y="97.25"
          textAnchor="middle"
          fontSize="2.55"
          fontWeight="800"
          fill="#FFFFFF"
          fontFamily="ui-sans-serif, system-ui, sans-serif"
        >
          S
        </text>
        {/* Back Tropic of Cancer arc (hidden behind northern hemisphere) */}
        <path
          d="M 13.86 33.32 A 36.52 11.49 0 0 1 86.14 33.32"
          fill="none"
          stroke="#B3864B"
          strokeWidth="0.38"
          strokeOpacity="0.26"
          strokeDasharray="1.4 1.6"
          strokeLinecap="round"
        />
        {/* Back Equator arc (curves upward behind the globe for 3D depth) */}
        <path
          d="M 10.2 50 A 39.8 12.52 0 0 1 89.8 50"
          fill="none"
          stroke="#B3864B"
          strokeWidth="0.45"
          strokeOpacity="0.32"
          strokeDasharray="1.8 1.6"
          strokeLinecap="round"
        />
        {/* Back Tropic of Capricorn arc (hidden behind southern hemisphere) */}
        <path
          d="M 13.86 66.68 A 36.52 11.49 0 1 1 86.14 66.68"
          fill="none"
          stroke="#B3864B"
          strokeWidth="0.38"
          strokeOpacity="0.26"
          strokeDasharray="1.4 1.6"
          strokeLinecap="round"
        />
        {/* Revolving Prime Meridian back arc (hidden behind the globe for 3D depth) */}
        <path
          ref={(el) => {
            primeMeridianRefs.current.backPath = el;
          }}
          fill="none"
          stroke="#B3864B"
          strokeWidth="0.42"
          strokeOpacity="0.28"
          strokeDasharray="1.6 1.6"
          strokeLinecap="round"
        />
      </svg>

      {/* Earth Sphere (23.44° axial tilt) */}
      {webglUnavailable ? (
        <div
          className="relative z-10 flex items-center justify-center w-full h-full"
          style={{ transform: "rotate(23.44deg)", transformOrigin: "50% 50%" }}
        >
          <svg viewBox="0 0 200 200" className="w-full h-full text-slate-400/25">
            <defs>
              <radialGradient id="globeFallbackGrad" cx="40%" cy="35%" r="65%">
                <stop offset="0%" stopColor="#F8FAFC" />
                <stop offset="70%" stopColor="#E2E8F0" />
                <stop offset="100%" stopColor="#CBD5E1" />
              </radialGradient>
            </defs>
            <circle cx="100" cy="100" r="88" fill="url(#globeFallbackGrad)" stroke="currentColor" strokeWidth="1" />
            <ellipse cx="100" cy="100" rx="88" ry="30" fill="none" stroke="currentColor" strokeWidth="0.75" />
            <ellipse cx="100" cy="100" rx="88" ry="60" fill="none" stroke="currentColor" strokeWidth="0.75" />
            <ellipse cx="100" cy="100" rx="34" ry="88" fill="none" stroke="currentColor" strokeWidth="0.75" />
            <ellipse cx="100" cy="100" rx="64" ry="88" fill="none" stroke="currentColor" strokeWidth="0.75" />
            <line x1="12" y1="100" x2="188" y2="100" stroke="currentColor" strokeWidth="0.75" />
            <line x1="100" y1="12" x2="100" y2="188" stroke="currentColor" strokeWidth="0.75" />
            <circle cx="122" cy="68" r="4" fill="#2563EB" opacity="0.85" />
          </svg>
        </div>
      ) : (
        <canvas
          ref={canvasRef}
          className="relative z-10 w-full h-full opacity-0 transition-opacity duration-700 [contain:layout_paint_size]"
          style={{ transform: "rotate(23.44deg)", transformOrigin: "50% 50%" }}
        />
      )}
    </div>
  );
}
