import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Globe2 } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { VisitingCard } from './VisitingCard';
import { ThreeLocationPin } from './ThreeLocationPin';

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

const GEOVERSED_RADAR_SITES: RadarSite[] = [
  {
    name: 'GEOVERSED Headquarters',
    state: 'Uttarakhand',
    region: 'Almora, Uttarakhand',
    lat: 29.595064,
    lng: 79.634922,
    isPrimary: true,
  },
];

export const SatelliteLandingPage: React.FC<SatelliteLandingPageProps> = ({
  onEnterWebsite,
}) => {
  const { t } = useLanguage();
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const closeCardTimerRef = useRef<number | null>(null);
  const isCardVisibleRef = useRef(false);
  const [isExiting, setIsExiting] = useState(false);
  const [isZoomLoopActive, setIsZoomLoopActive] = useState(false);
  const [isVisitingCardVisible, setIsVisitingCardVisible] = useState(false);
  const [cardPosition, setCardPosition] = useState<{ left: number; top: number } | null>(null);
  const [buildingMountEl, setBuildingMountEl] = useState<HTMLElement | null>(null);

  useEffect(() => {
    isCardVisibleRef.current = isVisitingCardVisible;
  }, [isVisitingCardVisible]);

  const clearCardCloseTimer = () => {
    if (closeCardTimerRef.current !== null) {
      window.clearTimeout(closeCardTimerRef.current);
      closeCardTimerRef.current = null;
    }
  };

  const scheduleCardClose = () => {
    clearCardCloseTimer();
    closeCardTimerRef.current = window.setTimeout(() => {
      setIsVisitingCardVisible(false);
    }, 260);
  };

  useEffect(() => {
    if (!isVisitingCardVisible) return;
    const handleKeyDown = (evt: KeyboardEvent) => {
      if (evt.key === 'Escape') {
        setIsVisitingCardVisible(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isVisitingCardVisible]);

  useEffect(() => {
    return () => clearCardCloseTimer();
  }, []);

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

    // Target extent matching reference view (Almora HQ, Lake Mansarovar, Delhi NCR)
    const targetCenter: [number, number] = [29.6, 79.14];
    const targetBounds = L.latLngBounds([27.85, 75.62], [31.35, 82.66]);
    const defaultTargetZoom = isMobileViewport ? 6 : window.innerWidth < 1100 ? 7 : 8;
    const worldCenter: [number, number] = [20, 15];
    const worldZoom = isMobileViewport ? 1 : 2;

    const map = L.map(container, {
      center: prefersReducedMotion ? targetCenter : worldCenter,
      zoom: prefersReducedMotion ? defaultTargetZoom : worldZoom,
      zoomSnap: 1,
      zoomDelta: 1,
      minZoom: 1,
      maxZoom: 17,
      zoomControl: false,
      attributionControl: false,
      worldCopyJump: true,
      fadeAnimation: false,
    });

    const getIntegerTargetZoom = () => {
      const size = map.getSize();
      if (size.x > 0 && size.y > 0) {
        const boundsZoom = Math.floor(map.getBoundsZoom(targetBounds, false));
        if (Number.isFinite(boundsZoom)) {
          return Math.min(8, Math.max(5, boundsZoom));
        }
      }
      return defaultTargetZoom;
    };

    if (prefersReducedMotion) {
      map.setView(targetCenter, getIntegerTargetZoom(), { animate: false });
    }

    mapInstanceRef.current = map;

    // Satellite Imagery Tile Layer (Esri World Imagery — integer zoom levels only)
    L.tileLayer(
      'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
      {
        attribution: 'Esri World Imagery',
        minZoom: 1,
        maxNativeZoom: 17,
        maxZoom: 17,
        keepBuffer: 6,
        updateWhenIdle: false,
        updateWhenZooming: false,
      }
    ).addTo(map);

    // Render glowing 3D location pin anchored onto pulsing ground rings
    GEOVERSED_RADAR_SITES.forEach((site) => {
      const beaconHtml = `
        <div class="geoversed-radar-beacon" role="img" aria-label="${site.name}" style="width:44px;height:44px;">
          <span class="geoversed-radar-ring"></span>
          <span class="geoversed-radar-ring geoversed-radar-ring--delayed"></span>
          <div class="geoversed-3d-building-slot" style="position:absolute;left:50%;top:50%;width:62px;height:62px;transform:translate(-50%,-82%);pointer-events:none;"></div>
        </div>
      `;

      const icon = L.divIcon({
        className: 'geoversed-radar-marker',
        html: beaconHtml,
        iconSize: [44, 44],
        iconAnchor: [22, 22],
      });

      const marker = L.marker([site.lat, site.lng], { icon }).addTo(map);
      const markerEl = marker.getElement();
      const slotEl = markerEl?.querySelector('.geoversed-3d-building-slot') as HTMLElement | null;
      if (slotEl) {
        setBuildingMountEl(slotEl);
      }

      const updateCardPositionFromMarker = () => {
        const pt = map.latLngToContainerPoint([site.lat, site.lng]);
        const vw = window.innerWidth;
        const vh = window.innerHeight;
        const margin = 16;
        const cardW = Math.min(440, vw - margin * 2);
        const cardH = Math.round(vw < 640 ? 340 : 242);

        // Position beside the 3D building marker when there is room, else cleanly centered below/above it
        let left = pt.x + 36;
        let top = pt.y - cardH / 2 - 10;

        if (left + cardW > vw - margin) {
          left = pt.x - cardW / 2;
          top = pt.y + 36;
        }
        if (top + cardH > vh - margin) {
          top = Math.max(margin, pt.y - cardH - 28);
        }

        left = Math.max(margin, Math.min(left, vw - cardW - margin));
        top = Math.max(margin, Math.min(top, vh - cardH - margin));

        setCardPosition({ left, top });
      };

      const showVisitingCard = () => {
        clearCardCloseTimer();
        updateCardPositionFromMarker();
        setIsVisitingCardVisible(true);
      };

      marker.on('mouseover', showVisitingCard);
      marker.on('mouseout', scheduleCardClose);
      marker.on('click', (evt) => {
        L.DomEvent.stopPropagation(evt);
        clearCardCloseTimer();
        updateCardPositionFromMarker();
        setIsVisitingCardVisible((prev) => !prev);
      });

      map.on('click', () => {
        clearCardCloseTimer();
        setIsVisitingCardVisible(false);
      });
      map.on('move', () => {
        if (mapInstanceRef.current === map && isCardVisibleRef.current) {
          updateCardPositionFromMarker();
        }
      });
    });

    const handleResize = () => {
      map.invalidateSize();
    };
    window.addEventListener('resize', handleResize);

    // Fly from full world map to the India/Uttarakhand view, then begin the zoom loop
    let isDisposed = false;
    let introTimer: number | null = null;
    let settleTimer: number | null = null;

    const handleIntroMoveEnd = () => {
      if (isDisposed || mapInstanceRef.current !== map) return;
      map.invalidateSize({ animate: false });
      settleTimer = window.setTimeout(() => {
        if (isDisposed || mapInstanceRef.current !== map) return;
        map.invalidateSize({ animate: false });
        setIsZoomLoopActive(true);
      }, 220);
    };

    if (!prefersReducedMotion) {
      introTimer = window.setTimeout(() => {
        if (isDisposed || mapInstanceRef.current !== map || !container.isConnected) return;
        map.invalidateSize({ animate: false });
        const size = map.getSize();
        const currentCenter = map.getCenter();
        const canFly =
          size.x > 0 &&
          size.y > 0 &&
          Number.isFinite(currentCenter.lat) &&
          Number.isFinite(currentCenter.lng) &&
          Number.isFinite(map.getZoom());

        const fittedZoom = getIntegerTargetZoom();

        if (!canFly) {
          map.setView(targetCenter, fittedZoom, { animate: false });
          handleIntroMoveEnd();
          return;
        }

        try {
          map.once('moveend', handleIntroMoveEnd);
          map.flyTo(targetCenter, fittedZoom, {
            animate: true,
            duration: 2.5,
            easeLinearity: 0.25,
          });
        } catch {
          map.off('moveend', handleIntroMoveEnd);
          map.setView(targetCenter, fittedZoom, { animate: false });
          handleIntroMoveEnd();
        }
      }, 750);
    }

    return () => {
      isDisposed = true;
      if (introTimer !== null) {
        window.clearTimeout(introTimer);
      }
      if (settleTimer !== null) {
        window.clearTimeout(settleTimer);
      }
      setBuildingMountEl(null);
      map.stop();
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
      aria-label={t('sat.gatewayAria')}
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
          aria-label={t('sat.mapAria')}
        />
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
            <span>{t('sat.exploreBtn')}</span>
          </button>
        </div>
      </div>

      {/* Floating Visiting Card on Radar Marker Hover */}
      {isVisitingCardVisible && cardPosition && (
        <div
          id="geoversed-visiting-card-hover"
          role="dialog"
          aria-label="Mr. Varun Rawat — Geoversed Playground Visiting Card"
          onMouseEnter={clearCardCloseTimer}
          onMouseLeave={scheduleCardClose}
          style={{
            left: `${cardPosition.left}px`,
            top: `${cardPosition.top}px`,
            width: 'min(440px, calc(100vw - 2rem))',
          }}
          className="fixed z-[1200] transition-opacity duration-200 animate-in fade-in zoom-in-95"
        >
          <VisitingCard />
        </div>
      )}

      {/* Static Map Attribution (stays crisp and unclipped during map zoom) */}
      <div className="absolute bottom-0 right-0 z-[1000] px-1.5 py-0.5 bg-white/75 text-[#333] text-[10px] leading-tight pointer-events-none select-none">
        Leaflet | Esri World Imagery
      </div>

      {/* Three.js Glowing 3D Location Pin mounted inside the Almora HQ map marker */}
      {buildingMountEl && createPortal(<ThreeLocationPin />, buildingMountEl)}
    </div>
  );
};
