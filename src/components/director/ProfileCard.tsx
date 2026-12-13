import React, { useState, useEffect, useRef } from 'react';
import {
  MapPin,
  Linkedin,
  Github,
  ShieldCheck,
  Code2,
} from 'lucide-react';
import { DirectorProfile } from '../../types';
import { LiquidMetalSurface } from '../ui/liquid-metal';

interface ProfileCardProps {
  profile: DirectorProfile;
}

export const ProfileCard: React.FC<ProfileCardProps> = ({ profile }) => {
  const [imageFailed, setImageFailed] = useState(false);
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const cardRef = useRef<HTMLDivElement>(null);
  const vantaGlobeRef = useRef<{ destroy: () => void } | null>(null);

  // Cycling/typing role line
  useEffect(() => {
    if (!profile.roles || profile.roles.length === 0) return;
    const interval = setInterval(() => {
      setCurrentRoleIndex((prev) => (prev + 1) % profile.roles.length);
    }, 2800);
    return () => clearInterval(interval);
  }, [profile.roles]);

  // Initialize Vanta.Globe 3D geospatial animation (Desktop only for GPU memory safety)
  useEffect(() => {
    let isMounted = true;

    const initGlobe = () => {
      if (!isMounted || !cardRef.current || vantaGlobeRef.current || window.innerWidth < 768) return;
      const win = window as unknown as {
        VANTA?: {
          GLOBE: (options: Record<string, unknown>) => { destroy: () => void };
        };
      };

      if (win.VANTA && typeof win.VANTA.GLOBE === 'function') {
        try {
          vantaGlobeRef.current = win.VANTA.GLOBE({
            el: cardRef.current,
            mouseControls: true,
            touchControls: true,
            gyroControls: false,
            minHeight: 200.0,
            minWidth: 200.0,
            scale: 1.0,
            scaleMobile: 1.0,
            color: 0x60a5fa,
            backgroundColor: 0x071024,
            size: 1.07,
          });
        } catch (err) {
          console.warn('Vanta Globe initialization note:', err);
        }
      }
    };

    const win = window as unknown as { VANTA?: { GLOBE?: unknown } };
    if (win.VANTA?.GLOBE) {
      initGlobe();
    } else {
      const interval = setInterval(() => {
        const currentWin = window as unknown as { VANTA?: { GLOBE?: unknown } };
        if (currentWin.VANTA?.GLOBE) {
          clearInterval(interval);
          initGlobe();
        }
      }, 100);

      const timeout = setTimeout(() => {
        clearInterval(interval);
      }, 6000);

      return () => {
        isMounted = false;
        clearInterval(interval);
        clearTimeout(timeout);
        if (vantaGlobeRef.current) {
          vantaGlobeRef.current.destroy();
          vantaGlobeRef.current = null;
        }
      };
    }

    return () => {
      isMounted = false;
      if (vantaGlobeRef.current) {
        vantaGlobeRef.current.destroy();
        vantaGlobeRef.current = null;
      }
    };
  }, []);

  return (
    <LiquidMetalSurface
      roundedClassName="rounded-3xl"
      className="w-full shadow-2xl !p-[3px]"
      innerClassName="relative overflow-hidden"
      metalConfig={{ colorBack: '#3b82f6', colorTint: '#93c5fd' }}
    >
      <div
        ref={cardRef}
        className="relative w-full p-6 sm:p-8 lg:p-10 overflow-hidden"
      >
        {/* Background ambient lighting blobs (Desktop only) */}
        <div className="hidden md:block absolute top-0 right-0 w-80 h-80 bg-blue-500/15 rounded-full blur-3xl pointer-events-none z-[1]" />
        <div className="hidden md:block absolute bottom-0 left-0 w-80 h-80 bg-sky-500/15 rounded-full blur-3xl pointer-events-none z-[1]" />

        <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 lg:gap-12 items-center">
        {/* Left Column on Desktop: Content (Name, Designation, Roles, Bio, Location, Buttons) */}
        <div className="order-2 md:order-1 md:col-span-7 space-y-5 text-left md:pr-4">
          {/* Eyebrow / Organization Mandate */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-950/60 border border-rose-800/60 text-rose-200 text-xs font-semibold uppercase tracking-wider font-['Poppins'] shadow-xs shadow-rose-950/40">
              <ShieldCheck className="w-3.5 h-3.5 text-rose-400" />
              <span>Executive Leadership</span>
            </span>

            <div className="inline-flex items-center gap-1 text-xs text-slate-300 font-medium">
              <MapPin className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span>{profile.location}</span>
            </div>
          </div>

          {/* Name & Designation */}
          <div>
            <h3 className="text-2xl xs:text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white font-['Poppins'] tracking-tight break-words">
              {profile.name}
            </h3>
            <p className="text-xs sm:text-base text-emerald-300 font-medium font-['Poppins'] mt-1 break-words">
              {profile.designation} &bull; <span className="text-white font-medium">{profile.company}</span>
            </p>
          </div>

          {/* Rotating Role Line with dynamic typing effect */}
          <div className="min-h-[32px] flex flex-wrap items-center gap-2 text-xs sm:text-sm text-slate-300 font-medium">
            <span className="text-sky-300 font-semibold uppercase tracking-wider text-[11px] font-['Poppins']">
              Focus:
            </span>
            <LiquidMetalSurface
              roundedClassName="rounded-lg"
              className="inline-block shadow-sm shadow-blue-950/40"
              innerClassName="inline-flex items-center gap-1.5 px-3 py-1 text-white font-mono text-xs sm:text-sm"
              metalConfig={{ colorBack: '#3b82f6', colorTint: '#93c5fd' }}
            >
              <Code2 className="relative z-10 w-3.5 h-3.5 text-sky-300 shrink-0" />
              <span className="relative z-10 transition-all duration-300">
                {profile.roles[currentRoleIndex]}
              </span>
            </LiquidMetalSurface>
          </div>

          {/* Bio Paragraphs */}
          <div className="space-y-3 text-white text-sm sm:text-[15px] leading-relaxed">
            {profile.bio.map((para, idx) => (
              <p key={idx} className="font-normal text-white">
                {para}
              </p>
            ))}
          </div>

          {/* Action Buttons: LinkedIn, GitHub */}
          <div className="pt-3 flex flex-wrap items-center gap-3">
            {/* LinkedIn */}
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-white/10 hover:bg-white/15 border border-white/15 text-white font-medium text-xs sm:text-sm transition-all shadow-xs cursor-pointer"
              title="Connect on LinkedIn"
              aria-label="Director LinkedIn Profile"
            >
              <Linkedin className="w-4 h-4 text-[#0A66C2]" />
              <span>LinkedIn</span>
            </a>

            {/* GitHub */}
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-white/10 hover:bg-white/15 border border-white/15 text-white font-medium text-xs sm:text-sm transition-all shadow-xs cursor-pointer"
              title="Explore GitHub Repositories"
              aria-label="Director GitHub Profile"
            >
              <Github className="w-4 h-4 text-slate-200" />
              <span>GitHub</span>
            </a>
          </div>
        </div>

        {/* Right Column on Desktop: Portrait with Liquid Metal Frame & Floating Badge */}
        <div className="order-1 md:order-2 md:col-span-5 flex flex-col items-center md:items-center justify-center">
          <div className="relative group">
            {/* Ambient Cobalt Glow Ring */}
            <div className="absolute -inset-2 rounded-3xl bg-gradient-to-tr from-blue-600 via-sky-400 to-blue-400 opacity-55 blur-md group-hover:opacity-85 transition duration-500" />

            {/* Liquid Metal Portrait Frame */}
            <LiquidMetalSurface
              roundedClassName="rounded-2xl"
              className="relative w-48 h-56 xs:w-56 xs:h-64 sm:w-64 sm:h-72 lg:w-72 lg:h-80 max-w-[calc(100vw-80px)] !p-[3px] shadow-2xl shadow-blue-950/60"
              innerClassName="relative overflow-hidden bg-slate-950 flex items-center justify-center"
              metalConfig={{ colorBack: '#3b82f6', colorTint: '#93c5fd' }}
            >
              {!imageFailed ? (
                <img
                  src={
                    profile.avatarUrl.startsWith('src/')
                      ? '/' + profile.avatarUrl.replace(/^src\//, '')
                      : profile.avatarUrl
                  }
                  alt={profile.name}
                  width="288"
                  height="320"
                  loading="lazy"
                  decoding="async"
                  onError={() => setImageFailed(true)}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
              ) : (
                /* Fallback Initials Avatar with Stylized Tech Backdrop */
                <div className="w-full h-full bg-gradient-to-br from-[#0F172A] via-[#1E1B4B] to-[#0A0F1D] flex flex-col items-center justify-center text-center p-6 select-none">
                  <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center text-white font-extrabold text-4xl shadow-xl shadow-cyan-500/20 font-['Poppins'] tracking-wider mb-3">
                    {profile.avatarFallbackInitials}
                  </div>
                  <span className="text-sm font-bold text-white font-['Poppins']">
                    {profile.name}
                  </span>
                  <span className="text-xs text-cyan-300/90 mt-1">
                    Geospatial Technologist
                  </span>
                </div>
              )}

              {/* Subtle glass reflection highlight */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent pointer-events-none z-[4]" />
            </LiquidMetalSurface>

            {/* Floating Liquid Metal Badge */}
            <div className="absolute -bottom-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap z-20">
              <LiquidMetalSurface
                roundedClassName="rounded-full"
                className="shadow-lg shadow-blue-950/50"
                innerClassName="px-4 py-1.5 flex items-center gap-1.5"
                metalConfig={{ colorBack: '#3b82f6', colorTint: '#93c5fd' }}
              >
                <span className="relative z-10 w-2 h-2 rounded-full bg-sky-300" />
                <span className="relative z-10 text-xs font-bold text-white font-['Poppins'] tracking-wide">
                  Founder &amp; Director
                </span>
              </LiquidMetalSurface>
            </div>
            </div>
          </div>
        </div>
      </div>
    </LiquidMetalSurface>
  );
};
