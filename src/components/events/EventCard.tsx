import React, { useState, useRef, useEffect } from 'react';
import { Calendar, MapPin, Image as ImageIcon, Video, ArrowUpRight } from 'lucide-react';
import { EventItem, EventCategory } from '../../types';
import { resolveImageUrl, isVideoUrl } from '../../data/events';
import { registerVideo } from '../../utils/videoManager';
import { useLanguage } from '../../i18n/LanguageContext';
import { getLocalizedEvent, getLocalizedEventCategory } from '../../i18n/contentTranslations';

interface EventCardProps {
  event: EventItem;
  onSelectEvent?: (event: EventItem) => void;
}

// Category color mappings matching GEOVERSED colorful yet professional design language
const CATEGORY_COLORS: Record<EventCategory, { bg: string; text: string; border: string; dot: string }> = {
  Training: {
    bg: 'bg-emerald-500/10',
    text: 'text-emerald-700',
    border: 'border-emerald-500/20',
    dot: 'bg-emerald-500',
  },
  Workshop: {
    bg: 'bg-sky-500/10',
    text: 'text-sky-700',
    border: 'border-sky-500/20',
    dot: 'bg-sky-500',
  },
  MoU: {
    bg: 'bg-purple-500/10',
    text: 'text-purple-700',
    border: 'border-purple-500/20',
    dot: 'bg-purple-500',
  },
  Meeting: {
    bg: 'bg-amber-500/10',
    text: 'text-amber-700',
    border: 'border-amber-500/20',
    dot: 'bg-amber-500',
  },
  'Field Visit': {
    bg: 'bg-blue-500/10',
    text: 'text-blue-700',
    border: 'border-blue-500/20',
    dot: 'bg-blue-500',
  },
  'Guest Lecture': {
    bg: 'bg-violet-500/10',
    text: 'text-violet-700',
    border: 'border-violet-500/20',
    dot: 'bg-violet-500',
  },
};

