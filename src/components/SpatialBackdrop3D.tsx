import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

interface SpatialBackdrop3DProps {
  /** Normalized scroll progress [0..1] driving smooth camera travel along the 3D scene */
  scrollProgress: number;
}

/** Deterministic pseudo-noise helper for smooth Himalayan ridge heightfields */
function ridgeHeightAt(x: number, z: number): number {
  const w1 = Math.sin(x * 0.14 + z * 0.08) * 1.45;
  const w2 = Math.cos(x * 0.27 - z * 0.19) * 0.95;
  const w3 = Math.sin((x + z) * 0.36) * 0.42;
  const ridge = Math.abs(Math.sin(x * 0.095 - z * 0.12)) * 2.1;
  // Slightly carve a calm central valley so foreground content reads effortlessly
  const valleyFactor = Math.min(1, Math.pow(Math.abs(x) / 14, 1.45));
  return (w1 + w2 + w3 + ridge) * (0.42 + 0.78 * valleyFactor) - 2.4;
}

function createSoftParticleTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const grad = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
    grad.addColorStop(0, "rgba(37, 99, 235, 0.72)");
    grad.addColorStop(0.45, "rgba(59, 130, 246, 0.28)");
    grad.addColorStop(1, "rgba(255, 255, 255, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 64, 64);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export const SpatialBackdrop3D: React.FC<SpatialBackdrop3DProps> = ({
  scrollProgress,
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const scrollTargetRef = useRef(scrollProgress);

  useEffect(() => {
    scrollTargetRef.current = scrollProgress;
  }, [scrollProgress]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    // Detect software WebGL (SwiftShader/llvmpipe) to pace rendering cost safely
    const isSoftwareGl = (() => {
      try {
        const probe = document.createElement("canvas").getContext("webgl2");
        if (!probe) return true;
        const ext = probe.getExtension("WEBGL_debug_renderer_info");
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : probe.RENDERER;
        const gpu = String(probe.getParameter(param));
        probe.getExtension("WEBGL_lose_context")?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0xf4f7fc, 1);

    const canvas = renderer.domElement;
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    canvas.style.display = "block";
    container.appendChild(canvas);

    // Scene & calm atmospheric horizon fog
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xf4f7fc);
    scene.fog = new THREE.FogExp2(0xf4f7fc, 0.022);

    // Studio environment map for crisp subtle metallic highlights
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    // Camera
    const camera = new THREE.PerspectiveCamera(46, width / height, 0.1, 140);
    camera.position.set(0, 6.2, 22);
    camera.lookAt(0, 0.2, -12);

    // Soft daylight executive lighting rig
    const hemiLight = new THREE.HemisphereLight(0xffffff, 0xcbd5e1, 1.35);
    hemiLight.position.set(0, 30, 0);
    scene.add(hemiLight);

    const sunLight = new THREE.DirectionalLight(0xf8fbff, 1.4);
    sunLight.position.set(16, 24, 14);
    scene.add(sunLight);

    const rimLight = new THREE.DirectionalLight(0x93c5fd, 0.65);
    rimLight.position.set(-18, 10, -16);
    scene.add(rimLight);

    // Resources tracked for complete cleanup
    const disposableGeometries: THREE.BufferGeometry[] = [];
    const disposableMaterials: THREE.Material[] = [];
    const disposableTextures: THREE.Texture[] = [];

    // 1. Procedural Himalayan Topographic Relief Terrain (solid shaded + crisp contour wireframe)
    const terrainGeo = new THREE.PlaneGeometry(78, 96, 84, 92);
    terrainGeo.rotateX(-Math.PI / 2);

    const posAttr = terrainGeo.attributes.position as THREE.BufferAttribute;
    const colors = new Float32Array(posAttr.count * 3);
    const cLow = new THREE.Color(0xdce6f5);   // soft glacial valley blue-slate
    const cMid = new THREE.Color(0xe6edf7);   // cool mist stone
    const cHigh = new THREE.Color(0xffffff);  // crisp snow ridge crest
    const tmpColor = new THREE.Color();

    let minY = Infinity;
    let maxY = -Infinity;
    for (let i = 0; i < posAttr.count; i++) {
      const x = posAttr.getX(i);
      const z = posAttr.getZ(i);
      const y = ridgeHeightAt(x, z);
      posAttr.setY(i, y);
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
    }
    const yRange = Math.max(0.001, maxY - minY);
    for (let i = 0; i < posAttr.count; i++) {
      const t = (posAttr.getY(i) - minY) / yRange;
      if (t < 0.55) {
        tmpColor.copy(cLow).lerp(cMid, t / 0.55);
      } else {
        tmpColor.copy(cMid).lerp(cHigh, (t - 0.55) / 0.45);
      }
      colors[i * 3] = tmpColor.r;
      colors[i * 3 + 1] = tmpColor.g;
      colors[i * 3 + 2] = tmpColor.b;
    }
    terrainGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    terrainGeo.computeVertexNormals();

    const terrainMat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.9,
      metalness: 0.04,
      flatShading: true,
    });
    const terrainMesh = new THREE.Mesh(terrainGeo, terrainMat);
    terrainMesh.position.set(0, -5.8, -14);
    scene.add(terrainMesh);
    disposableGeometries.push(terrainGeo);
    disposableMaterials.push(terrainMat);

    // Subtle crisp GIS topographic wireframe hovering barely above terrain
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x3b82f6,
      wireframe: true,
      transparent: true,
      opacity: 0.13,
      depthWrite: false,
    });
    const wireMesh = new THREE.Mesh(terrainGeo, wireMat);
    wireMesh.position.set(0, -5.74, -14);
    scene.add(wireMesh);
    disposableMaterials.push(wireMat);

    // 2. Graceful Floating Orbital Coordinate Rings (metallic blue/bronze/slate accent depth)
    const orbitalGroup = new THREE.Group();
    scene.add(orbitalGroup);

    const ringSpecs = [
      { radius: 9.5, tube: 0.032, color: 0x2563eb, metal: 0.65, rough: 0.35, pos: [-9.5, 4.5, -16], rot: [0.85, 0.35, 0.2] },
      { radius: 6.2, tube: 0.028, color: 0xb3864b, metal: 0.85, rough: 0.28, pos: [11.5, 2.2, -26], rot: [1.15, -0.45, 0.1] },
      { radius: 11.2, tube: 0.026, color: 0x64748b, metal: 0.55, rough: 0.42, pos: [-11, -0.5, -36], rot: [0.95, 0.2, -0.35] },
      { radius: 7.5, tube: 0.03, color: 0x1d4ed8, metal: 0.72, rough: 0.32, pos: [9.5, 4.8, -46], rot: [1.05, 0.5, 0.15] },
    ] as const;

    const ringMeshes: THREE.Mesh[] = [];
    ringSpecs.forEach((spec) => {
      const geo = new THREE.TorusGeometry(spec.radius, spec.tube, 12, 96);
      const mat = new THREE.MeshStandardMaterial({
        color: spec.color,
        metalness: spec.metal,
        roughness: spec.rough,
        transparent: true,
        opacity: 0.42,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(spec.pos[0], spec.pos[1], spec.pos[2]);
      mesh.rotation.set(spec.rot[0], spec.rot[1], spec.rot[2]);
      orbitalGroup.add(mesh);
      ringMeshes.push(mesh);
      disposableGeometries.push(geo);
      disposableMaterials.push(mat);
    });

    // 3. Instanced Floating Geospatial Survey Beacons (clean faceted octahedra)
    const beaconCount = 46;
    const beaconGeo = new THREE.OctahedronGeometry(0.28, 0);
    const beaconMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.28,
      metalness: 0.72,
      transparent: true,
      opacity: 0.85,
    });
    const beaconMesh = new THREE.InstancedMesh(beaconGeo, beaconMat, beaconCount);
    const beaconData: {
      x: number;
      baseY: number;
      z: number;
      scale: number;
      speed: number;
      phase: number;
    }[] = [];

    const palette = [
      new THREE.Color(0x2563eb),
      new THREE.Color(0x60a5fa),
      new THREE.Color(0xb3864b),
      new THREE.Color(0x475569),
    ];

    const dummy = new THREE.Object3D();
    for (let i = 0; i < beaconCount; i++) {
      // Deterministic golden-ratio scatter keeping the central reading lane calm
      const angle = i * 2.3999632;
      const side = i % 2 === 0 ? 1 : -1;
      const x = side * (6.5 + ((i * 7.3) % 16));
      const z = 8 - i * 1.15;
      const groundY = ridgeHeightAt(x, z + 14) - 5.8;
      const baseY = Math.max(groundY + 1.8, -1.5 + Math.sin(angle * 1.7) * 4.8);
      const scale = 0.6 + ((i * 0.37) % 1.05);
      const speed = 0.35 + ((i * 0.13) % 0.55);
      const phase = angle;

      beaconData.push({ x, baseY, z, scale, speed, phase });
      dummy.position.set(x, baseY, z);
      dummy.scale.setScalar(scale);
      dummy.rotation.set(angle, angle * 0.7, 0);
      dummy.updateMatrix();
      beaconMesh.setMatrixAt(i, dummy.matrix);
      beaconMesh.setColorAt(i, palette[i % palette.length]);
    }
    beaconMesh.instanceMatrix.needsUpdate = true;
    if (beaconMesh.instanceColor) beaconMesh.instanceColor.needsUpdate = true;
    scene.add(beaconMesh);
    disposableGeometries.push(beaconGeo);
    disposableMaterials.push(beaconMat);

    // 4. Calm Ambient Spatial Data Dust
    const particleCount = 150;
    const particlePositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const t = i * 1.6180339;
      particlePositions[i * 3] = Math.sin(t * 7.1) * 28;
      particlePositions[i * 3 + 1] = -2 + ((i * 0.83) % 16);
      particlePositions[i * 3 + 2] = 16 - ((i * 1.12) % 72);
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute("position", new THREE.BufferAttribute(particlePositions, 3));
    const particleTex = createSoftParticleTexture();
    const particleMat = new THREE.PointsMaterial({
      map: particleTex,
      size: 0.42,
      transparent: true,
      opacity: 0.5,
      depthWrite: false,
      blending: THREE.NormalBlending,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);
    disposableGeometries.push(particleGeo);
    disposableMaterials.push(particleMat);
    disposableTextures.push(particleTex);

    // Pointer parallax targets (smooth damped, desktop only)
    let pointerX = 0;
    let pointerY = 0;
    let smoothPointerX = 0;
    let smoothPointerY = 0;
    let smoothScroll = scrollTargetRef.current;

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      pointerX = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
      pointerY = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const onResize = () => {
      const nextW = container.clientWidth || window.innerWidth;
      const nextH = container.clientHeight || window.innerHeight;
      camera.aspect = nextW / Math.max(1, nextH);
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(nextW, nextH);
      if (prefersReducedMotion) {
        renderer.render(scene, camera);
      }
    };
    window.addEventListener("resize", onResize);

    // Animation loop with software-WebGL frame pacing
    let frameId = 0;
    let isDisposed = false;
    const startTime = performance.now();

    const updateScene = (elapsedSec: number) => {
      // Exponentially damped scroll & pointer parallax
      const lerpAmt = prefersReducedMotion ? 1 : 0.06;
      smoothScroll += (scrollTargetRef.current - smoothScroll) * lerpAmt;
      smoothPointerX += (pointerX - smoothPointerX) * lerpAmt;
      smoothPointerY += (pointerY - smoothPointerY) * lerpAmt;

      // Glide gracefully forward along the Himalayan terrain corridor
      const camZ = 22 - smoothScroll * 26;
      const camX = smoothPointerX * 2.2 + Math.sin(smoothScroll * Math.PI * 2) * 1.4;
      const camY = 6.2 - smoothPointerY * 1.15 - smoothScroll * 0.9;
      camera.position.set(camX, camY, camZ);
      camera.lookAt(
        smoothPointerX * 0.85,
        0.1 - smoothPointerY * 0.45 - smoothScroll * 0.7,
        camZ - 26
      );

      // Rotate orbital rings slowly and decently
      ringMeshes.forEach((mesh, idx) => {
        const dir = idx % 2 === 0 ? 1 : -1;
        mesh.rotation.z += 0.00055 * dir * (prefersReducedMotion ? 0 : 1);
        mesh.rotation.y = ringSpecs[idx].rot[1] + Math.sin(elapsedSec * 0.16 + idx) * 0.08;
      });

      // Gently float & turn instanced survey beacons
      for (let i = 0; i < beaconCount; i++) {
        const d = beaconData[i];
        dummy.position.set(
          d.x,
          d.baseY + Math.sin(elapsedSec * d.speed + d.phase) * 0.45,
          d.z
        );
        dummy.scale.setScalar(d.scale);
        dummy.rotation.set(
          d.phase + elapsedSec * 0.22 * d.speed,
          d.phase * 0.7 + elapsedSec * 0.35 * d.speed,
          0
        );
        dummy.updateMatrix();
        beaconMesh.setMatrixAt(i, dummy.matrix);
      }
      beaconMesh.instanceMatrix.needsUpdate = true;

      // Gentle ambient particle drift
      particles.rotation.y = elapsedSec * 0.015;
    };

    const afterDraw = (cb: () => void) => {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync?.(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (isDisposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync ? gl.getSyncParameter(sync, gl.SYNC_STATUS) : gl.SIGNALED;
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    };

    const tick = () => {
      if (isDisposed) return;
      const elapsedSec = (performance.now() - startTime) * 0.001;
      updateScene(elapsedSec);
      renderer.render(scene, camera);

      if (prefersReducedMotion) return;
      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    // Always render initial frame cleanly
    updateScene(0);
    renderer.render(scene, camera);
    if (!prefersReducedMotion) {
      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    return () => {
      isDisposed = true;
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);
      if (isSoftwareGl) {
        window.clearTimeout(frameId);
      } else {
        cancelAnimationFrame(frameId);
      }

      disposableGeometries.forEach((g) => g.dispose());
      disposableMaterials.forEach((m) => m.dispose());
      disposableTextures.forEach((t) => t.dispose());
      envTarget.dispose();
      renderer.dispose();
      if (canvas.parentNode === container) {
        container.removeChild(canvas);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
    />
  );
};
