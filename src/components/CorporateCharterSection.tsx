import React, { useState } from 'react';
import {
  Building2,
  ShieldCheck,
  Cpu,
  Layers,
  Globe,
  FileText,
  CheckCircle2,
  MapPin,
  UserCheck,
  Mountain,
  Network,
  Scale,
  GraduationCap,
  ExternalLink,
  ChevronRight,
  Landmark,
  X,
} from 'lucide-react';

import { useLanguage } from '../i18n/LanguageContext';
import { LiquidMetalSurface } from './ui/liquid-metal';

export const CorporateCharterSection: React.FC = () => {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<'profile' | 'objects' | 'missions' | 'governance'>('profile');
  const [isCertificateModalOpen, setIsCertificateModalOpen] = useState(false);

  // National Flagship Programs from Clause 3(a)(10) of INC-33
  const nationalMissions = [
    {
      name: 'PM Gati-Shakti',
      tag: 'National Master Plan',
      desc: 'Multi-modal connectivity infrastructure mapping, digital corridor planning, and geospatial synchronization across central & state ministries.',
    },
    {
      name: 'Jal Jeevan Mission',
      tag: 'Water Security & Supply',
      desc: 'GIS-driven rural water supply tracking, Himalayan spring-shed rejuvenation, tap connection mapping, and village water safety plans.',
    },
    {
      name: 'Namami Gange',
      tag: 'River Basin Management',
      desc: 'Upper Ganga catchment mapping, floodplain zoning, sewage discharge tracking, and high-altitude river health monitoring.',
    },
    {
      name: 'SARRA',
      tag: 'Rural Resource Analytics',
      desc: 'Spatial Analytics & Rural Resource Applications for precision rural infrastructure, socio-economic surveys, and demographic planning.',
    },
    {
      name: 'CAMPA',
      tag: 'Forestry & Afforestation',
      desc: 'Compensatory Afforestation Management & Planning Authority monitoring, forest canopy density mapping, and carbon sequestration modeling.',
    },
    {
      name: 'MGNREGA',
      tag: 'Watershed & Asset Planning',
      desc: 'GIS-based watershed planning, natural resource management (NRM) spatial audits, and durable community asset geolocation.',
    },
    {
      name: 'Smart Cities Mission',
      tag: 'Urban Spatial Platforms',
      desc: 'Digital twin architectures, 3D municipal GIS modeling, utility mapping, and integrated command and control center (ICCC) data layers.',
    },
    {
      name: 'Disaster Management',
      tag: 'Himalayan Risk Reduction',
      desc: 'Landslide hazard zonation (LHZ), flash flood susceptibility modeling, seismic vulnerability maps, and real-time early warning GIS layers.',
    },
  ];

  // Core Objects from Clause 3(a) of e-MOA
  const coreObjects = [
    {
      number: '01',
      title: 'Enterprise AI & SaaS Innovation',
      icon: Cpu,
      clause: 'Clause 3(a)(1, 2, 3, 9)',
      headline: 'Designing, scaling, and commercializing AI-powered software & SaaS platforms',
      points: [
        'Enterprise-grade SaaS platforms automating complex spatial operations and digital transformations',
        'Artificial Intelligence & Machine Learning algorithms for automated satellite feature extraction',
        'Decision-support systems (DSS), predictive dashboards, and custom geospatial APIs',
      ],
    },
    {
      number: '02',
      title: 'Geospatial, Drone & LiDAR Surveys',
      icon: Layers,
      clause: 'Clause 3(a)(4, 5)',
      headline: 'High-precision terrestrial, aerial, and satellite mapping for rugged mountain topographies',
      points: [
        'Geographic Information Systems (GIS), Remote Sensing, and advanced multispectral satellite image processing',
        'UAV / Drone surveying, photogrammetry, RTK-GPS geodetic surveys, and high-density LiDAR data processing',
        '3D terrain modeling, digital elevation models (DEM), watershed delineation, and spatial geodatabase engineering',
      ],
    },
    {
      number: '03',
      title: 'Web-GIS, Cloud & Digital Platforms',
      icon: Network,
      clause: 'Clause 3(a)(6, 7)',
      headline: 'Cloud-native interactive mapping geoportals, mobile apps, and IT infrastructure',
      points: [
        'Custom Web-GIS and Mobile GIS applications with responsive spatial querying and real-time telemetry',
        'Enterprise IT consulting, system integration, automated DevOps pipelines, and robust cybersecurity protocols',
        'Scalable cloud databases (PostGIS, GeoServer) and open spatial data standard implementations',
      ],
    },
    {
      number: '04',
      title: 'DPRs & Natural Resource Engineering',
      icon: FileText,
      clause: 'Clause 3(a)(8)',
      headline: 'Detailed Project Reports and end-to-end multi-sectoral planning & monitoring',
      points: [
        'Detailed Project Reports (DPRs) and master plans in water resources, river rejuvenation, and agriculture',
        'Comprehensive environmental impact assessments, forestry conservation, and rural development frameworks',
        'Ground-truthed field monitoring, hydrogeological tracer studies, and hill town infrastructure roadmaps',
      ],
    },
  ];

  return (
    <section
      id="corporate-charter"
      className="relative bg-[#071024] border-y border-blue-400/30 overflow-hidden scroll-mt-20"
    >
      <div className="relative z-10 w-full">
        <LiquidMetalSurface
          roundedClassName="rounded-none"
          className="w-full !p-[3px]"
          innerClassName="w-full py-12 sm:py-20 lg:py-24 px-3.5 sm:px-8 lg:px-12"
          metalConfig={{ colorBack: '#3b82f6', colorTint: '#93c5fd' }}
        >
          <div className="relative z-10 w-full">
        {/* Section Header & Interactive Tab Switcher */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-8 sm:mb-10 pb-6 border-b border-white/15">
          <div className="space-y-3">
            <div>
              <LiquidMetalSurface
                roundedClassName="rounded-full"
                className="inline-block transition-transform duration-300 hover:-translate-y-0.5"
                innerClassName="px-4 py-1.5 inline-flex items-center text-[11px] font-bold uppercase tracking-[0.18em] text-white font-['Poppins']"
                metalConfig={{ colorBack: '#3b82f6', colorTint: '#93c5fd' }}
              >
                <span className="relative z-10">
                  Statutory Charter &amp; Institutional Profile
                </span>
              </LiquidMetalSurface>
            </div>
            <div>
              <LiquidMetalSurface
                roundedClassName="rounded-2xl sm:rounded-full"
                className="inline-block max-w-full transition-transform duration-300 hover:-translate-y-0.5"
                innerClassName="px-5 sm:px-7 py-2 sm:py-2.5"
                metalConfig={{ colorBack: '#3b82f6', colorTint: '#93c5fd' }}
              >
                <h2 className="relative z-10 text-xl sm:text-3xl lg:text-[32px] font-bold text-white font-['Poppins'] tracking-tight leading-tight">
                  Corporate Identity, Mandates &amp; Governance
                </h2>
              </LiquidMetalSurface>
            </div>
          </div>

          {/* Interactive Tabs Header */}
          <div className="w-full md:w-auto">
            <div className="grid grid-cols-2 sm:inline-flex p-1.5 sm:p-1 bg-slate-950/55 rounded-xl border border-white/15 shadow-sm gap-1 text-xs font-['Poppins']">
              <button
                type="button"
                onClick={() => setActiveTab('profile')}
                className={`px-3 sm:px-4 py-2.5 sm:py-2 rounded-lg font-semibold transition-all duration-200 cursor-pointer flex items-center justify-center gap-1.5 sm:gap-2 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 ${
                  activeTab === 'profile'
                    ? 'bg-gradient-to-r from-blue-500 to-sky-400 text-white shadow-md shadow-blue-500/30'
                    : 'text-slate-200 hover:text-white hover:bg-white/10'
                }`}
              >
                <Building2 className="w-3.5 h-3.5" />
                <span>{t('about.tab.profile')}</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('objects')}
                className={`px-3 sm:px-4 py-2.5 sm:py-2 rounded-lg font-semibold transition-all duration-200 cursor-pointer flex items-center justify-center gap-1.5 sm:gap-2 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 ${
                  activeTab === 'objects'
                    ? 'bg-gradient-to-r from-blue-500 to-sky-400 text-white shadow-md shadow-blue-500/30'
                    : 'text-slate-200 hover:text-white hover:bg-white/10'
                }`}
              >
                <Cpu className="w-3.5 h-3.5" />
                <span>{t('about.tab.objects')}</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('missions')}
                className={`px-3 sm:px-4 py-2.5 sm:py-2 rounded-lg font-semibold transition-all duration-200 cursor-pointer flex items-center justify-center gap-1.5 sm:gap-2 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 ${
                  activeTab === 'missions'
                    ? 'bg-gradient-to-r from-blue-500 to-sky-400 text-white shadow-md shadow-blue-500/30'
                    : 'text-slate-200 hover:text-white hover:bg-white/10'
                }`}
              >
                <Landmark className="w-3.5 h-3.5" />
                <span>{t('about.tab.missions')}</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('governance')}
                className={`px-3 sm:px-4 py-2.5 sm:py-2 rounded-lg font-semibold transition-all duration-200 cursor-pointer flex items-center justify-center gap-1.5 sm:gap-2 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 ${
                  activeTab === 'governance'
                    ? 'bg-gradient-to-r from-blue-500 to-sky-400 text-white shadow-md shadow-blue-500/30'
                    : 'text-slate-200 hover:text-white hover:bg-white/10'
                }`}
              >
                <Scale className="w-3.5 h-3.5" />
                <span>{t('about.tab.governance')}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Tab 1: Corporate Overview & Identity */}
        {activeTab === 'profile' && (
          <div className="space-y-8 animate-fadeIn">
            {/* Top 2-Column Overview */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
              {/* Left Column: Narrative */}
              <LiquidMetalSurface
                roundedClassName="rounded-2xl"
                className="h-full shadow-xl"
                innerClassName="p-6 sm:p-8 space-y-5 flex flex-col justify-between h-full"
                metalConfig={{ colorBack: '#3b82f6', colorTint: '#93c5fd' }}
              >
                <div className="relative z-10 space-y-4">
                  <div className="flex items-center gap-2 text-xs font-bold text-sky-300 uppercase tracking-wider font-['Poppins']">
                    <Mountain className="w-4 h-4" />
                    <span>The GEOVERSED Story &amp; Vision</span>
                  </div>
                  <h3 className="text-2xl font-bold text-white font-['Poppins'] leading-snug">
                    Transforming Geospatial science with Artificial Intelligence from the Central Himalayas
                  </h3>
                  <p className="text-slate-200/90 text-sm leading-relaxed">
                    Headquartered in <strong className="text-white">Almora, Uttarakhand</strong>, <strong className="text-white">GEOVERSED PLAYGROUND AI SOLUTION (OPC) PRIVATE LIMITED</strong> was
                    founded to close the crucial divide between empirical on-ground Geography and cutting-edge digital computing.
                    We operate where the fragile Himalayan terrain demands highest accuracy and ethical environmental stewardship.
                  </p>
                  <p className="text-slate-200/90 text-sm leading-relaxed">
                    Our multidisciplinary team unites geologists, GIS architects, AI software engineers, environmental scientists,
                    and regional planners. Pursuant to our statutory Memorandum of Association, we develop scalable software products,
                    AI models, and comprehensive Detailed Project Reports (DPRs) that empower government departments, private enterprises,
                    and academic institutions to thrive.
                  </p>
                </div>

                {/* Key Metrics Ribbon */}
                <div className="relative z-10 grid grid-cols-3 gap-2.5 sm:gap-4 pt-4 border-t border-white/15 mt-auto">
                  <div>
                    <span className="block text-xl sm:text-2xl font-bold text-white font-['Poppins']">13</span>
                    <span className="text-[11px] sm:text-xs text-slate-300">Districts Covered</span>
                  </div>
                  <div>
                    <span className="block text-xl sm:text-2xl font-bold text-sky-300 font-['Poppins']">53,483</span>
                    <span className="text-[11px] sm:text-xs text-slate-300">km² Himalayan Atlas</span>
                  </div>
                  <div>
                    <span className="block text-xl sm:text-2xl font-bold text-white font-['Poppins']">100%</span>
                    <span className="text-[11px] sm:text-xs text-slate-300">MCA Registered</span>
                  </div>
                </div>
              </LiquidMetalSurface>

              {/* Right Column: Official MCA Incorporation Card */}
              <LiquidMetalSurface
                roundedClassName="rounded-2xl"
                className="h-full shadow-xl"
                innerClassName="p-6 sm:p-7 text-white space-y-5 flex flex-col justify-between h-full"
                metalConfig={{ colorBack: '#3b82f6', colorTint: '#93c5fd' }}
              >
                <div className="relative z-10 space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-white/15">
                    <div className="flex items-center gap-2">
                      <ShieldCheck className="w-5 h-5 text-sky-300" />
                      <span className="font-bold text-xs uppercase tracking-wider text-slate-100 font-['Poppins']">
                        Official Incorporation Data
                      </span>
                    </div>
                    <span className="text-[10px] font-semibold bg-amber-400/15 text-amber-200 px-2.5 py-0.5 rounded-full border border-amber-300/30">
                      Govt. of India
                    </span>
                  </div>

                  <div className="space-y-3.5 text-xs">
                    <div>
                      <span className="text-slate-300 block text-[11px] font-medium">Corporate Legal Entity</span>
                      <strong className="text-white text-sm font-['Poppins'] leading-tight block mt-0.5">
                        GEOVERSED PLAYGROUND AI SOLUTION (OPC) PRIVATE LIMITED
                      </strong>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                      <div>
                        <span className="text-slate-300 block text-[11px] font-medium">Company Structure</span>
                        <span className="text-white font-semibold">One Person Company (OPC)</span>
                        <span className="text-[10px] text-slate-300 block">Limited by Shares</span>
                      </div>
                      <div>
                        <span className="text-slate-300 block text-[11px] font-medium">Statutory Forms</span>
                        <span className="text-white font-semibold">INC-33 (e-MOA)</span>
                        <span className="text-[10px] text-slate-300 block">INC-34 (e-AOA)</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                      <div>
                        <span className="text-slate-300 block text-[11px] font-medium">State of Incorporation</span>
                        <span className="text-white font-semibold flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-sky-300" /> Uttarakhand
                        </span>
                      </div>
                      <div>
                        <span className="text-slate-300 block text-[11px] font-medium">Certificate of Incorporation</span>
                        <span className="text-slate-100 font-semibold flex items-center gap-1">
                          <a
                            href="/reports/Certificate_of_incorporation.pdf"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-sky-300 hover:text-sky-200 transition-colors group/cert"
                            title="Open Official Certificate of Incorporation (PDF)"
                          >
                            <ShieldCheck className="w-3.5 h-3.5 text-sky-300" />
                            <span className="underline underline-offset-2 decoration-sky-300/40 group-hover/cert:decoration-sky-200">
                              Certificate
                            </span>
                            <ExternalLink className="w-3 h-3 text-slate-200 group-hover/cert:text-sky-200" />
                          </a>
                        </span>
                        <span className="text-[10px] text-slate-300 block">MCA Govt. of India</span>
                      </div>
                    </div>

                    <div className="pt-2 border-t border-white/15">
                      <span className="text-slate-300 block text-[11px] font-medium">Founder &amp; Director</span>
                      <div className="flex items-center gap-2 mt-1">
                        <div className="w-7 h-7 rounded-full bg-sky-500/20 border border-sky-400/30 flex items-center justify-center text-sky-200">
                          <UserCheck className="w-4 h-4" />
                        </div>
                        <div>
                          <strong className="text-white text-xs font-['Poppins']">Mr. Varun Rawat</strong>
                          <span className="text-slate-300 text-[10px] block">Director &amp; Chief Geospatial Architect</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="relative z-10 pt-3 border-t border-white/15 text-xs mt-auto">
                  <span className="text-slate-300 block text-[11px] font-medium">Registered Office Address</span>
                  <p className="text-slate-200 text-[11px] leading-relaxed mt-0.5">
                    Khatyari, Manoj Vihar, Almora, Uttarakhand – 263601, India
                  </p>
                </div>
              </LiquidMetalSurface>
            </div>

            {/* 4 Pillars Summary */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                {
                  icon: Mountain,
                  title: 'Himalayan Field Expertise',
                  desc: 'Decades of ground-truthed Geographical explorations and hydrological surveys across remote Himalayan basins.',
                },
                {
                  icon: Cpu,
                  title: 'Artificial Intelligence & SaaS',
                  desc: 'Enterprise software, deep learning for satellite rasters, automated spatial algorithms, and cloud APIs.',
                },
                {
                  icon: Globe,
                  title: 'Web-GIS & 3D Topography',
                  desc: 'High-density LiDAR processing, UAV drone surveys, interactive geoportals, and 3D terrain modeling.',
                },
                {
                  icon: ShieldCheck,
                  title: 'Government Flagship Partner',
                  desc: 'Statutory mandate for PM Gati-Shakti, Jal Jeevan Mission, Namami Gange, CAMPA, and Disaster Management.',
                },
              ].map((item, idx) => {
                const Icon = item.icon;
                return (
                  <LiquidMetalSurface
                    key={idx}
                    roundedClassName="rounded-xl"
                    className="h-full hover:-translate-y-1 transition-transform duration-300 shadow-lg"
                    innerClassName="p-5 flex flex-col h-full"
                    metalConfig={{ colorBack: '#3b82f6', colorTint: '#93c5fd' }}
                  >
                    <div className="relative z-10 flex flex-col h-full">
                      <div className="w-10 h-10 rounded-xl bg-sky-500/15 border border-sky-400/30 group-hover:bg-blue-500 flex items-center justify-center text-sky-300 group-hover:text-white transition-colors mb-3">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h4 className="font-bold text-sm text-white group-hover:text-sky-200 transition-colors font-['Poppins'] mb-1.5">
                        {item.title}
                      </h4>
                      <p className="text-xs text-slate-200/85 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </LiquidMetalSurface>
                );
              })}
            </div>
          </div>
        )}

        {/* Tab 2: Core e-MOA Objects & SaaS Platforms */}
        {activeTab === 'objects' && (
          <div className="space-y-6 animate-fadeIn">
            <LiquidMetalSurface
              roundedClassName="rounded-2xl"
              className="shadow-lg"
              innerClassName="p-6"
              metalConfig={{ colorBack: '#3b82f6', colorTint: '#93c5fd' }}
            >
              <div className="relative z-10">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3 pb-3 border-b border-white/15">
                  <div>
                    <h3 className="text-xl font-bold text-white font-['Poppins'] flex items-center gap-2">
                      <FileText className="w-5 h-5 text-sky-300" />
                      Clause 3(a) — The Objects Pursued by the Company on Incorporation
                    </h3>
                    <p className="text-xs text-slate-300 mt-0.5">
                      Extracted from official Ministry of Corporate Affairs Form No. INC-33 (e-Memorandum of Association)
                    </p>
                  </div>
                  <span className="text-[11px] font-semibold text-sky-200 bg-sky-500/15 px-3 py-1 rounded-full border border-sky-400/30 self-start sm:self-auto">
                    10 Comprehensive Clauses
                  </span>
                </div>
                <p className="text-slate-200/90 text-xs sm:text-sm leading-relaxed">
                  The Company is legally authorized to design, develop, operate, and scale enterprise-grade software products,
                  AI platforms, geospatial data engines, and Detailed Project Reports. Here is the operational framework of our charter:
                </p>
              </div>
            </LiquidMetalSurface>

            {/* 4 Objects Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {coreObjects.map((obj, index) => {
                const Icon = obj.icon;
                return (
                  <LiquidMetalSurface
                    key={index}
                    roundedClassName="rounded-2xl"
                    className="h-full shadow-lg hover:-translate-y-1 transition-transform duration-300"
                    innerClassName="p-6 flex flex-col justify-between h-full"
                    metalConfig={{ colorBack: '#3b82f6', colorTint: '#93c5fd' }}
                  >
                    <div className="relative z-10">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2.5">
                          <div className="w-9 h-9 rounded-lg bg-sky-500/20 border border-sky-400/30 text-sky-200 flex items-center justify-center font-bold text-xs font-['Poppins']">
                            {obj.number}
                          </div>
                          <div>
                            <h4 className="font-bold text-base text-white font-['Poppins']">
                              {obj.title}
                            </h4>
                            <span className="text-[10px] font-mono font-medium text-sky-300">
                              {obj.clause}
                            </span>
                          </div>
                        </div>
                        <div className="w-8 h-8 rounded-lg bg-white/10 border border-white/15 flex items-center justify-center text-sky-200">
                          <Icon className="w-4 h-4" />
                        </div>
                      </div>

                      <p className="text-xs font-medium text-sky-100 mb-4 italic bg-slate-950/40 p-2.5 rounded-lg border border-white/10">
                        "{obj.headline}"
                      </p>

                      <ul className="space-y-2 mb-4">
                        {obj.points.map((pt, pidx) => (
                          <li key={pidx} className="flex items-start gap-2 text-xs text-slate-200/90 leading-relaxed">
                            <CheckCircle2 className="w-3.5 h-3.5 text-sky-300 shrink-0 mt-0.5" />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="relative z-10 pt-3 border-t border-white/15 flex items-center justify-between text-[11px] text-slate-300 font-['Poppins']">
                      <span>e-MOA Compliant</span>
                      <span className="text-sky-300 font-semibold">Active Operations</span>
                    </div>
                  </LiquidMetalSurface>
                );
              })}
            </div>
          </div>
        )}

        {/* Tab 3: National Flagship Missions */}
        {activeTab === 'missions' && (
          <div className="space-y-6 animate-fadeIn">
            {/* Context Box */}
            <LiquidMetalSurface
              roundedClassName="rounded-2xl"
              className="shadow-lg"
              innerClassName="p-6 sm:p-7 text-white"
              metalConfig={{ colorBack: '#3b82f6', colorTint: '#93c5fd' }}
            >
              <div className="relative z-10">
                <div className="flex items-center gap-2 text-sky-300 text-xs font-bold uppercase tracking-wider font-['Poppins'] mb-1.5">
                  <Landmark className="w-4 h-4" />
                  <span>Statutory Mandate: Clause 3(a)(10) of e-MOA</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold font-['Poppins'] mb-2">
                  Technical Consultants &amp; Implementing Agency for National Flagship Programs
                </h3>
                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed max-w-4xl">
                  Pursuant to Clause 10 of our Memorandum of Association, GEOVERSED is chartered to act as technical consultants,
                  service providers, or implementing agencies for Government departments, Public Sector Undertakings (PSUs),
                  and institutional bodies across India's foremost socio-economic and infrastructural programs.
                </p>
              </div>
            </LiquidMetalSurface>

            {/* 8 National Missions Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {nationalMissions.map((item, index) => (
                <LiquidMetalSurface
                  key={index}
                  roundedClassName="rounded-xl"
                  className="h-full shadow-lg hover:-translate-y-1 transition-transform duration-300"
                  innerClassName="p-5 flex flex-col justify-between h-full"
                  metalConfig={{ colorBack: '#3b82f6', colorTint: '#93c5fd' }}
                >
                  <div className="relative z-10">
                    <div className="flex items-center justify-between gap-1 mb-2">
                      <h4 className="font-bold text-sm text-white font-['Poppins']">
                        {item.name}
                      </h4>
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-sky-500/15 text-sky-200 border border-sky-400/30 shrink-0">
                        {item.tag}
                      </span>
                    </div>
                    <p className="text-xs text-slate-200/85 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                  <div className="relative z-10 mt-4 pt-2.5 border-t border-white/15 flex items-center justify-between text-[11px] text-sky-300 font-semibold">
                    <span>Active Domain</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </div>
                </LiquidMetalSurface>
              ))}
            </div>
          </div>
        )}

        {/* Tab 4: Statutory R&D & Governance Mandate */}
        {activeTab === 'governance' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* R&D and Academic Institution Objects */}
              <LiquidMetalSurface
                roundedClassName="rounded-2xl"
                className="h-full shadow-lg"
                innerClassName="p-6 sm:p-7 space-y-4 h-full"
                metalConfig={{ colorBack: '#3b82f6', colorTint: '#93c5fd' }}
              >
                <div className="relative z-10 space-y-4">
                  <div className="flex items-center gap-2 text-sky-300 font-bold text-xs uppercase tracking-wider font-['Poppins']">
                    <GraduationCap className="w-4 h-4" />
                    <span>Clause 3(b)(3) — Academic &amp; R&amp;D Centers</span>
                  </div>
                  <h3 className="text-xl font-bold text-white font-['Poppins']">
                    Research Centers &amp; Accredited Certificate Academies
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-200/90 leading-relaxed">
                    As specifically authorized by the Ministry of Corporate Affairs, GEOVERSED is mandated to establish,
                    maintain, and operate state-of-the-art research and development centers, technical training hubs,
                    and technical institutes in Almora and regional campuses.
                  </p>
                  <div className="space-y-2 pt-2">
                    {[
                      'Conduct professional certificate courses in GIS, Remote Sensing, GPS, and Drone Mapping',
                      'NEP 2020 curriculum design for undergraduate and postgraduate university departments',
                      'One-on-one thesis and dissertation supervision across Geoinformatics and Mountain Geography',
                      'Intellectual property (IPR) generation, patenting, and proprietary GeoAI software commercialization',
                    ].map((pt, pidx) => (
                      <div key={pidx} className="flex items-start gap-2 text-xs text-slate-200/90">
                        <CheckCircle2 className="w-3.5 h-3.5 text-sky-300 shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </LiquidMetalSurface>

              {/* Legal & Corporate Governance */}
              <LiquidMetalSurface
                roundedClassName="rounded-2xl"
                className="h-full shadow-lg"
                innerClassName="p-6 sm:p-7 space-y-4 h-full"
                metalConfig={{ colorBack: '#3b82f6', colorTint: '#93c5fd' }}
              >
                <div className="relative z-10 space-y-4">
                  <div className="flex items-center gap-2 text-sky-300 font-bold text-xs uppercase tracking-wider font-['Poppins']">
                    <Scale className="w-4 h-4" />
                    <span>INC-34 e-AOA Corporate Governance</span>
                  </div>
                  <h3 className="text-xl font-bold text-white font-['Poppins']">
                    Statutory Structure &amp; Shareholder Safety
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-200/90 leading-relaxed">
                    The company adheres strictly to the regulatory safeguards of the Companies Act, 2013, ensuring rigorous corporate
                    integrity, audit accountability, and transparent institutional governance.
                  </p>
                  <div className="space-y-2.5 pt-2 text-xs text-slate-200/90">
                    <div className="p-3.5 bg-slate-950/45 rounded-xl border border-white/15">
                      <strong className="text-white block mb-0.5">Section 122 Regulatory Adherence:</strong>
                      <span>One Person Company governance provisions governing director resolutions, minutes books, and administrative operations.</span>
                    </div>

                    <div className="p-3.5 bg-slate-950/45 rounded-xl border border-white/15">
                      <strong className="text-white block mb-0.5">Statutory Audit &amp; Witness Verification:</strong>
                      <span>Incorporation attested by Fellow Chartered Accountant (FCA) CA. Sanjay Karnatak (Membership No. 501670), Noida.</span>
                    </div>
                  </div>
                </div>
              </LiquidMetalSurface>
            </div>
          </div>
        )}
          </div>
        </LiquidMetalSurface>
      </div>

      {/* Certificate of Incorporation Modal */}
      {isCertificateModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 md:backdrop-blur-xs animate-fadeIn"
          onClick={() => setIsCertificateModalOpen(false)}
        >
          <div
            className="bg-white rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200 relative max-h-[90vh] overflow-y-auto text-left"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setIsCertificateModalOpen(false)}
              className="absolute top-4 right-4 p-1.5 text-slate-400 hover:text-[#0F2042] hover:bg-slate-100 rounded-full transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Header with National Emblem / MCA Branding */}
            <div className="text-center pb-5 border-b border-slate-200">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#0F2042]/5 text-[#0F2042] mb-3">
                <Landmark className="w-6 h-6 text-blue-600" />
              </div>
              <div className="text-[11px] font-bold tracking-widest text-blue-600 uppercase font-['Poppins']">
                Government of India • Ministry of Corporate Affairs
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-[#0F2042] font-['Poppins'] mt-1">
                Certificate of Incorporation
              </h3>
              <p className="text-[11px] text-slate-500 mt-1">
                [Pursuant to sub-section (2) of section 7 and sub-section (1) of section 8 of the Companies Act, 2013 and rule 18 of the Companies (Incorporation) Rules, 2014]
              </p>
            </div>

            {/* Certificate Body */}
            <div className="py-5 space-y-4 text-xs sm:text-sm text-slate-700 leading-relaxed">
              <p>
                I hereby certify that <strong>GEOVERSED PLAYGROUND AI SOLUTION (OPC) PRIVATE LIMITED</strong> is incorporated on this date under the Companies Act, 2013 and that the company is a <strong>One Person Company</strong> limited by shares.
              </p>

              <div className="bg-[#F8F9FA] rounded-xl p-4 border border-slate-200/80 space-y-2.5 text-xs">
                <div className="flex flex-col sm:flex-row sm:justify-between gap-0.5 sm:gap-4 border-b border-slate-200/60 pb-2">
                  <span className="text-slate-500">Corporate Entity:</span>
                  <span className="font-semibold text-[#0F2042] sm:text-right">GEOVERSED PLAYGROUND AI SOLUTION (OPC) PRIVATE LIMITED</span>
                </div>
                <div className="flex flex-col sm:flex-row sm:justify-between gap-0.5 sm:gap-4 border-b border-slate-200/60 pb-2">
                  <span className="text-slate-500">Company Category:</span>
                  <span className="font-semibold text-[#0F2042] sm:text-right">One Person Company (OPC)</span>
                </div>
                <div className="flex flex-col sm:flex-row sm:justify-between gap-0.5 sm:gap-4 border-b border-slate-200/60 pb-2">
                  <span className="text-slate-500">State / RoC:</span>
                  <span className="font-semibold text-[#0F2042] sm:text-right">RoC - Uttarakhand</span>
                </div>
                <div className="flex flex-col sm:flex-row sm:justify-between gap-0.5 sm:gap-4 border-b border-slate-200/60 pb-2">
                  <span className="text-slate-500">Registered Office:</span>
                  <span className="font-semibold text-[#0F2042] sm:text-right">Khatyari, Manoj Vihar, Almora, Uttarakhand 263601</span>
                </div>
                <div className="flex flex-col sm:flex-row sm:justify-between gap-0.5 sm:gap-4 border-b border-slate-200/60 pb-2">
                  <span className="text-slate-500">Founder &amp; Director:</span>
                  <span className="font-semibold text-[#0F2042] sm:text-right">Mr. Varun Rawat</span>
                </div>
                <div className="flex flex-col sm:flex-row sm:justify-between gap-0.5 sm:gap-4">
                  <span className="text-slate-500">Statutory Charters:</span>
                  <span className="font-semibold text-[#0F2042] sm:text-right">Form INC-33 (e-MOA) &amp; Form INC-34 (e-AOA)</span>
                </div>
              </div>

              <div className="flex items-center gap-2 p-3 bg-emerald-50 text-emerald-800 border border-emerald-200/60 rounded-lg text-xs">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Statutory compliance active and attested under MCA Central Registration Centre provisions.</span>
              </div>
            </div>

            {/* Modal Actions */}
            <div className="pt-3 border-t border-slate-200 flex items-center justify-between gap-3">
              <a
                href="/reports/incorporation_certificate.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#B3864B] hover:bg-[#8C5D27] text-white text-xs font-semibold rounded-lg transition-colors shadow-xs"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Open Certificate PDF</span>
                <ExternalLink className="w-3 h-3 ml-0.5" />
              </a>

              <button
                type="button"
                onClick={() => setIsCertificateModalOpen(false)}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-[#0F2042] text-xs font-semibold rounded-lg transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
