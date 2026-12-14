import React, { useState, useMemo, useEffect, useRef } from 'react';
import { Search, Calendar, Sparkles, RefreshCw, ChevronDown } from 'lucide-react';
import { EventCard } from './EventCard';
import { getAllEvents, getEventYears, EVENT_CATEGORIES } from '../../data/events';
import { EventItem } from '../../types';
import { useLanguage } from '../../i18n/LanguageContext';
import { LiquidMetalSurface } from '../ui/liquid-metal';

interface EventsSectionProps {
  onSelectEvent: (event: EventItem) => void;
}

export const EventsSection: React.FC<EventsSectionProps> = ({ onSelectEvent }) => {
  const { t } = useLanguage();
  const allEvents = useMemo(() => getAllEvents(), []);
  const availableYears = useMemo(() => getEventYears(), []);
  const sectionRef = useRef<HTMLElement>(null);
  const vantaWavesRef = useRef<{ destroy: () => void } | null>(null);

  // Filter and search states
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedYear, setSelectedYear] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [visibleCount, setVisibleCount] = useState<number>(6);

  // Filter logic
  const filteredEvents = useMemo(() => {
    return allEvents.filter((ev) => {
      // Category filter
      if (selectedCategory !== 'All' && ev.category !== selectedCategory) {
        return false;
      }
      // Year filter
      if (selectedYear !== 'All') {
        const evYear = new Date(ev.date).getFullYear().toString();
        if (evYear !== selectedYear) {
          return false;
        }
      }
      // Search query (title and location)
      if (searchQuery.trim() !== '') {
        const q = searchQuery.toLowerCase().trim();
        const matchesTitle = ev.title.toLowerCase().includes(q);
        const matchesLocation = ev.location.toLowerCase().includes(q);
        const matchesSummary = ev.summary.toLowerCase().includes(q);
        if (!matchesTitle && !matchesLocation && !matchesSummary) {
          return false;
        }
      }
      return true;
    });
  }, [allEvents, selectedCategory, selectedYear, searchQuery]);

  const displayedEvents = useMemo(() => {
    return filteredEvents.slice(0, visibleCount);
  }, [filteredEvents, visibleCount]);

  const hasMore = visibleCount < filteredEvents.length;

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + 6);
  };

  const handleResetFilters = () => {
    setSelectedCategory('All');
    setSelectedYear('All');
    setSearchQuery('');
    setVisibleCount(6);
  };

  // Initialize Vanta.Waves 3D animation
  useEffect(() => {
    let isMounted = true;

    const initWaves = () => {
      if (!isMounted || !sectionRef.current || vantaWavesRef.current) return;
      if (typeof window !== 'undefined' && window.innerWidth < 768) return;
      const win = window as unknown as {
        VANTA?: {
          WAVES: (options: Record<string, unknown>) => { destroy: () => void };
        };
      };

      if (win.VANTA && typeof win.VANTA.WAVES === 'function') {
        try {
          vantaWavesRef.current = win.VANTA.WAVES({
            el: sectionRef.current,
            mouseControls: true,
            touchControls: true,
            gyroControls: false,
            minHeight: 200.0,
            minWidth: 200.0,
            scale: 1.0,
            scaleMobile: 1.0,
            color: 0xb4333,
          });
        } catch (err) {
          console.warn('Vanta Waves initialization note:', err);
        }
      }
    };

    const win = window as unknown as { VANTA?: { WAVES?: unknown } };
    if (win.VANTA?.WAVES) {
      initWaves();
    } else {
      const interval = setInterval(() => {
        const currentWin = window as unknown as { VANTA?: { WAVES?: unknown } };
        if (currentWin.VANTA?.WAVES) {
          clearInterval(interval);
          initWaves();
        }
      }, 100);

      const timeout = setTimeout(() => {
        clearInterval(interval);
      }, 6000);

      return () => {
        isMounted = false;
        clearInterval(interval);
        clearTimeout(timeout);
        if (vantaWavesRef.current) {
          vantaWavesRef.current.destroy();
          vantaWavesRef.current = null;
        }
      };
    }

    return () => {
      isMounted = false;
      if (vantaWavesRef.current) {
        vantaWavesRef.current.destroy();
        vantaWavesRef.current = null;
      }
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="events"
      className="relative bg-[#071024] border-t border-blue-400/30 overflow-hidden scroll-mt-20"
    >
      {/* Ambient background decoration */}
      <div className="hidden md:block absolute top-1/3 left-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="hidden md:block absolute bottom-1/4 right-0 w-96 h-96 bg-sky-400/5 rounded-full blur-3xl pointer-events-none" />

      <div className="w-full relative z-10">
        <LiquidMetalSurface
          roundedClassName="rounded-none"
          className="w-full !p-[3px]"
          innerClassName="w-full py-16 sm:py-20 px-4 sm:px-8 lg:px-12"
          metalConfig={{ colorBack: '#3b82f6', colorTint: '#93c5fd' }}
        >
          <div className="relative z-10 w-full">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          {/* Section Badge (Liquid Metal) */}
          <div className="mb-3.5 flex justify-center">
            <LiquidMetalSurface
              roundedClassName="rounded-full"
              className="inline-block transition-transform duration-300 hover:-translate-y-0.5"
              innerClassName="px-4 py-1.5 inline-flex items-center gap-2 text-white text-xs sm:text-sm font-semibold font-['Poppins']"
              metalConfig={{
                colorBack: '#3b82f6',
                colorTint: '#93c5fd',
              }}
            >
              <Sparkles className="relative z-10 w-3.5 h-3.5 text-sky-300" />
              <span className="relative z-10">{t('events.badge')}</span>
            </LiquidMetalSurface>
          </div>

          {/* Main Title (Liquid Metal) */}
          <div className="mb-3.5 flex justify-center">
            <LiquidMetalSurface
              roundedClassName="rounded-full"
              className="inline-block max-w-full transition-transform duration-300 hover:-translate-y-0.5"
              innerClassName="px-6 sm:px-9 py-2.5 sm:py-3.5"
              metalConfig={{
                colorBack: '#3b82f6',
                colorTint: '#93c5fd',
              }}
            >
              <h2 className="relative z-10 text-2xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight font-['Poppins'] drop-shadow-sm">
                {t('events.title')}
              </h2>
            </LiquidMetalSurface>
          </div>

          {/* Subtitle (Liquid Metal) */}
          <div className="flex justify-center">
            <LiquidMetalSurface
              roundedClassName="rounded-2xl"
              className="inline-block max-w-2xl transition-transform duration-300 hover:-translate-y-0.5"
              innerClassName="px-5 sm:px-7 py-2.5 sm:py-3"
              metalConfig={{
                colorBack: '#3b82f6',
                colorTint: '#93c5fd',
              }}
            >
              <p className="relative z-10 text-sm sm:text-base text-slate-100 leading-relaxed font-normal">
                {t('events.subtitle')}
              </p>
            </LiquidMetalSurface>
          </div>
        </div>

        {/* Floating Filter & Search Bar */}
        <div className="bg-white/95 md:backdrop-blur-md rounded-2xl p-4 sm:p-5 shadow-lg border border-slate-200/80 mb-6 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3.5">
          {/* Search Box */}
          <div className="relative flex-1 min-w-[220px]">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setVisibleCount(6);
              }}
              placeholder={t('events.searchPlaceholder')}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-slate-50/50 hover:bg-white"
              aria-label="Search events"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-600 p-1"
                aria-label="Clear search"
              >
                ✕
              </button>
            )}
          </div>

          {/* Year Dropdown Filter & Clear Filters */}
          <div className="flex items-center gap-3">
            <div className="relative shrink-0">
              <div className="flex items-center gap-2 pl-3.5 pr-8 py-2.5 rounded-xl border border-slate-200 text-sm font-medium text-slate-700 bg-slate-50/50 hover:bg-white transition-all cursor-pointer">
                <Calendar className="w-4 h-4 text-blue-600" />
                <select
                  value={selectedYear}
                  onChange={(e) => {
                    setSelectedYear(e.target.value);
                    setVisibleCount(6);
                  }}
                  className="bg-transparent focus:outline-none cursor-pointer pr-2 appearance-none text-slate-800"
                  aria-label="Filter events by year"
                >
                  <option value="All">{t('events.allYears')}</option>
                  {availableYears.map((yr) => (
                    <option key={yr} value={yr.toString()}>
                      {yr}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-4 h-4 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            {/* Clear All Filters Button */}
            {(selectedCategory !== 'All' || selectedYear !== 'All' || searchQuery !== '') && (
              <button
                type="button"
                onClick={handleResetFilters}
                className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-xl border border-red-200 bg-red-50 text-red-600 hover:bg-red-100 text-xs font-semibold transition-colors cursor-pointer shrink-0"
                title="Reset all filters"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Reset</span>
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Chips Bar */}
        <div className="flex items-center gap-2 overflow-x-auto pb-6 no-scrollbar">
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('All');
              setVisibleCount(6);
            }}
            className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 shrink-0 cursor-pointer shadow-2xs ${
              selectedCategory === 'All'
                ? 'bg-blue-600 text-white shadow-md shadow-blue-500/25 ring-2 ring-blue-400/40'
                : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200/80 hover:text-slate-900'
            }`}
          >
            {t('events.all')} ({allEvents.length})
          </button>

          {EVENT_CATEGORIES.map((cat) => {
            const count = allEvents.filter((e) => e.category === cat).length;
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat);
                  setVisibleCount(6);
                }}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 shrink-0 cursor-pointer shadow-2xs ${
                  isSelected
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-500/25 ring-2 ring-blue-400/40'
                    : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200/80 hover:text-slate-900'
                }`}
              >
                {cat} ({count})
              </button>
            );
          })}
        </div>

        {/* Results Counter */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-xs text-[#FFD700] font-medium drop-shadow-xs">
            Showing <span className="font-bold text-[#FFD700]">{displayedEvents.length}</span> of{' '}
            <span className="font-bold text-[#FFD700]">{filteredEvents.length}</span> events
          </p>
        </div>

        {/* Grid of Event Cards */}
        {filteredEvents.length === 0 ? (
          /* Empty State */
          <div className="bg-white rounded-3xl p-10 text-center border border-slate-200/80 shadow-sm max-w-md mx-auto my-6">
            <h4 className="text-base font-bold text-slate-800 mb-2 font-['Poppins']">
              {t('events.noResults')}
            </h4>
            <p className="text-xs text-slate-500 mb-4">
              Try adjusting your category selection, year filter, or keywords.
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold px-4 py-2 rounded-full transition-colors cursor-pointer shadow-md"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Reset Filters</span>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {displayedEvents.map((event) => (
              <EventCard
                key={event.id}
                event={event}
                onSelectEvent={onSelectEvent}
              />
            ))}
          </div>
        )}

        {/* Load More Button */}
        {hasMore && (
          <div className="text-center mt-10">
            <button
              type="button"
              onClick={handleLoadMore}
              className="inline-flex items-center gap-2 px-8 py-3 rounded-full bg-white hover:bg-blue-600 text-slate-800 hover:text-white font-semibold text-sm border border-slate-200/90 hover:border-transparent shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5 cursor-pointer font-['Poppins']"
            >
              <span>{t('events.loadMore')}</span>
              <span className="text-xs px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 font-mono">
                +{Math.min(6, filteredEvents.length - visibleCount)}
              </span>
            </button>
          </div>
        )}
          </div>
        </LiquidMetalSurface>
      </div>
    </section>
  );
};
