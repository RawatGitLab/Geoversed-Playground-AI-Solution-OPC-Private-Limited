import React from 'react';
import { FileText, ExternalLink, BookOpen } from 'lucide-react';
import { PROJECTS_DATA } from '../data/servicesData';
import { useLanguage } from '../i18n/LanguageContext';
import { LiquidMetalSurface } from './ui/liquid-metal';

interface InsightsSectionProps {
  onReadInsight?: (title: string) => void;
  onOpenQuote?: () => void;
}

export const InsightsSection: React.FC<InsightsSectionProps> = ({ onOpenQuote }) => {
  const { t } = useLanguage();
  // First three project research reports moved from section#projects into section#insights
  const researchReports = PROJECTS_DATA.slice(0, 3);

  return (
    <section id="insights" className="relative bg-[#071024] border-t border-blue-400/30 overflow-hidden">
      <div className="w-full">
        <LiquidMetalSurface
          roundedClassName="rounded-none"
          className="w-full !p-[3px]"
          innerClassName="w-full py-12 sm:py-20 lg:py-24 px-3.5 sm:px-8 lg:px-12"
          metalConfig={{ colorBack: '#3b82f6', colorTint: '#93c5fd' }}
        >
          <div className="relative z-10 w-full">
        
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="mb-3 flex justify-center">
            <LiquidMetalSurface
              roundedClassName="rounded-full"
              className="inline-block transition-transform duration-300 hover:-translate-y-0.5"
              innerClassName="px-4 py-1.5 inline-flex items-center gap-2 text-white text-xs font-semibold tracking-wider uppercase font-['Poppins']"
              metalConfig={{ colorBack: '#3b82f6', colorTint: '#93c5fd' }}
            >
              <BookOpen className="relative z-10 w-3.5 h-3.5 text-sky-300" />
              <span className="relative z-10">{t('insights.badge')}</span>
            </LiquidMetalSurface>
          </div>
          <div className="mb-3 flex justify-center">
            <LiquidMetalSurface
              roundedClassName="rounded-2xl sm:rounded-full"
              className="inline-block max-w-full transition-transform duration-300 hover:-translate-y-0.5"
              innerClassName="px-5 sm:px-7 py-2 sm:py-3"
              metalConfig={{ colorBack: '#3b82f6', colorTint: '#93c5fd' }}
            >
              <h2 className="relative z-10 text-2xl sm:text-4xl font-bold text-white font-['Poppins'] tracking-tight">
                {t('insights.title')}
              </h2>
            </LiquidMetalSurface>
          </div>
          <p className="text-slate-200/90 text-sm sm:text-base mt-2 max-w-xl mx-auto">
            {t('insights.subtitle')}
          </p>
        </div>

        {/* 📄 The Official Research DPRs & Technical Reports */}
        <div>
          <div className="flex flex-col items-center text-center gap-3 mb-8 pb-5 border-b border-white/15">
            <div className="flex flex-col items-center space-y-2.5">
              <div className="flex justify-center">
                <LiquidMetalSurface
                  roundedClassName="rounded-full"
                  className="inline-block transition-transform duration-300 hover:-translate-y-0.5"
                  innerClassName="px-3.5 py-1 inline-flex items-center gap-1.5 text-xs font-semibold text-white uppercase tracking-wider font-['Poppins']"
                  metalConfig={{ colorBack: '#3b82f6', colorTint: '#93c5fd' }}
                >
                  <FileText className="relative z-10 w-3.5 h-3.5 text-sky-300" />
                  <span className="relative z-10">Official Technical Reports &amp; DPRs</span>
                </LiquidMetalSurface>
              </div>
              <div className="flex justify-center">
                <LiquidMetalSurface
                  roundedClassName="rounded-2xl sm:rounded-full"
                  className="inline-block max-w-full transition-transform duration-300 hover:-translate-y-0.5"
                  innerClassName="px-5 sm:px-6 py-2"
                  metalConfig={{ colorBack: '#3b82f6', colorTint: '#93c5fd' }}
                >
                  <h3 className="relative z-10 text-lg sm:text-2xl font-bold text-white font-['Poppins']">
                    {t('insights.dprHeading')}
                  </h3>
                </LiquidMetalSurface>
              </div>
            </div>
            <span className="text-xs font-semibold text-sky-200 bg-sky-500/15 px-3.5 py-1 rounded-full border border-sky-400/30 font-['Poppins']">
              {t('insights.dprBadge')}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {researchReports.map((item) => (
              <LiquidMetalSurface
                key={item.id}
                id={`project-card-${item.id}`}
                roundedClassName="rounded-2xl"
                className="hover:-translate-y-1 transition-all duration-300 scroll-mt-24"
                innerClassName="p-6 flex flex-col justify-between"
                metalConfig={{ colorBack: '#3b82f6', colorTint: '#93c5fd' }}
              >
                <div className="relative z-10">
                  <div className="flex items-center justify-between text-xs font-semibold mb-3">
                    <span className="uppercase tracking-wider text-sky-300 bg-sky-500/15 px-2.5 py-0.5 rounded-full border border-sky-400/30 font-semibold">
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
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-blue-500/20 hover:bg-blue-500 text-sky-200 hover:text-white font-semibold text-xs transition-all duration-200 border border-sky-400/35 shadow-2xs cursor-pointer group/btn"
                        title="Open Technical Research Report (PDF)"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        <span>{t('insights.openReport')}</span>
                        <ExternalLink className="w-3 h-3 ml-0.5 opacity-80 group-hover/btn:opacity-100" />
                      </a>
                    </div>
                  )}

                  <h3 className="text-lg font-bold text-white font-['Poppins'] mb-3 group-hover:text-sky-200 transition-colors leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-slate-200 text-xs sm:text-sm leading-relaxed mb-6">
                    {item.summary}
                  </p>
                </div>

                <div className="relative z-10 pt-4 border-t border-white/15 flex flex-wrap items-center justify-between gap-2.5 text-xs">
                  <span className="text-slate-300 font-medium">{item.tag}</span>
                  {onOpenQuote && (
                    <button
                      onClick={onOpenQuote}
                      className="text-sky-300 font-semibold hover:text-white inline-flex items-center gap-1 cursor-pointer transition-colors ml-auto"
                    >
                      <span>{t('projects.inquireBtn')}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </LiquidMetalSurface>
            ))}
          </div>
        </div>

          </div>
        </LiquidMetalSurface>
      </div>
    </section>
  );
};
