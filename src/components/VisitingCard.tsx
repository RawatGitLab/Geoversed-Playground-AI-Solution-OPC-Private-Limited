import React, { useMemo } from 'react';
import { Globe, Mail, MapPin, Phone } from 'lucide-react';
import { Logo } from './Logo';

interface VisitingCardData {
  name: string;
  role: string;
  companyLine: string;
  brandTitle: string;
  brandSubtitle: string;
  tagline: string;
  website: string;
  email: string;
  phone: string;
  location: string;
  services: string;
  cin: string;
  udyam: string;
}

const STORAGE_KEY = 'geoversed_visiting_card_v1';

const DEFAULT_CARD_DATA: VisitingCardData = {
  name: 'Mr. Varun Rawat',
  role: 'CEO & Director',
  companyLine: 'Geoversed Playground AI Solution OPC Private Limited',
  brandTitle: 'GEOVERSED PLAYGROUND',
  brandSubtitle: 'AI Solution OPC Pvt. Ltd.',
  tagline:
    'Where Field Expertise Meets Smart Technology and GeoSpatial Intelligence for Sustainable Solutions',
  website: 'https://geoversed-playground-ai-solution-opc.netlify.app/',
  email: 'geoversedmailbox@gmail.com',
  phone: '+91 82737 53398',
  location: 'Uttarakhand, India',
  services: 'Web GIS · e-Governance · AI-Driven Solutions · GIS Training & Consultancy',
  cin: 'U62010UT2026OPC022368',
  udyam: 'UK-01-0017212',
};

function loadCardData(): VisitingCardData {
  if (typeof window === 'undefined') return DEFAULT_CARD_DATA;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_CARD_DATA;
    const parsed = JSON.parse(raw) as Partial<VisitingCardData>;
    return { ...DEFAULT_CARD_DATA, ...parsed };
  } catch {
    return DEFAULT_CARD_DATA;
  }
}

function toSafeWebsiteHref(url: string): string {
  const trimmed = url.trim();
  if (!trimmed) return '#';
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

export const VisitingCard: React.FC = () => {
  const data = useMemo(() => loadCardData(), []);

  return (
    <div
      className="relative w-full grid grid-cols-1 sm:grid-cols-[39%_61%] rounded-xl overflow-hidden bg-white shadow-[0_22px_56px_rgba(0,0,0,0.62)] font-['Inter',sans-serif]"
      role="region"
      aria-label={`${data.name} visiting card`}
    >
      {/* Left Brand Identity Panel (Deep Navy with subtle topographic contour lines) */}
      <div className="relative flex flex-col justify-between bg-[#0B1B36] text-white px-3.5 py-4 overflow-hidden">
        <svg
          viewBox="0 0 180 220"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 w-full h-full opacity-[0.14]"
        >
          <path d="M-20 190 C30 155, 75 170, 120 120 S175 80, 200 60" stroke="#D4A76A" strokeWidth="1" />
          <path d="M-20 205 C35 170, 80 185, 130 135 S180 95, 205 78" stroke="#D4A76A" strokeWidth="0.8" />
          <path d="M-15 220 C42 186, 88 200, 140 150 S188 112, 210 98" stroke="#D4A76A" strokeWidth="0.7" />
          <ellipse cx="148" cy="182" rx="54" ry="28" stroke="#D4A76A" strokeWidth="0.7" />
          <ellipse cx="148" cy="182" rx="34" ry="17" stroke="#D4A76A" strokeWidth="0.6" />
        </svg>

        <div className="relative z-10 flex flex-col items-start gap-2.5">
          <Logo variant="light" showText={false} size="sm" />
          <div>
            <p className="font-['Poppins'] text-[11px] font-bold tracking-[0.06em] text-white leading-tight">
              {data.brandTitle}
            </p>
            <p className="text-[9.5px] font-medium text-[#D4A76A] mt-0.5 leading-snug">
              {data.brandSubtitle}
            </p>
          </div>
          <div className="w-8 h-px bg-[#D4A76A]/60" aria-hidden="true" />
          <p className="text-[9.5px] text-slate-200/90 leading-relaxed italic">
            {data.tagline}
          </p>
        </div>

        <div className="relative z-10 mt-4 pt-2 border-t border-white/12 space-y-0.5 text-[8px] text-slate-300/90 tabular-nums leading-tight">
          <p className="whitespace-nowrap">CIN: {data.cin}</p>
          <p className="whitespace-nowrap">Udyam: {data.udyam}</p>
        </div>
      </div>

      {/* Right Executive Contact Panel (Crisp White) */}
      <div className="flex flex-col justify-between p-4 bg-white text-[#0B1B36] min-w-0">
        <div>
          <div className="min-w-0">
            <h3 className="font-['Poppins'] text-[17px] font-bold tracking-[-0.02em] text-[#0B1B36] leading-tight">
              {data.name}
            </h3>
            <p className="text-[11px] font-semibold text-[#8A612F] tracking-[0.02em] mt-0.5 leading-tight">
              {data.role}
            </p>
            <p className="text-[9.5px] text-slate-600 mt-1 leading-snug">
              {data.companyLine}
            </p>
          </div>

          <div className="my-2.5 h-px bg-slate-200" aria-hidden="true" />

          <ul className="space-y-1.5 text-[10.5px] text-slate-700">
            <li className="flex items-center gap-2 min-w-0">
              <Globe className="w-3.5 h-3.5 text-[#946E44] shrink-0" aria-hidden="true" />
              <a
                href={toSafeWebsiteHref(data.website)}
                target="_blank"
                rel="noopener noreferrer"
                className="truncate hover:text-[#0B1B36] hover:underline underline-offset-2 transition-colors"
                title={data.website}
              >
                {data.website}
              </a>
            </li>
            <li className="flex items-center gap-2 min-w-0">
              <Mail className="w-3.5 h-3.5 text-[#946E44] shrink-0" aria-hidden="true" />
              <a
                href={`mailto:${data.email}`}
                className="truncate hover:text-[#0B1B36] hover:underline underline-offset-2 transition-colors"
              >
                {data.email}
              </a>
            </li>
            <li className="flex items-center gap-2 min-w-0">
              <Phone className="w-3.5 h-3.5 text-[#946E44] shrink-0" aria-hidden="true" />
              <a
                href={`tel:${data.phone.replace(/\s+/g, '')}`}
                className="truncate tabular-nums hover:text-[#0B1B36] hover:underline underline-offset-2 transition-colors"
              >
                {data.phone}
              </a>
            </li>
            <li className="flex items-center gap-2 min-w-0">
              <MapPin className="w-3.5 h-3.5 text-[#946E44] shrink-0" aria-hidden="true" />
              <span className="truncate">{data.location}</span>
            </li>
          </ul>
        </div>

        <p className="mt-3 pt-2 border-t border-slate-100 text-[9px] text-slate-500 leading-relaxed">
          {data.services}
        </p>
      </div>
    </div>
  );
};