export const EventCard: React.FC<EventCardProps> = ({ event, onSelectEvent }) => {
  const { t, language, locale } = useLanguage();
  const [isImgLoaded, setIsImgLoaded] = useState(false);
  const localizedEvent = getLocalizedEvent(event, language);
  const localizedCategory = getLocalizedEventCategory(event.category, language);

  const colors = CATEGORY_COLORS[event.category] || {
    bg: 'bg-blue-500/10',
    text: 'text-blue-700',
    border: 'border-blue-500/20',
    dot: 'bg-blue-500',
  };

  // Format date nicely in the active locale
  const formatDate = (dateString: string) => {
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString(locale, {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      });
    } catch {
      return dateString;
    }
  };

  // Optimized grid thumbnail URL (600x400 for high density and fast loading)
  const thumbnailUrl = resolveImageUrl(event.cover, 'thumb');

  const handleClick = (e: React.MouseEvent) => {
    if (onSelectEvent) {
      e.preventDefault();
      onSelectEvent(event);
    }
  };

  const photoCount = event.photos?.length || 0;
  const videoCount = event.videos?.length || 0;
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    return registerVideo(videoRef.current);
  }, [thumbnailUrl]);

  return (
    <a
      href={`#events/${event.id}`}
      onClick={handleClick}
      className="group relative flex flex-col bg-white rounded-2xl border border-slate-200/80 hover:border-blue-400/50 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-[transform,box-shadow,border-color] duration-300 overflow-hidden cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
      aria-label={`${t('events.viewDetails')}: ${localizedEvent.title}`}
    >
      {/* Cover Image Container */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
        {/* Skeleton loader */}
        {!isImgLoaded && (
          <div className="absolute inset-0 bg-gradient-to-r from-slate-200 via-slate-100 to-slate-200 animate-pulse" />
        )}

        {isVideoUrl(thumbnailUrl) ? (
          <video
            ref={videoRef}
            src={thumbnailUrl}
            muted
            loop
            playsInline
            preload="none"
            poster={event.photos?.[0] ? resolveImageUrl(event.photos[0], 'thumb') : undefined}
            onLoadedData={() => setIsImgLoaded(true)}
            onCanPlay={() => setIsImgLoaded(true)}
            className={`w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 ${
              isImgLoaded ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ) : (
          <img
            src={thumbnailUrl}
            alt={localizedEvent.title}
            width="400"
            height="250"
            loading="lazy"
            decoding="async"
            onLoad={() => setIsImgLoaded(true)}
            className={`w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 ${
              isImgLoaded ? 'opacity-100' : 'opacity-0'
            }`}
          />
        )}

        {/* Liquid Glass Overlay Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />

        {/* Top Floating Badge Bar */}
        <div className="absolute top-3.5 inset-x-3.5 flex items-center justify-between pointer-events-none">
          {/* Category Chip */}
          <span
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border shadow-xs ${colors.bg} ${colors.text} ${colors.border} bg-white/95`}
          >
            <span className={`w-1.5 h-1.5 rounded-full ${colors.dot}`} />
            {localizedCategory}
          </span>

          {/* Media Count Pill */}
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-slate-950/85 text-white text-[11px] font-medium border border-white/20 shadow-xs">
            {photoCount > 0 && (
              <span className="flex items-center gap-1">
                <ImageIcon className="w-3 h-3 text-sky-400" />
                {photoCount}
              </span>
            )}
            {photoCount > 0 && videoCount > 0 && (
              <span className="text-white/40">·</span>
            )}
            {videoCount > 0 && (
              <span className="flex items-center gap-1">
                <Video className="w-3 h-3 text-red-400" />
                {videoCount}
              </span>
            )}
          </div>
        </div>

        {/* Arrow Lift Icon Indicator on hover */}
        <div className="absolute bottom-3 right-3 w-8 h-8 rounded-full bg-white/90 group-hover:bg-blue-600 text-slate-700 group-hover:text-white flex items-center justify-center shadow-md transition-all duration-300 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 opacity-0 group-hover:opacity-100">
          <ArrowUpRight className="w-4 h-4" />
        </div>
      </div>

      {/* Card Content Area (Liquid Metal) */}
      <div
        className="liquid-metal-surface relative flex-1 flex flex-col p-[2px] overflow-hidden rounded-b-2xl"
        style={
          {
            '--lm-back': '#3b82f6',
            '--lm-tint': '#93c5fd',
          } as React.CSSProperties
        }
      >
        <div className="liquid-metal-core relative z-10 p-5 sm:p-6 flex-1 flex flex-col justify-between text-left rounded-b-[14px]">
          <span aria-hidden="true" className="liquid-metal-sheen" />
          <div className="relative z-10">
            {/* Date & Location Metas */}
            <div className="flex flex-wrap items-center gap-y-1 gap-x-3 text-xs text-slate-300 mb-2.5">
              <span className="inline-flex items-center gap-1 font-medium text-sky-200">
                <Calendar className="w-3.5 h-3.5 text-sky-400" />
                {formatDate(event.date)}
              </span>
              <span className="text-slate-500">•</span>
              <span className="inline-flex items-center gap-1 truncate max-w-[190px] text-slate-300">
                <MapPin className="w-3.5 h-3.5 text-sky-400/80" />
                {localizedEvent.location}
              </span>
            </div>

            {/* Event Title */}
            <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-sky-200 transition-colors line-clamp-2 leading-snug font-['Poppins'] mb-2">
              {localizedEvent.title}
            </h3>

            {/* Event Summary */}
            <p className="text-xs sm:text-sm text-slate-200 line-clamp-2 leading-relaxed">
              {localizedEvent.summary}
            </p>
          </div>

          {/* Bottom Micro Footer */}
          <div className="relative z-10 pt-3.5 mt-4 border-t border-white/15 flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-sky-300 group-hover:text-white">
            <span className="font-['Poppins'] tracking-wide">
              {photoCount} {photoCount === 1 ? t('events.photo') : t('events.photos')} · {videoCount} {videoCount === 1 ? t('events.video') : t('events.videos')}
            </span>
            <span className="inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform ml-auto">
              {t('events.viewGalleryDetails')} →
            </span>
          </div>
        </div>
      </div>
    </a>
  );
};
