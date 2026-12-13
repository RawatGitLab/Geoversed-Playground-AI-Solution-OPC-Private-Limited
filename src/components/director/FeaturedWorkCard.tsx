import React, { useState } from 'react';
import {
  Layers,
  ArrowUpRight,
  CheckCircle,
  Github,
  Calendar,
  ShieldCheck,
  ChevronDown,
} from 'lucide-react';
import { FeaturedWorkItem } from '../../types';
import { LiquidMetalSurface } from '../ui/liquid-metal';

interface FeaturedWorkCardProps {
  item: FeaturedWorkItem;
  index: number;
}

export const FeaturedWorkCard: React.FC<FeaturedWorkCardProps> = ({ item, index }) => {
  const [imgError, setImgError] = useState(false);
  const [showBrief, setShowBrief] = useState(false);
  const primaryUrl = item.demoUrl || item.linkUrl;
  const cardNumber = String(index + 1).padStart(2, '0');
  const keyFeatures = item.details?.keyFeatures ?? [];
  const roleAndImpact = item.details?.roleAndImpact;
  const hasDetails = keyFeatures.length > 0 || Boolean(roleAndImpact);

  return (
    <article className="h-full">
      <LiquidMetalSurface
        roundedClassName="rounded-3xl"
        className="w-full h-full hover:-translate-y-1.5 transition-transform duration-300 group"
        innerClassName="flex flex-col justify-between p-5 sm:p-6 lg:p-7 h-full"
        metalConfig={{ colorBack: '#3b82f6', colorTint: '#93c5fd' }}
      >
        {/* Top & Body Content */}
        <div className="relative z-10 flex flex-col">
          {/* Card Index, Meta & Outcome Metric */}
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="inline-flex items-center justify-center px-2.5 py-0.5 rounded-lg bg-white/10 border border-white/20 text-sky-200 text-xs font-bold font-mono tracking-wider">
                {cardNumber}
              </span>

              {item.category && item.category.trim() !== '' && (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-lg bg-cyan-500/15 border border-cyan-400/30 text-cyan-200 text-xs font-semibold uppercase tracking-wider font-['Poppins']">
                  <Layers className="w-3.5 h-3.5 text-cyan-300" />
                  <span>{item.category}</span>
                </span>
              )}

              {item.verified && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-blue-500/15 border border-blue-300/30 text-blue-200 text-[11px] font-semibold">
                  <ShieldCheck className="w-3 h-3 text-sky-300" />
                  <span>Verified</span>
                </span>
              )}

              {item.period && (
                <span className="inline-flex items-center gap-1 text-xs text-slate-300 font-mono text-[11px]">
                  <Calendar className="w-3.5 h-3.5 text-sky-300/90" />
                  <span>{item.period}</span>
                </span>
              )}
            </div>

            {item.metrics && (
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-300 bg-emerald-500/15 px-2.5 py-1 rounded-lg border border-emerald-400/30 font-mono">
                <CheckCircle className="w-3 h-3 text-emerald-300 shrink-0" />
                <span>{item.metrics}</span>
              </span>
            )}
          </div>

          {/* Project Thumbnail Image */}
          {item.image && !imgError && (
            <div className="relative w-full aspect-[16/9] mb-5 rounded-2xl overflow-hidden border border-white/15 bg-slate-950 shadow-md group/img">
              <img
                src={item.image.startsWith('src/') ? '/' + item.image.replace(/^src\//, '') : item.image}
                alt={item.title}
                onError={() => setImgError(true)}
                className="w-full h-full object-cover object-top group-hover/img:scale-[1.03] transition-transform duration-500"
                loading="lazy"
                decoding="async"
                width={640}
                height={360}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent pointer-events-none" />
            </div>
          )}

          {/* Title */}
          <h4 className="text-lg sm:text-xl font-bold text-white group-hover:text-sky-200 transition-colors font-['Poppins'] mb-2.5 leading-snug">
            {item.title}
          </h4>

          {/* Description */}
          <p className="text-sm text-slate-200/90 leading-relaxed">
            {item.description}
          </p>

          {/* Expandable Technical Brief */}
          {hasDetails && showBrief && (
            <div className="mt-4 pt-4 border-t border-white/15 space-y-3 text-xs sm:text-sm text-slate-200/90">
              {keyFeatures.length > 0 && (
                <ul className="space-y-1.5 list-disc pl-4 marker:text-sky-300">
                  {keyFeatures.map((feature, i) => (
                    <li key={i} className="leading-relaxed">
                      {feature}
                    </li>
                  ))}
                </ul>
              )}
              {roleAndImpact && (
                <p className="text-xs text-sky-100/90 bg-slate-950/40 border border-white/10 rounded-xl p-3 leading-relaxed">
                  <span className="font-semibold text-sky-300">Impact: </span>
                  {roleAndImpact}
                </p>
              )}
            </div>
          )}
        </div>

      {/* Footer Actions */}
      <div className="relative z-10 mt-6 pt-4 border-t border-white/15">
        {item.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-4">
            {item.tags.slice(0, 6).map((tag) => (
              <span
                key={tag}
                className="text-[11px] px-2 py-0.5 rounded-md bg-slate-900/80 text-slate-200 border border-white/15 font-mono"
              >
                #{tag}
              </span>
            ))}
            {item.tags.length > 6 && (
              <span className="text-[11px] px-2 py-0.5 rounded-md bg-slate-900/50 text-slate-300 border border-white/10 font-mono">
                +{item.tags.length - 6}
              </span>
            )}
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 flex-wrap">
            {primaryUrl && (
              <a
                href={primaryUrl}
                target={primaryUrl.startsWith('http') ? '_blank' : '_self'}
                rel={primaryUrl.startsWith('http') ? 'noopener noreferrer' : undefined}
                onClick={(e) => {
                  if (primaryUrl.startsWith('#')) {
                    e.preventDefault();
                    const target = document.querySelector(primaryUrl);
                    if (target) {
                      target.scrollIntoView({ behavior: 'smooth' });
                      window.history.pushState(null, '', primaryUrl);
                    }
                  }
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-semibold text-white transition-all cursor-pointer font-['Poppins'] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
                aria-label={`Explore live portal of ${item.title}`}
              >
                <span>{item.demoUrl ? 'Live Portal' : 'Explore Impact'}</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            )}

            {hasDetails && (
              <button
                type="button"
                onClick={() => setShowBrief((prev) => !prev)}
                aria-expanded={showBrief}
                className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-slate-950/40 hover:bg-slate-950/65 border border-white/15 text-xs font-medium text-sky-200 hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
              >
                <span>{showBrief ? 'Hide Brief' : 'Project Brief'}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    showBrief ? 'rotate-180' : ''
                  }`}
                />
              </button>
            )}
          </div>

          {item.githubUrl && (
            <a
              href={item.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs text-slate-200 hover:text-white transition-colors py-2 px-3 rounded-xl bg-white/5 hover:bg-white/15 border border-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
              title="View GitHub Repository"
              aria-label={`View GitHub Repository for ${item.title}`}
            >
              <Github className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </a>
          )}
        </div>
      </div>
      </LiquidMetalSurface>
    </article>
  );
};
