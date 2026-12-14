import React, { useState, useEffect, useRef } from 'react';
import { ExternalLink, FileText, FolderKanban, Layers } from 'lucide-react';
import { PROJECTS_DATA } from '../data/servicesData';
import { DIRECTOR_FEATURED_WORK } from '../data/directorData';
import { FeaturedWork3DShowcase } from './director/FeaturedWork3DShowcase';
import { useLanguage } from '../i18n/LanguageContext';
import { LiquidMetalSurface } from './ui/liquid-metal';

interface ProjectsSectionProps {
  onOpenQuote: () => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ onOpenQuote }) => {
  const { t, language } = useLanguage();
  const [activeFilter, setActiveFilter] = useState('All');
  const sectionRef = useRef<HTMLElement>(null);
  const vantaTopologyRef = useRef<{ destroy: () => void } | null>(null);

  // Initialize Vanta.Topology background animation on tablet/desktop
  useEffect(() => {
    let isMounted = true;

    const initTopology = () => {
      if (!isMounted || !sectionRef.current || vantaTopologyRef.current) return;
      if (typeof window !== 'undefined' && window.innerWidth < 768) return;
      const win = window as unknown as {
        p5?: unknown;
        VANTA?: {
          TOPOLOGY: (options: Record<string, unknown>) => { destroy: () => void };
        };
      };

      if (win.p5 && win.VANTA && typeof win.VANTA.TOPOLOGY === 'function') {
        try {
          vantaTopologyRef.current = win.VANTA.TOPOLOGY({
            el: sectionRef.current,
            mouseControls: true,
            touchControls: true,
            gyroControls: false,
            minHeight: 200.0,
            minWidth: 200.0,
            scale: 1.0,
            scaleMobile: 1.0,
          });
        } catch (err) {
          console.warn('Vanta Topology initialization note:', err);
        }
      }
    };

    const win = window as unknown as { p5?: unknown; VANTA?: { TOPOLOGY?: unknown } };
    if (win.p5 && win.VANTA?.TOPOLOGY) {
      initTopology();
    } else {
      const interval = setInterval(() => {
        const currentWin = window as unknown as { p5?: unknown; VANTA?: { TOPOLOGY?: unknown } };
        if (currentWin.p5 && currentWin.VANTA?.TOPOLOGY) {
          clearInterval(interval);
          initTopology();
        }
      }, 100);

      const timeout = setTimeout(() => {
        clearInterval(interval);
      }, 8000);

      return () => {
        isMounted = false;
        clearInterval(interval);
        clearTimeout(timeout);
        if (vantaTopologyRef.current) {
          vantaTopologyRef.current.destroy();
          vantaTopologyRef.current = null;
        }
      };
    }

    return () => {
      isMounted = false;
      if (vantaTopologyRef.current) {
        vantaTopologyRef.current.destroy();
        vantaTopologyRef.current = null;
      }
    };
  }, []);

  // The first three project divs were moved to section#insights (Knowledge Hub / Publications)
  const remainingProjects = PROJECTS_DATA.slice(3);

  const filteredProjects =
    activeFilter === 'All'
      ? remainingProjects
      : remainingProjects.filter((p) => p.category === activeFilter);

  const filterCategories = [
    { key: 'All', labelEn: 'All', labelHi: 'सभी' },
    { key: 'Infrastructure', labelEn: 'Infrastructure', labelHi: 'बुनियादी ढाँचा' },
    { key: 'Hydrology', labelEn: 'Hydrology', labelHi: 'जल विज्ञान' },
    { key: 'Environment', labelEn: 'Environment', labelHi: 'पर्यावरण' },
  ];

  return (
    <section ref={sectionRef} id="projects" className="relative py-20 lg:py-24 bg-[#F5E4E4] md:bg-[#002222] border-t border-[#800000]/10 md:border-emerald-950 overflow-hidden">
      <div className="relative z-10 w-full px-4 sm:px-8 lg:px-12">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-50 border border-blue-200/60 text-blue-600 text-xs font-semibold tracking-wider uppercase mb-3 font-['Poppins']">
              <FolderKanban className="w-3.5 h-3.5" />
              <span>{t('projects.badge')}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 md:text-white font-['Poppins'] tracking-tight md:drop-shadow-md">
              {t('projects.title')}
            </h2>
            <p className="text-slate-600 md:text-slate-200 text-sm sm:text-base mt-2 max-w-xl md:drop-shadow-xs">
              {t('projects.subtitle')}
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-2 flex-wrap">
            {filterCategories.map((filter) => (
              <button
                key={filter.key}
                onClick={() => setActiveFilter(filter.key)}
                className={`text-xs sm:text-sm font-semibold px-4 py-2 rounded-full transition-all duration-200 cursor-pointer ${
                  activeFilter === filter.key
                    ? 'bg-blue-600 text-white shadow-sm shadow-blue-500/20'
                    : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200/80'
                }`}
              >
                {language === 'hi' ? filter.labelHi : filter.labelEn}
              </button>
            ))}
          </div>
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {filteredProjects.map((item) => (
            <LiquidMetalSurface
              key={item.id}
              id={`project-card-${item.id}`}
              roundedClassName="rounded-2xl"
              className="h-full hover:-translate-y-1.5 transition-transform duration-300 group scroll-mt-24 shadow-lg"
              innerClassName="p-6 flex flex-col justify-between h-full"
              metalConfig={{ colorBack: '#3b82f6', colorTint: '#93c5fd' }}
            >
              <div className="relative z-10">
                <div className="flex items-center justify-between text-xs font-semibold mb-3 gap-2">
                  <span className="uppercase tracking-wider text-sky-200 bg-sky-500/15 px-2.5 py-0.5 rounded-full border border-sky-400/30 font-semibold">
                    {item.category}
                  </span>
                  <span className="bg-white/10 px-2 py-0.5 rounded border border-white/15 text-slate-200 font-medium">
                    {item.region}
                  </span>
                </div>

                {item.reportUrl && (
                  <div className="mb-3">
                    <a
                      id={`project-report-btn-${item.id}`}
                      href={item.reportUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-sky-500/15 hover:bg-blue-500 text-sky-200 hover:text-white font-semibold text-xs transition-all duration-200 border border-sky-400/30 shadow-2xs cursor-pointer group/btn"
                      title="Open Technical Research Report (PDF)"
                    >
                      <FileText className="w-3.5 h-3.5" />
                      <span>{t('projects.reportBtn')}</span>
                    </a>
                  </div>
                )}

                <h3 className="text-lg font-bold text-white font-['Poppins'] mb-3 group-hover:text-sky-200 transition-colors">
                  {item.title}
                </h3>
                <p className="text-slate-200/90 text-xs sm:text-sm leading-relaxed mb-6">
                  {item.summary}
                </p>
              </div>

              <div className="relative z-10 pt-4 border-t border-white/15 flex flex-wrap items-center justify-between gap-2.5 text-xs">
                <span className="text-slate-300 font-medium">{item.tag}</span>
                <button
                  onClick={onOpenQuote}
                  className="text-sky-300 font-semibold hover:text-white inline-flex items-center gap-1 cursor-pointer transition-colors ml-auto"
                >
                  <span>{t('projects.inquireBtn')}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </button>
              </div>
            </LiquidMetalSurface>
          ))}
        </div>

      </div>

      {/* Notable Initiatives & Deployments (Merged into Projects Section) */}
      <div className="relative z-10 w-full px-4 sm:px-8 lg:px-12 mt-16 sm:mt-20">
        <LiquidMetalSurface
          roundedClassName="rounded-3xl"
          className="w-full !p-[3px] shadow-2xl shadow-blue-950/40"
          innerClassName="p-6 sm:p-8 lg:p-12"
          metalConfig={{ colorBack: '#3b82f6', colorTint: '#93c5fd' }}
        >
          <div className="relative z-10 space-y-10">
            <div className="text-center max-w-2xl mx-auto">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-sky-500/15 border border-sky-400/30 text-sky-200 text-xs font-semibold uppercase tracking-wider mb-3 font-['Poppins']">
                <Layers className="w-3.5 h-3.5 text-sky-300" />
                <span>Flagship Milestones</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white font-['Poppins'] tracking-tight drop-shadow-sm">
                Notable Initiatives &amp; Deployments
              </h3>
              <p className="text-sm sm:text-base text-slate-200/90 mt-2.5 leading-relaxed">
                Selected projects delivering measurable ecological, economic, and administrative outcomes for public institutions.
              </p>
            </div>

            <FeaturedWork3DShowcase items={DIRECTOR_FEATURED_WORK} />
          </div>
        </LiquidMetalSurface>
      </div>
    </section>
  );
};
