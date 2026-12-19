import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { ArrowRight, Globe2 } from 'lucide-react';
import { Logo } from './Logo';
import { DIRECTOR_FEATURED_WORK } from '../data/directorData';

interface SatelliteLandingPageProps {
  onEnterWebsite: (targetSection?: string) => void;
}

interface RadarSite {
  name: string;
  state: string;
  region: string;
  lat: number;
  lng: number;
  isPrimary?: boolean;
}

const LIVE_PROJECTS = DIRECTOR_FEATURED_WORK.filter((project) =>
  Boolean(project.demoUrl || project.linkUrl)
).map((project) => ({
  id: project.id,
  title: project.title,
  url: project.demoUrl || project.linkUrl || '#',
}));

const GEOVERSED_RADAR_SITES: RadarSite[] = [
  {
    name: 'GEOVERSED Headquarters',
    state: 'Uttarakhand',
    region: 'Almora, Uttarakhand',
    lat: 29.5971,
    lng: 79.6591,
    isPrimary: true,
  },
];

export const SatelliteLandingPage: React.FC<SatelliteLandingPageProps> = ({
  onEnterWebsite,
}) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const [isExiting, setIsExiting] = useState(false);
  const [isZoomLoopActive, setIsZoomLoopActive] = useState(false);

  const handleOpenWebsite = (targetSection?: string) => {
    if (isExiting) return;
    setIsExiting(true);
    window.setTimeout(() => {
      onEnterWebsite(targetSection);
    }, 320);
  };

  useEffect(() => {
    const container = mapContainerRef.current;
    if (!container || mapInstanceRef.current) return;

    const isMobileViewport = window.innerWidth < 768;
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const targetCenter: [number, number] = isMobileViewport
      ? [23.5, 80.5]
      : [25.0, 79.0];
    const targetZoom = isMobileViewport ? 4 : 5;
    const worldCenter: [number, number] = [20, 15];
    const worldZoom = isMobileViewport ? 1 : 2;

    const map = L.map(container, {
      center: prefersReducedMotion ? targetCenter : worldCenter,
      zoom: prefersReducedMotion ? targetZoom : worldZoom,
      minZoom: 1,
      maxZoom: 17,
      zoomControl: false,
      attributionControl: false,
      worldCopyJump: true,
      fadeAnimation: false,
    });

    mapInstanceRef.current = map;

    // Satellite Imagery Tile Layer (Esri World Imagery)
    const satelliteLayer = L.tileLayer(
      'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
      {
        attribution: 'Esri World Imagery',
        minZoom: 1,
        maxZoom: 18,
        keepBuffer: 6,
        updateWhenIdle: false,
        updateWhenZooming: true,
      }
    ).addTo(map);

    // Render pulsing green radar beacons across project locations
    GEOVERSED_RADAR_SITES.forEach((site) => {
      const beaconHtml = `
        <div class="geoversed-radar-beacon" role="img" aria-label="${site.name}">
          <span class="geoversed-radar-ring"></span>
          <span class="geoversed-radar-ring geoversed-radar-ring--delayed"></span>
          <span class="geoversed-radar-core"></span>
        </div>
      `;

      const icon = L.divIcon({
        className: 'geoversed-radar-marker',
        html: beaconHtml,
        iconSize: [34, 34],
        iconAnchor: [17, 17],
      });

      const marker = L.marker([site.lat, site.lng], { icon }).addTo(map);

      const popupContent = document.createElement('div');
      popupContent.className = 'geoversed-popup-card';

      const headerEl = document.createElement('div');
      headerEl.className = 'geoversed-popup-header';

      const titleEl = document.createElement('h3');
      titleEl.className = 'geoversed-popup-title';
      titleEl.textContent = site.state;

      const metaEl = document.createElement('p');
      metaEl.className = 'geoversed-popup-meta';
      metaEl.textContent = `Projects: ${LIVE_PROJECTS.length}`;

      headerEl.appendChild(titleEl);
      headerEl.appendChild(metaEl);

      const listEl = document.createElement('div');
      listEl.className = 'geoversed-popup-list';

      LIVE_PROJECTS.forEach((project) => {
        const itemLink = document.createElement('a');
        itemLink.className = 'geoversed-popup-item';
        itemLink.href = project.url;
        itemLink.target = '_blank';
        itemLink.rel = 'noopener noreferrer';
        itemLink.title = `${project.title} — Open live site`;

        const itemTitle = document.createElement('span');
        itemTitle.className = 'geoversed-popup-item-title';
        itemTitle.textContent = project.title;

        const itemBadge = document.createElement('span');
        itemBadge.className = 'geoversed-popup-item-link';
        itemBadge.textContent = 'Live ↗';

        itemLink.appendChild(itemTitle);
        itemLink.appendChild(itemBadge);
        listEl.appendChild(itemLink);
      });

      const viewMoreBtn = document.createElement('button');
      viewMoreBtn.type = 'button';
      viewMoreBtn.className = 'geoversed-popup-btn';
      viewMoreBtn.textContent = 'View More →';

      popupContent.appendChild(headerEl);
      popupContent.appendChild(listEl);
      popupContent.appendChild(viewMoreBtn);

      let closeTimer: number | null = null;

      const cancelClose = () => {
        if (closeTimer !== null) {
          window.clearTimeout(closeTimer);
          closeTimer = null;
        }
      };

      const scheduleClose = () => {
        cancelClose();
        closeTimer = window.setTimeout(() => {
          marker.closePopup();
        }, 320);
      };

      viewMoreBtn.addEventListener('click', (evt) => {
        evt.stopPropagation();
        marker.closePopup();
        handleOpenWebsite('#projects');
      });

      popupContent.addEventListener('mouseenter', cancelClose);
      popupContent.addEventListener('mouseleave', scheduleClose);

      const getPopupOffset = (): [number, number] =>
        window.innerWidth < 768 ? [0, 260] : [172, 138];

      marker.bindPopup(popupContent, {
        closeButton: false,
        autoPan: false,
        offset: getPopupOffset(),
        className: 'geoversed-state-popup',
      });

      const openPopupPositioned = () => {
        cancelClose();
        const popup = marker.getPopup();
        if (popup) {
          popup.options.offset = getPopupOffset();
          popup.update();
        }
        marker.openPopup();
      };

      marker.on('mouseover', openPopupPositioned);

      marker.on('mouseout', scheduleClose);

      marker.on('click', openPopupPositioned);
    });

    const handleResize = () => {
      map.invalidateSize();
    };
    window.addEventListener('resize', handleResize);

    // Fly from full world map to the India/Uttarakhand view, then begin the zoom loop
    let introTimer: number | null = null;
    let settleTimer: number | null = null;

    const handleIntroMoveEnd = () => {
      map.invalidateSize({ animate: false });
      satelliteLayer.redraw();
      settleTimer = window.setTimeout(() => {
        map.invalidateSize({ animate: false });
        setIsZoomLoopActive(true);
      }, 220);
    };

    if (!prefersReducedMotion) {
      introTimer = window.setTimeout(() => {
        map.once('moveend', handleIntroMoveEnd);
        map.flyTo(targetCenter, targetZoom, {
          animate: true,
          duration: 2.5,
          easeLinearity: 0.25,
        });
      }, 750);
    }

    return () => {
      if (introTimer !== null) {
        window.clearTimeout(introTimer);
      }
      if (settleTimer !== null) {
        window.clearTimeout(settleTimer);
      }
      map.off('moveend', handleIntroMoveEnd);
      window.removeEventListener('resize', handleResize);
      map.remove();
      mapInstanceRef.current = null;
    };
  }, []);

  return (
    <div
      id="satellite-landing-gateway"
      role="region"
      aria-label="GEOVERSED Satellite Landing Gateway"
      className={`fixed inset-0 z-[100] w-screen h-[100dvh] bg-[#0a2335] overflow-hidden transition-opacity duration-300 ${
        isExiting ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Full-Screen Interactive Satellite Map (CSS zoom isolated to outer wrapper) */}
      <div
        className={`absolute inset-0 w-full h-full bg-[#0a2335] ${
          isZoomLoopActive ? 'geoversed-map-zoom' : ''
        }`}
      >
        <div
          ref={mapContainerRef}
          className="w-full h-full bg-[#0a2335]"
          aria-label="Interactive satellite map of India and Himalayan project sites"
        />
      </div>

      {/* Top-Left Clickable Company Logo */}
      <div className="absolute top-4 left-4 sm:top-6 sm:left-6 z-[1000] max-w-[calc(100vw-2rem)]">
        <button
          id="landing-company-logo-btn"
          type="button"
          onClick={() => handleOpenWebsite()}
          title="Click logo to open GEOVERSED website"
          aria-label="GEOVERSED — Click to open website"
          className="group flex items-center gap-2.5 sm:gap-3.5 px-3.5 py-2 sm:px-4.5 sm:py-2.5 rounded-2xl bg-[#071024]/82 hover:bg-[#0B1733]/94 backdrop-blur-md border border-white/25 hover:border-sky-400/75 shadow-[0_12px_36px_rgba(0,0,0,0.55)] transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
        >
          <Logo variant="light" size="md" subtitleColor="#D4A76A" />
          <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-white/10 group-hover:bg-sky-500/25 border border-white/15 group-hover:border-sky-300/60 text-white shrink-0 transition-all duration-200">
            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </span>
        </button>
      </div>

      {/* Bottom-Right Explore Action Button (matching reference layout) */}
      <div className="absolute bottom-7 right-4 sm:bottom-9 sm:right-7 z-[1000]">
        <div className="p-2 rounded-xl bg-black/35 backdrop-blur-md border border-white/15 shadow-2xl">
          <button
            id="landing-explore-btn"
            type="button"
            onClick={() => handleOpenWebsite()}
            className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-lg bg-[#0B7A4B] hover:bg-[#0E935B] text-white text-sm font-semibold tracking-wide shadow-lg transition-all duration-200 active:scale-[0.98] cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300 min-h-[44px]"
          >
            <Globe2 className="w-4 h-4 shrink-0" />
            <span>Explore GEOVERSED</span>
          </button>
        </div>
      </div>

      {/* Static Map Attribution (stays crisp and unclipped during map zoom) */}
      <div className="absolute bottom-0 right-0 z-[1000] px-1.5 py-0.5 bg-white/75 text-[#333] text-[10px] leading-tight pointer-events-none select-none">
        Leaflet | Esri World Imagery
      </div>
    </div>
  );
};
