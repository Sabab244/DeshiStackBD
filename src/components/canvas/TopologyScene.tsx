import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';

export interface GlobeState {
  colorHex: string;
  speed: number;
  intensity: number;
}

interface TopologySceneProps {
  activeState: GlobeState;
  onBadgeFrame?: (elapsed: number) => void;
}

export function TopologyScene({ activeState, onBadgeFrame }: TopologySceneProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const glowRef = useRef<HTMLDivElement | null>(null);
  const badgeFrameRef = useRef(onBadgeFrame);

  const liveStateRef = useRef({
    color: new THREE.Color(activeState.colorHex),
    speed: activeState.speed,
    intensity: activeState.intensity,
  });

  useEffect(() => {
    badgeFrameRef.current = onBadgeFrame;
  }, [onBadgeFrame]);

  useEffect(() => {
    const targetColor = new THREE.Color(activeState.colorHex);
    gsap.to(liveStateRef.current.color, {
      r: targetColor.r,
      g: targetColor.g,
      b: targetColor.b,
      duration: 0.75,
      ease: 'power2.out',
    });
    gsap.to(liveStateRef.current, {
      speed: activeState.speed,
      intensity: activeState.intensity,
      duration: 0.75,
      ease: 'power2.out',
    });

    if (glowRef.current) {
      glowRef.current.style.backgroundColor = activeState.colorHex;
      glowRef.current.style.opacity = String(Math.min(0.24, 0.12 + activeState.intensity * 0.08));
    }
  }, [activeState.colorHex, activeState.speed, activeState.intensity]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0x0b0f19, 420, 1080);

    const camera = new THREE.PerspectiveCamera(52, 1, 1, 2000);
    camera.position.z = 680;

    const group = new THREE.Group();
    scene.add(group);

    // Fibonacci sphere node distribution
    const numNodes = 128;
    const nodePositions: THREE.Vector3[] = [];
    const nodeMeta: { baseSize: number; pulseSpeed: number; pulseOffset: number }[] = [];

    for (let i = 0; i < numNodes; i++) {
      const phi = Math.acos(-1 + (2 * i) / numNodes);
      const theta = Math.sqrt(numNodes * Math.PI) * phi;
      nodePositions.push(
        new THREE.Vector3(
          Math.cos(theta) * Math.sin(phi),
          Math.sin(theta) * Math.sin(phi),
          Math.cos(phi)
        )
      );
      nodeMeta.push({
        baseSize: 1.5 + Math.random() * 1.4,
        pulseSpeed: 1.2 + Math.random() * 1.4,
        pulseOffset: Math.random() * Math.PI * 2,
      });
    }

    // Single InstancedMesh draw call instead of 128 separate Mesh/Material objects
    const nodeGeo = new THREE.SphereGeometry(1, 12, 12);
    const nodeMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.92,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const instancedNodes = new THREE.InstancedMesh(nodeGeo, nodeMat, numNodes);
    group.add(instancedNodes);

    // Proximity-connected edges
    const linePositions: number[] = [];
    const lineAlphas: number[] = [];
    const threshold = 0.44;

    for (let i = 0; i < numNodes; i++) {
      for (let j = i + 1; j < numNodes; j++) {
        const dist = nodePositions[i].distanceTo(nodePositions[j]);
        if (dist < threshold) {
          linePositions.push(
            nodePositions[i].x, nodePositions[i].y, nodePositions[i].z,
            nodePositions[j].x, nodePositions[j].y, nodePositions[j].z
          );
          const alpha = (1 - dist / threshold) * 0.85;
          lineAlphas.push(alpha, alpha);
        }
      }
    }

    const lineColors = new Float32Array(lineAlphas.length * 3);
    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3));
    const colorAttr = new THREE.BufferAttribute(lineColors, 3);
    lineGeo.setAttribute('color', colorAttr);

    const lineMat = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.62,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const lines = new THREE.LineSegments(lineGeo, lineMat);
    group.add(lines);

    // Inner obsidian core so back-side lines stay clean & crisp
    const coreGeo = new THREE.SphereGeometry(0.96, 36, 36);
    const coreMat = new THREE.MeshBasicMaterial({
      color: 0x060a14,
      transparent: true,
      opacity: 0.52,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    group.add(coreMesh);

    const dummy = new THREE.Object3D();
    const tempColor = new THREE.Color();
    let currentRadius = 260;

    const handleResize = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      renderer.setSize(width, height, false);
      camera.aspect = width / Math.max(height, 1);
      camera.updateProjectionMatrix();

      // Exact perspective world-unit sizing (fixes pixel vs world-unit mismatch)
      const vFovRad = THREE.MathUtils.degToRad(camera.fov);
      const visibleHeight = 2 * Math.tan(vFovRad / 2) * camera.position.z;
      const visibleWidth = visibleHeight * camera.aspect;
      const isDesktop = width >= 768;

      currentRadius = isDesktop ? visibleHeight * 0.44 : visibleHeight * 0.28;
      group.scale.setScalar(currentRadius);

      const offsetX = isDesktop ? visibleWidth * 0.2 : 0;
      const offsetY = isDesktop ? visibleHeight * 0.04 : visibleHeight * 0.08;
      group.position.set(offsetX, offsetY, 0);

      // Project exact 3D center back to screen pixels for the radial glow
      if (glowRef.current) {
        const projected = group.position.clone().project(camera);
        const gx = (projected.x * 0.5 + 0.5) * width;
        const gy = (-projected.y * 0.5 + 0.5) * height;
        const gSize = ((currentRadius * 2) / visibleHeight) * height * 1.4;
        glowRef.current.style.left = `${gx}px`;
        glowRef.current.style.top = `${gy}px`;
        glowRef.current.style.width = `${gSize}px`;
        glowRef.current.style.height = `${gSize}px`;
      }
    };

    window.addEventListener('resize', handleResize);
    handleResize();

    const clock = new THREE.Clock();
    let angleY = 0;
    let angleZ = 0;
    let rafId = 0;
    let lastColorHex = '';

    const updateLineColors = (c: THREE.Color, intensity: number) => {
      const mul = Math.min(1.2, 0.55 + intensity * 0.55);
      for (let i = 0; i < lineAlphas.length; i++) {
        const a = lineAlphas[i] * mul;
        lineColors[i * 3] = c.r * a;
        lineColors[i * 3 + 1] = c.g * a;
        lineColors[i * 3 + 2] = c.b * a;
      }
      colorAttr.needsUpdate = true;
    };

    const renderFrame = () => {
      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();
      const state = liveStateRef.current;

      // Frame-rate independent rotation (identical speed on 60Hz, 120Hz, 144Hz)
      if (!prefersReducedMotion) {
        angleY += delta * state.speed;
        angleZ += delta * state.speed * 0.25;
      }

      group.rotation.x = 0.22;
      group.rotation.y = angleY;
      group.rotation.z = angleZ;

      const colorSig = `${state.color.r.toFixed(3)}_${state.color.g.toFixed(3)}_${state.color.b.toFixed(3)}_${state.intensity.toFixed(2)}`;
      if (colorSig !== lastColorHex) {
        updateLineColors(state.color, state.intensity);
        lastColorHex = colorSig;
      }

      lineMat.opacity = Math.min(0.85, 0.35 + state.intensity * 0.42);

      for (let i = 0; i < numNodes; i++) {
        const meta = nodeMeta[i];
        const pulse = prefersReducedMotion
          ? 0.5
          : (Math.sin(elapsed * meta.pulseSpeed + meta.pulseOffset) + 1) * 0.5;

        const targetPixelRadius = (meta.baseSize + pulse * 1.9 * state.intensity);
        const localScale = targetPixelRadius / Math.max(currentRadius, 1);

        dummy.position.copy(nodePositions[i]);
        dummy.scale.setScalar(localScale);
        dummy.updateMatrix();
        instancedNodes.setMatrixAt(i, dummy.matrix);

        const brightness = (0.45 + pulse * 0.75) * state.intensity;
        tempColor.copy(state.color).multiplyScalar(brightness);
        instancedNodes.setColorAt(i, tempColor);
      }

      instancedNodes.instanceMatrix.needsUpdate = true;
      if (instancedNodes.instanceColor) {
        instancedNodes.instanceColor.needsUpdate = true;
      }

      if (!prefersReducedMotion) {
        badgeFrameRef.current?.(elapsed);
      }

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(renderFrame);
    };

    rafId = requestAnimationFrame(renderFrame);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      gsap.killTweensOf(liveStateRef.current.color);
      gsap.killTweensOf(liveStateRef.current);
      nodeGeo.dispose();
      nodeMat.dispose();
      lineGeo.dispose();
      lineMat.dispose();
      coreGeo.dispose();
      coreMat.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <>
      <div
        ref={glowRef}
        aria-hidden="true"
        className="fixed rounded-full pointer-events-none blur-[120px] transition-[background-color,opacity] duration-700 z-0"
        style={{
          backgroundColor: activeState.colorHex,
          opacity: 0.18,
          transform: 'translate(-50%, -50%)',
        }}
      />
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="fixed inset-0 h-full w-full pointer-events-none z-0"
      />
    </>
  );
}
