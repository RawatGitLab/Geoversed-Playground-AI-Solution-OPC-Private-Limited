// On-demand desktop-only loader for Vanta.js effects.
// Completely skips loading Three.js (~600KB) and Vanta.js on mobile viewports/devices
// so mobile loads stay fast and WebGL-free.

type VantaEffectName = 'CLOUDS' | 'GLOBE';

export interface VantaInstance {
  destroy: () => void;
}

declare global {
  interface Window {
    THREE?: unknown;
    VANTA?: {
      CLOUDS?: (options: Record<string, unknown>) => VantaInstance;
      GLOBE?: (options: Record<string, unknown>) => VantaInstance;
    };
  }
}

let threePromise: Promise<void> | null = null;
const effectPromises: Partial<Record<VantaEffectName, Promise<void>>> = {};

export function isMobileVantaDisabled(): boolean {
  if (typeof window === 'undefined') return true;

  const isNarrowViewport = !window.matchMedia('(min-width: 768px)').matches;
  const isCoarseTouchSmallScreen = window.matchMedia(
    '(hover: none) and (pointer: coarse) and (max-width: 1024px)'
  ).matches;
  const isMobileUserAgent =
    typeof navigator !== 'undefined' &&
    /Android|webOS|iPhone|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);

  return isNarrowViewport || isCoarseTouchSmallScreen || isMobileUserAgent;
}

function loadScriptOnce(src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(`script[src="${src}"]`);
    if (existing) {
      if (existing.dataset.loaded === 'true') {
        resolve();
        return;
      }
      existing.addEventListener('load', () => resolve(), { once: true });
      existing.addEventListener('error', () => reject(new Error(`Failed to load ${src}`)), {
        once: true,
      });
      return;
    }

    const script = document.createElement('script');
    script.src = src;
    script.async = true;
    script.addEventListener(
      'load',
      () => {
        script.dataset.loaded = 'true';
        resolve();
      },
      { once: true }
    );
    script.addEventListener(
      'error',
      () => reject(new Error(`Failed to load ${src}`)),
      { once: true }
    );
    document.head.appendChild(script);
  });
}

function ensureThree(): Promise<void> {
  if (window.THREE) {
    return Promise.resolve();
  }
  if (!threePromise) {
    threePromise = loadScriptOnce('/vendor/three.r134.min.js').catch((err) => {
      threePromise = null;
      throw err;
    });
  }
  return threePromise;
}

export async function loadVantaEffect(effect: VantaEffectName): Promise<boolean> {
  if (isMobileVantaDisabled()) {
    return false;
  }

  if (window.VANTA && typeof window.VANTA[effect] === 'function') {
    return true;
  }

  try {
    await ensureThree();

    // Re-check in case viewport became mobile while Three.js was loading
    if (isMobileVantaDisabled()) {
      return false;
    }

    if (!effectPromises[effect]) {
      const scriptSrc =
        effect === 'CLOUDS'
          ? '/vendor/vanta.clouds.min.js'
          : '/vendor/vanta.globe.min.js';

      effectPromises[effect] = loadScriptOnce(scriptSrc).catch((err) => {
        delete effectPromises[effect];
        throw err;
      });
    }

    await effectPromises[effect];

    if (isMobileVantaDisabled()) {
      return false;
    }

    return Boolean(window.VANTA && typeof window.VANTA[effect] === 'function');
  } catch (err) {
    console.warn(`Vanta ${effect} load skipped:`, err);
    return false;
  }
}
