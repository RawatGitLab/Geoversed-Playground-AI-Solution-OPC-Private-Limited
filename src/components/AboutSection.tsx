import React, { useState } from 'react';
import {
  ShieldCheck,
  Sparkles,
  Target,
  Eye,
} from 'lucide-react';

import { useLanguage } from '../i18n/LanguageContext';
import { PerspectiveGrid } from './ui/perspective-grid';
import { LiquidMetalSurface } from './ui/liquid-metal';
import visionBannerImg from '../assets/images/about_vision_banner_1797139420771.jpg';
import missionBannerImg from '../assets/images/about_mission_banner_1797139421546.jpg';
import objectivesBannerImg from '../assets/images/about_objectives_banner_1797139422482.jpg';

const LIQUID_METAL_CONFIG = {
  colorBack: '#3b82f6',
  colorTint: '#93c5fd',
};

export const AboutSection: React.FC = () => {
  const { t } = useLanguage();
  const [objectsFilter, setObjectsFilter] = useState<'all' | 'main' | 'furtherance'>('all');

  const mainObjects = [
    {
      id: 1,
      title: 'SaaS Platforms & Enterprise Software Solutions',
      text: 'To carry on the business of designing, developing, implementing, maintaining, and operating software, Software-as-a-Service (SaaS) platforms, cloud-based applications, and enterprise software solutions.',
    },
    {
      id: 2,
      title: 'Artificial Intelligence, ML & Decision-Support Systems',
      text: 'To undertake the business of development and application of Artificial Intelligence (AI), Machine Learning (ML), data analytics, automation systems, and decision-support systems.',
    },
    {
      id: 3,
      title: 'GIS, Remote Sensing, Drone & LiDAR Surveys',
      text: 'To carry on the business of Geographic Information Systems (GIS), Remote Sensing, Geospatial Technology, Drone Survey, LiDAR Survey, mapping, surveying, and allied services.',
    },
    {
      id: 4,
      title: 'Satellite Image Processing & 3D Terrain Modeling',
      text: 'To provide services in GIS mapping, satellite image processing, spatial data analysis, 3D terrain modeling, watershed mapping, and geospatial data management.',
    },
    {
      id: 5,
      title: 'Web GIS, Mobile GIS & Spatial Visualization',
      text: 'To design, develop, and implement Web GIS, Mobile GIS applications, digital mapping platforms, and data visualization systems.',
    },
    {
      id: 6,
      title: 'IT Consulting, System Integration & Cybersecurity',
      text: 'To provide information technology services including IT consulting, system integration, DevOps services, cybersecurity services, and digital transformation solutions.',
    },
    {
      id: 7,
      title: 'Consultancy, DPRs & Natural Resource Infrastructure',
      text: 'To undertake consultancy services, preparation of Detailed Project Reports (DPRs), project planning, execution, and monitoring in the fields of water resources, river rejuvenation, forestry, agriculture, rural development, environment, and infrastructure.',
    },
    {
      id: 8,
      title: 'National Flagship Programs & Public Implementing Agency',
      text: 'To act as technical consultants, service providers, or implementing agencies for government departments, public sector undertakings, private organizations, and other institutions for projects including but not limited to PM Gati-Shakti, SARRA, Jal Jeevan Mission, MGNREGA, CAMPA, Namami Gange, Smart Cities, Disaster Management, and similar programmes.',
    },
    {
      id: 9,
      title: 'Software Products, Platform Deals & APIs',
      text: 'To develop, own, license, sell, lease, or otherwise deal in software products, applications, platforms, and application programming interfaces (APIs).',
    },
  ];

  const furtheranceObjects = [
    {
      id: 1,
      title: 'Collaborations & Joint Ventures',
      text: 'To enter into agreements, collaborations, joint ventures, or partnerships with government authorities, companies, firms, institutions, or individuals for carrying out the business of the Company.',
    },
    {
      id: 2,
      title: 'Funding, Borrowing & Financial Assistance',
      text: 'To borrow, raise, or secure funds, and to obtain financial assistance, loans, grants, or investments from banks, financial institutions, investors, or other lawful sources, in accordance with applicable laws.',
    },
    {
      id: 3,
      title: 'R&D Centers & Technical Institutions',
      text: 'To establish, maintain, and operate research and development centers, training centers, and technical institutions related to the business of the Company.',
    },
    {
      id: 4,
      title: 'Intellectual Property Rights & Commercialization',
      text: 'To acquire, register, protect, use, and commercialize intellectual property rights including patents, copyrights, trademarks, designs, software, and proprietary technologies.',
    },
    {
      id: 5,
      title: 'Talent Acquisition & Technical Capacity Building',
      text: 'To recruit, employ, train, and retain professionals, consultants, and technical personnel for the efficient conduct of the business.',
    },
    {
      id: 6,
      title: 'Incidental & Conducive Lawful Acts',
      text: 'To do all such other lawful acts, deeds, and things as are incidental or conducive to the attainment of the above objects.',
    },
  ];

  return (
    <section
      id="about"
      className="relative bg-[#071024] border-y border-blue-400/30 overflow-hidden"
    >
      {/* 3D Perspective Grid Background */}
      <PerspectiveGrid rows={20} cols={20} className="z-0" />

      <div className="relative z-10 w-full">
        <LiquidMetalSurface
          roundedClassName="rounded-none"
          className="w-full !p-[3px]"
          innerClassName="w-full py-16 sm:py-20 lg:py-24 px-4 sm:px-8 lg:px-12"
          metalConfig={LIQUID_METAL_CONFIG}
        >
          <div className="relative z-10 w-full max-w-[1440px] mx-auto">

        {/* 1. Section Header — Leading Editorial Introduction */}
        <div className="text-center max-w-3xl mx-auto mb-12 lg:mb-14">
          <div className="mb-3.5 flex justify-center">
            <LiquidMetalSurface
              roundedClassName="rounded-full"
              className="inline-block transition-transform duration-300 hover:-translate-y-0.5"
              innerClassName="px-4 py-1.5 inline-flex items-center gap-2 text-white text-xs font-bold uppercase tracking-[0.18em] font-['Poppins']"
              metalConfig={LIQUID_METAL_CONFIG}
            >
              <Sparkles className="relative z-10 w-3.5 h-3.5 text-sky-300" />
              <span className="relative z-10">{t('about.badge')}</span>
            </LiquidMetalSurface>
          </div>
          <div className="mb-4 flex justify-center">
            <LiquidMetalSurface
              roundedClassName="rounded-2xl sm:rounded-full"
              className="inline-block max-w-full transition-transform duration-300 hover:-translate-y-0.5"
              innerClassName="px-6 sm:px-9 py-2.5 sm:py-3.5"
              metalConfig={LIQUID_METAL_CONFIG}
            >
              <h2 className="relative z-10 text-2xl sm:text-3xl lg:text-[40px] font-bold text-white font-['Poppins'] tracking-tight leading-[1.15]">
                {t('about.title')}
              </h2>
            </LiquidMetalSurface>
          </div>
          <p className="text-slate-200/90 text-sm sm:text-base leading-relaxed">
            {t('about.description')}
          </p>
        </div>

        {/* 2. Vision, Mission & Objectives — Full-Width Editorial Banner Suite */}
        <div id="mission-vision-objects" className="space-y-6 lg:space-y-8">

          {/* Banner 01: VISION (Liquid Metal — Bright Full-Visibility Image + Editorial Copy) */}
          <LiquidMetalSurface
            id="vision"
            metalConfig={LIQUID_METAL_CONFIG}
            roundedClassName="rounded-2xl"
            className="scroll-mt-28 shadow-xl !p-[3px]"
            innerClassName="relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch"
          >
            <div className="relative z-10 lg:col-span-6 overflow-hidden bg-slate-900 aspect-[16/9] lg:aspect-auto lg:min-h-[320px] order-1 lg:order-2">
              <img
                src={visionBannerImg}
                alt="Snow-capped Central Himalayan peaks with geospatial elevation contours and orbital trajectories"
                width={1408}
                height={768}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center brightness-110 contrast-[1.04] saturate-110 transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
            </div>
            <div className="relative z-10 lg:col-span-6 flex flex-col justify-center p-7 sm:p-9 lg:p-11 order-2 lg:order-1">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-sky-300 font-['Poppins'] mb-4">
                <span className="font-mono text-sky-400">01</span>
                <span className="text-white/30" aria-hidden="true">/</span>
                <span className="inline-flex items-center gap-1.5 text-white">
                  <Eye className="w-3.5 h-3.5 text-sky-400" />
                  <span>{t('about.vision.title')}</span>
                </span>
                <span className="text-white/30" aria-hidden="true">·</span>
                <span className="text-sky-200/90 normal-case tracking-normal font-medium">
                  {t('about.vision.tag')}
                </span>
              </div>
              <h3 className="text-2xl sm:text-[26px] lg:text-3xl font-bold text-white font-['Poppins'] tracking-tight leading-snug mb-3.5">
                {t('about.vision.heading')}
              </h3>
              <p className="text-slate-200/95 text-sm sm:text-[15px] leading-relaxed">
                {t('about.vision.text')}
              </p>
            </div>
          </LiquidMetalSurface>

          {/* Banner 02: MISSION (Liquid Metal — Alternating Left Bright Image + Right Copy) */}
          <LiquidMetalSurface
            id="mission"
            metalConfig={LIQUID_METAL_CONFIG}
            roundedClassName="rounded-2xl"
            className="scroll-mt-28 shadow-xl !p-[3px]"
            innerClassName="relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch"
          >
            <div className="relative z-10 lg:col-span-6 overflow-hidden bg-slate-900 aspect-[16/9] lg:aspect-auto lg:min-h-[320px]">
              <img
                src={missionBannerImg}
                alt="Aerial Himalayan river basin with hydrological GIS flow vectors and LiDAR terrain mesh"
                width={1408}
                height={768}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center brightness-110 contrast-[1.04] saturate-110 transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
            </div>
            <div className="relative z-10 lg:col-span-6 flex flex-col justify-center p-7 sm:p-9 lg:p-11 text-left">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-sky-300 font-['Poppins'] mb-4">
                <span className="font-mono text-sky-400">02</span>
                <span className="text-white/30" aria-hidden="true">/</span>
                <span className="inline-flex items-center gap-1.5 text-white">
                  <Target className="w-3.5 h-3.5 text-sky-400" />
                  <span>{t('about.mission.title')}</span>
                </span>
                <span className="text-white/30" aria-hidden="true">·</span>
                <span className="text-sky-200/90 normal-case tracking-normal font-medium">
                  {t('about.mission.tag')}
                </span>
              </div>
              <h3 className="text-2xl sm:text-[26px] lg:text-3xl font-bold text-white font-['Poppins'] tracking-tight leading-snug mb-3.5">
                {t('about.mission.heading')}
              </h3>
              <p className="text-slate-200/95 text-sm sm:text-[15px] leading-relaxed">
                {t('about.mission.text')}
              </p>
            </div>
          </LiquidMetalSurface>

          {/* Banner 03: OBJECTIVES Banner + Statutory Clause Directory (Liquid Metal) */}
          <LiquidMetalSurface
            id="objective"
            metalConfig={LIQUID_METAL_CONFIG}
            roundedClassName="rounded-2xl"
            className="scroll-mt-28 shadow-xl !p-[3px]"
            innerClassName="overflow-hidden"
          >
            {/* Dedicated Unobstructed Bright Objectives Panoramic Banner */}
            <div className="relative z-10 w-full aspect-[16/9] sm:aspect-[21/9] max-h-[420px] bg-slate-900 overflow-hidden border-b border-sky-300/25">
              <img
                src={objectivesBannerImg}
                alt="Terraced Himalayan foothills and mountain watersheds mapped with precision cartographic contours"
                width={1408}
                height={768}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center brightness-110 contrast-[1.04] saturate-110 transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
            </div>

            {/* Objectives Header & Filter Controls */}
            <div className="relative z-10 w-full p-7 sm:p-9 lg:px-11 lg:py-9 flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-sky-300/20">
              <div className="max-w-2xl">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold uppercase tracking-[0.16em] text-sky-300 font-['Poppins'] mb-3.5">
                  <span className="font-mono text-sky-400">03</span>
                  <span className="text-white/30" aria-hidden="true">/</span>
                  <span className="inline-flex items-center gap-1.5 text-white">
                    <ShieldCheck className="w-3.5 h-3.5 text-sky-400" />
                    <span>{t('about.objective.badge')}</span>
                  </span>
                </div>
                <h3 className="text-2xl sm:text-[26px] lg:text-3xl font-bold text-white font-['Poppins'] tracking-tight leading-snug">
                  {t('about.objective.title')}
                </h3>
                <p className="text-slate-200/90 text-sm sm:text-[15px] mt-2 leading-relaxed">
                  {t('about.objective.subtitle')}
                </p>
              </div>

              {/* Single-Line Segmented Filter Controls */}
              <div
                role="tablist"
                aria-label="Filter statutory objectives"
                className="inline-flex flex-wrap sm:flex-nowrap items-center gap-1 p-1 bg-slate-950/60 backdrop-blur-md rounded-xl border border-white/15 text-xs font-['Poppins'] self-start lg:self-end shrink-0"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={objectsFilter === 'all'}
                  onClick={() => setObjectsFilter('all')}
                  className={`px-3.5 py-2 rounded-lg font-semibold transition-all cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                    objectsFilter === 'all'
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'text-slate-200 hover:text-white hover:bg-white/10'
                  }`}
                >
                  All (15)
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={objectsFilter === 'main'}
                  onClick={() => setObjectsFilter('main')}
                  className={`px-3.5 py-2 rounded-lg font-semibold transition-all cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                    objectsFilter === 'main'
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'text-slate-200 hover:text-white hover:bg-white/10'
                  }`}
                >
                  A. Main Objective (9)
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={objectsFilter === 'furtherance'}
                  onClick={() => setObjectsFilter('furtherance')}
                  className={`px-3.5 py-2 rounded-lg font-semibold transition-all cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                    objectsFilter === 'furtherance'
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'text-slate-200 hover:text-white hover:bg-white/10'
                  }`}
                >
                  B. Furtherance (6)
                </button>
              </div>
            </div>

            {/* Statutory Clauses Matrix (Liquid Metal Metallic Surface) */}
            <div className="relative z-10 p-6 sm:p-8 lg:p-10 space-y-10">

              {/* Part A: Main Objects */}
              {(objectsFilter === 'all' || objectsFilter === 'main') && (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-sky-300/20">
                    <h4 className="font-bold text-sm sm:text-base tracking-wide text-white font-['Poppins'] uppercase">
                      A. Main Objects
                    </h4>
                    <span className="text-xs font-medium text-sky-300 font-['Poppins']">
                      9 Primary Clauses
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-sky-300/15 border border-sky-300/20 rounded-xl overflow-hidden">
                    {mainObjects.map((obj) => (
                      <div
                        key={obj.id}
                        className="bg-[#0B1630]/80 hover:bg-[#10234A]/90 p-5 sm:p-6 transition-colors duration-200 flex flex-col justify-start group/clause"
                      >
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-xs font-bold font-mono tracking-wider text-sky-300 bg-sky-400/15 border border-sky-300/25 group-hover/clause:bg-blue-500 group-hover/clause:text-white group-hover/clause:border-blue-400 px-2.5 py-1 rounded-md transition-colors">
                            {String(obj.id).padStart(2, '0')}
                          </span>
                        </div>
                        <h5 className="text-sm font-bold text-white font-['Poppins'] mb-2 group-hover/clause:text-sky-200 transition-colors leading-snug">
                          {obj.title}
                        </h5>
                        <p className="text-slate-200/90 text-xs sm:text-[13px] leading-relaxed">
                          {obj.text}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Part B: Matters Necessary for Furtherance of Objects */}
              {(objectsFilter === 'all' || objectsFilter === 'furtherance') && (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-sky-300/20">
                    <h4 className="font-bold text-sm sm:text-base tracking-wide text-white font-['Poppins'] uppercase">
                      B. Matters Necessary for Furtherance of the Objects
                    </h4>
                    <span className="text-xs font-medium text-sky-300 font-['Poppins']">
                      6 Incidental Clauses
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-sky-300/15 border border-sky-300/20 rounded-xl overflow-hidden">
                    {furtheranceObjects.map((obj) => (
                      <div
                        key={obj.id}
                        className="bg-[#0B1630]/80 hover:bg-[#10234A]/90 p-5 sm:p-6 transition-colors duration-200 flex flex-col justify-start group/clause"
                      >
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-xs font-bold font-mono tracking-wider text-sky-300 bg-sky-400/15 border border-sky-300/25 group-hover/clause:bg-blue-500 group-hover/clause:text-white group-hover/clause:border-blue-400 px-2.5 py-1 rounded-md transition-colors">
                            {String(obj.id).padStart(2, '0')}
                          </span>
                        </div>
                        <h5 className="text-sm font-bold text-white font-['Poppins'] mb-2 group-hover/clause:text-sky-200 transition-colors leading-snug">
                          {obj.title}
                        </h5>
                        <p className="text-slate-200/90 text-xs sm:text-[13px] leading-relaxed">
                          {obj.text}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

            </div>
          </LiquidMetalSurface>

        </div>

          </div>
        </LiquidMetalSurface>
      </div>
    </section>
  );
};
