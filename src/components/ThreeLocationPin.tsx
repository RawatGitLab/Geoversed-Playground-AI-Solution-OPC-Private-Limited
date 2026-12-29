import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

function createPinGlowTexture() {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    grad.addColorStop(0, 'rgba(255, 224, 150, 0.9)');
    grad.addColorStop(0.32, 'rgba(239, 68, 68, 0.42)');
    grad.addColorStop(0.68, 'rgba(239, 68, 68, 0.12)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function buildTeardropProfile(): THREE.Vector2[] {
  const pts: THREE.Vector2[] = [];
  // Pointed pin tip seated precisely at y = 0
  pts.push(new THREE.Vector2(0.0, 0.0));
  pts.push(new THREE.Vector2(0.06, 0.12));
  pts.push(new THREE.Vector2(0.18, 0.34));
  pts.push(new THREE.Vector2(0.34, 0.62));
  pts.push(new THREE.Vector2(0.52, 0.94));
  pts.push(new THREE.Vector2(0.66, 1.24));
  pts.push(new THREE.Vector2(0.72, 1.48));
  pts.push(new THREE.Vector2(0.71, 1.68));
  pts.push(new THREE.Vector2(0.64, 1.88));
  pts.push(new THREE.Vector2(0.50, 2.05));
  pts.push(new THREE.Vector2(0.30, 2.17));
  pts.push(new THREE.Vector2(0.12, 2.22));
  pts.push(new THREE.Vector2(0.0, 2.23));
  return pts;
}

export interface ThreeLocationPinProps {
  className?: string;
}

export const ThreeLocationPin: React.FC<ThreeLocationPinProps> = ({ className = '' }) => {
  const hostRef = useRef<HTMLDivElement>(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const isSoftwareGl = (() => {
      try {
        const probe = document.createElement('canvas').getContext('webgl2');
        if (!probe) return true;
        const ext = probe.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : probe.RENDERER;
        const gpu = String(probe.getParameter(param));
        probe.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    const size = 62;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      setFallback(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.24;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(size, size);
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = `${size}px`;
    renderer.domElement.style.height = `${size}px`;
    renderer.domElement.style.pointerEvents = 'none';
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    // Studio environment reflections so lacquer shell and gold bezel gleam
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 30);
    camera.position.set(0, 1.48, 5.25);
    camera.lookAt(0, 1.08, 0);

    // Three-point glossy studio lighting rig
    const hemiLight = new THREE.HemisphereLight(0xfff1e0, 0x3b1d1d, 0.9);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff8eb, 2.5);
    keyLight.position.set(3.8, 5.5, 4.5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xffe08a, 1.7);
    rimLight.position.set(-4.0, 2.8, -2.5);
    scene.add(rimLight);

    const glowTex = createPinGlowTexture();

    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];

    const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
      geometries.push(g);
      return g;
    };
    const trackMat = <T extends THREE.Material>(m: T): T => {
      materials.push(m);
      return m;
    };

    // High-gloss lacquered ruby-crimson shell (high visibility over mountain terrain)
    const pinBodyMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0xdc2626,
        emissive: 0x7f1d1d,
        emissiveIntensity: 0.48,
        metalness: 0.28,
        roughness: 0.12,
        clearcoat: 1.0,
        clearcoatRoughness: 0.05,
      })
    );

    const goldRingMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xe6be72,
        metalness: 0.95,
        roughness: 0.12,
        emissive: 0x8f631f,
        emissiveIntensity: 0.38,
      })
    );

    const navyCoreMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x0b1b36,
        metalness: 0.45,
        roughness: 0.32,
      })
    );

    const centerGlowMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xfff8dc,
        emissive: 0xffd166,
        emissiveIntensity: 1.9,
        metalness: 0.2,
        roughness: 0.08,
      })
    );

    const tipBaseMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xffe4a0,
        emissive: 0xf59e0b,
        emissiveIntensity: 1.75,
        metalness: 0.65,
        roughness: 0.18,
      })
    );

    // Ground glow halo beneath pin tip (static on the map surface)
    const baseRing = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(0.42, 0.04, 12, 40)), tipBaseMat);
    baseRing.rotation.x = Math.PI / 2;
    baseRing.position.y = 0.02;
    scene.add(baseRing);

    // Composite animated pin group (pivoted at bottom tip y = 0)
    const pinGroup = new THREE.Group();
    scene.add(pinGroup);

    // 1. Sculpted 3D teardrop shell slightly flattened front-to-back for classic pin silhouette
    const bodyGeo = trackGeo(new THREE.LatheGeometry(buildTeardropProfile(), 48));
    const bodyMesh = new THREE.Mesh(bodyGeo, pinBodyMat);
    bodyMesh.scale.set(1.0, 1.0, 0.56);
    pinGroup.add(bodyMesh);

    // 2. Twin front & back champagne-gold aperture bezel rings
    const bezelGeo = trackGeo(new THREE.TorusGeometry(0.32, 0.048, 14, 36));
    const discGeo = trackGeo(new THREE.CylinderGeometry(0.29, 0.29, 0.04, 32));
    const orbGeo = trackGeo(new THREE.SphereGeometry(0.13, 18, 18));

    [1, -1].forEach((side) => {
      const zFace = side * 0.39;

      const bezel = new THREE.Mesh(bezelGeo, goldRingMat);
      bezel.position.set(0, 1.52, zFace);
      pinGroup.add(bezel);

      const disc = new THREE.Mesh(discGeo, navyCoreMat);
      disc.rotation.x = Math.PI / 2;
      disc.position.set(0, 1.52, zFace - side * 0.015);
      pinGroup.add(disc);

      const jewel = new THREE.Mesh(orbGeo, centerGlowMat);
      jewel.scale.set(1, 1, 0.55);
      jewel.position.set(0, 1.52, zFace + side * 0.015);
      pinGroup.add(jewel);
    });

    // 3. Soft additive halo glow behind the pin head
    const auraMat = trackMat(
      new THREE.SpriteMaterial({
        map: glowTex,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        opacity: 0.62,
      })
    );
    const auraSprite = new THREE.Sprite(auraMat);
    auraSprite.scale.set(2.35, 2.35, 1);
    auraSprite.position.set(0, 1.48, -0.35);
    scene.add(auraSprite);

    let frameId = 0;
    let disposed = false;
    const startTime = performance.now();

    function renderFrame(now: number) {
      if (disposed) return;
      const t = (now - startTime) * 0.001;
      if (!prefersReducedMotion) {
        // Gentle vertical hover bob without rotation
        const bob = Math.sin(t * 2.8) * 0.065;
        pinGroup.position.y = 0.09 + bob;
        pinGroup.rotation.y = 0;

        const pulse = 0.5 + 0.5 * Math.sin(t * 2.8);
        pinBodyMat.emissiveIntensity = 0.36 + pulse * 0.28;
        centerGlowMat.emissiveIntensity = 1.55 + pulse * 0.9;
        tipBaseMat.emissiveIntensity = 1.25 + pulse * 0.9;
        baseRing.scale.setScalar(0.92 + pulse * 0.16);
        auraMat.opacity = 0.46 + pulse * 0.22;
      } else {
        pinGroup.position.y = 0.06;
        pinGroup.rotation.y = 0.22;
      }
      renderer.render(scene, camera);
    }

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync?.(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      if (!sync) {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      gl.flush();
      const poll = () => {
        if (disposed) {
          gl.deleteSync(sync);
          return;
        }
        const state = gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function tick(now: number) {
      renderFrame(now);
      if (prefersReducedMotion || disposed) return;
      if (isSoftwareGl) {
        afterDraw(() => tick(performance.now()));
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    if (prefersReducedMotion) {
      renderFrame(startTime);
    } else {
      tick(startTime);
    }

    return () => {
      disposed = true;
      window.clearTimeout(frameId);
      cancelAnimationFrame(frameId);
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      glowTex.dispose();
      envTarget.texture.dispose();
      envTarget.dispose();
      renderer.dispose();
      if (renderer.domElement.parentElement === host) {
        host.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (fallback) {
    return (
      <div
        className={`w-7 h-9 rounded-full bg-gradient-to-b from-red-500 to-red-700 border-2 border-[#e6be72] shadow-[0_0_16px_rgba(239,68,68,0.75)] ${className}`}
        aria-hidden="true"
      />
    );
  }

  return (
    <div
      ref={hostRef}
      className={`w-[62px] h-[62px] flex items-center justify-center pointer-events-none select-none drop-shadow-[0_6px_12px_rgba(0,0,0,0.5)] ${className}`}
      aria-hidden="true"
    />
  );
};
