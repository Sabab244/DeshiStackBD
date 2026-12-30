import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';

export type HeroPalette = 'neon' | 'frost';

interface HeroSceneProps {
  palette: HeroPalette;
  onPointerMove?: (nx: string, ny: string) => void;
}

const SIMPLEX_NOISE_GLSL = /* glsl */ `
  vec3 permute(vec3 x) { return mod(((x * 34.0) + 1.0) * x, 289.0); }
  float snoise(vec2 v) {
    const vec4 C = vec4(
      0.211324865405187,
      0.366025403784439,
      -0.577350269189626,
      0.024390243902439
    );
    vec2 i = floor(v + dot(v, C.yy));
    vec2 x0 = v - i + dot(i, C.xx);
    vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
    vec4 x12 = x0.xyxy + C.xxzz;
    x12.xy -= i1;
    i = mod(i, 289.0);
    vec3 p = permute(
      permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0)
    );
    vec3 m = max(
      0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)),
      0.0
    );
    m = m * m;
    m = m * m;
    vec3 x = 2.0 * fract(p * C.www) - 1.0;
    vec3 h = abs(x) - 0.5;
    vec3 ox = floor(x + 0.5);
    vec3 a0 = x - ox;
    m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
    vec3 g;
    g.x = a0.x * x0.x + h.x * x0.y;
    g.yz = a0.yz * x12.xz + h.yz * x12.yw;
    return 130.0 * dot(m, g);
  }
`;

export function HeroScene({ palette, onPointerMove }: HeroSceneProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerCallbackRef = useRef(onPointerMove);
  const colorRefs = useRef<{
    c1: THREE.Color;
    c2: THREE.Color;
  } | null>(null);

  useEffect(() => {
    pointerCallbackRef.current = onPointerMove;
  }, [onPointerMove]);

  useEffect(() => {
    if (!colorRefs.current) return;
    if (palette === 'neon') {
      gsap.to(colorRefs.current.c1, { r: 0.133, g: 0.827, b: 0.933, duration: 1.2, ease: 'power2.out' }); // #22d3ee
      gsap.to(colorRefs.current.c2, { r: 0.0, g: 0.4, b: 1.0, duration: 1.2, ease: 'power2.out' });      // #0066ff
    } else {
      gsap.to(colorRefs.current.c1, { r: 0.22, g: 0.74, b: 0.97, duration: 1.2, ease: 'power2.out' });  // #38bdf8
      gsap.to(colorRefs.current.c2, { r: 0.31, g: 0.27, b: 0.9, duration: 1.2, ease: 'power2.out' });   // #4f46e5
    }
  }, [palette]);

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
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.z = 12;

    const c1 = new THREE.Color('#22d3ee');
    const c2 = new THREE.Color('#0066ff');
    colorRefs.current = { c1, c2 };

    const uniforms = {
      u_time: { value: 0 },
      u_resolution: { value: new THREE.Vector2(1, 1) },
      u_color1: { value: c1 },
      u_color2: { value: c2 },
    };

    // Full-screen clip-space background aurora shader (#0b0f19 obsidian base)
    const bgGeo = new THREE.PlaneGeometry(2, 2);
    const bgMaterial = new THREE.ShaderMaterial({
      uniforms,
      depthWrite: false,
      depthTest: false,
      vertexShader: /* glsl */ `
        void main() {
          gl_Position = vec4(position.xy, 0.0, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform float u_time;
        uniform vec2 u_resolution;
        uniform vec3 u_color1;
        uniform vec3 u_color2;
        ${SIMPLEX_NOISE_GLSL}

        void main() {
          vec2 screenUv = gl_FragCoord.xy / max(u_resolution.xy, vec2(1.0));
          vec2 uv = screenUv;
          uv.x *= u_resolution.x / max(u_resolution.y, 1.0);

          vec3 baseColor = vec3(0.043, 0.059, 0.098); // #0b0f19 obsidian
          vec2 st = uv * 0.52;
          st += vec2(
            snoise(st + u_time * 0.045),
            snoise(st - u_time * 0.045)
          ) * 0.42;

          float beam = smoothstep(
            0.18,
            0.92,
            snoise(vec2(st.x + st.y * 1.9 - u_time * 0.11, u_time * 0.03))
          );

          float blend = snoise(uv * 1.85 + u_time * 0.14) * 0.5 + 0.5;
          vec3 glow = mix(u_color1, u_color2, blend);

          float dist = distance(screenUv, vec2(0.56, 0.5));
          float vignette = smoothstep(1.25, 0.12, dist);

          vec3 edgeColor = vec3(0.02, 0.031, 0.058); // deeper navy-black edge
          vec3 colorGlow = mix(baseColor, glow, beam * 0.34);

          gl_FragColor = vec4(mix(edgeColor, colorGlow, vignette), 1.0);
        }
      `,
    });

    const bgMesh = new THREE.Mesh(bgGeo, bgMaterial);
    bgMesh.frustumCulled = false;
    bgMesh.renderOrder = -1;
    scene.add(bgMesh);

    // Obsidian Fresnel glass spheres with object-space noise so rotation is truly visible
    const glassMaterial = new THREE.ShaderMaterial({
      uniforms,
      transparent: true,
      vertexShader: /* glsl */ `
        varying vec3 vNormal;
        varying vec3 vObjPos;
        void main() {
          vObjPos = position;
          vNormal = normalize(normalMatrix * normal);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform float u_time;
        uniform vec3 u_color1;
        uniform vec3 u_color2;
        varying vec3 vNormal;
        varying vec3 vObjPos;
        ${SIMPLEX_NOISE_GLSL}

        void main() {
          // Object-space coordinates make the sphere's 3D rotation visibly swirl the neon veins
          vec2 st = vObjPos.xy * 1.25 + vObjPos.z * 0.55;
          vec2 warp = vec2(
            snoise(st + u_time * 0.09),
            snoise(st.yx - u_time * 0.07)
          ) * 0.4;

          float band = smoothstep(
            0.05,
            0.92,
            snoise((st + warp) * 1.35 - u_time * 0.12)
          );

          vec3 obsidian = vec3(0.043, 0.059, 0.098);
          float colorMix = snoise(vObjPos.yz * 1.4 + u_time * 0.1) * 0.5 + 0.5;
          vec3 glow = mix(u_color1, u_color2, colorMix);

          float ndotv = clamp(dot(vec3(0.0, 0.0, 1.0), normalize(vNormal)), 0.0, 1.0);
          float fresnel = pow(1.0 - ndotv, 2.35);

          // Subtle top-left specular glint
          float spec = pow(max(dot(normalize(vNormal), normalize(vec3(-0.45, 0.65, 0.6))), 0.0), 18.0);

          float intensity = clamp(band * 0.38 + fresnel * 0.85, 0.0, 1.0);
          vec3 finalColor = mix(obsidian, glow, intensity) + vec3(0.55, 0.92, 1.0) * spec * 0.28;

          gl_FragColor = vec4(finalColor, 0.94);
        }
      `,
    });

    const sphereGeo = new THREE.SphereGeometry(1, 64, 64);

    const sphereSpecs = [
      { scale: 3.9, x: 5.9, y: -0.9, z: -1.4, rotSpeed: 0.18, floatAmp: 0.35, floatFreq: 0.55 },
      { scale: 1.75, x: -5.6, y: -3.5, z: 2.1, rotSpeed: 0.26, floatAmp: 0.42, floatFreq: 0.72 },
      { scale: 1.05, x: -4.1, y: 3.7, z: -1.8, rotSpeed: 0.32, floatAmp: 0.3, floatFreq: 0.85 },
      { scale: 0.7, x: 2.6, y: 4.5, z: 3.2, rotSpeed: 0.42, floatAmp: 0.24, floatFreq: 1.05 },
    ];

    const spheres = sphereSpecs.map((spec, idx) => {
      const mesh = new THREE.Mesh(sphereGeo, glassMaterial);
      mesh.scale.setScalar(spec.scale);
      mesh.position.set(spec.x, spec.y, spec.z);
      scene.add(mesh);
      return {
        mesh,
        baseX: spec.x,
        baseY: spec.y,
        rotSpeed: spec.rotSpeed,
        floatAmp: spec.floatAmp,
        floatFreq: spec.floatFreq,
        offset: idx * 1.65,
      };
    });

    let targetX = 0;
    let targetY = 0;
    let viewWidth = window.innerWidth;

    const handleResize = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      viewWidth = width;
      renderer.setSize(width, height, false);
      camera.aspect = width / Math.max(height, 1);
      camera.updateProjectionMatrix();

      // Physical drawing buffer pixels so HiDPI/Retina vignettes stay centered
      renderer.getDrawingBufferSize(uniforms.u_resolution.value);

      // Keep hero sphere nicely framed on narrow mobile screens
      const mobileShift = width < 768 ? 0.58 : 1;
      spheres[0].mesh.position.x = spheres[0].baseX * mobileShift;
      spheres[0].mesh.scale.setScalar(width < 768 ? 2.6 : sphereSpecs[0].scale);
    };

    const handlePointerMove = (e: PointerEvent) => {
      const nx = e.clientX / Math.max(window.innerWidth, 1);
      const ny = e.clientY / Math.max(window.innerHeight, 1);
      targetX = (nx * 2 - 1) * (viewWidth < 768 ? 0.35 : 0.9);
      targetY = -(ny * 2 - 1) * 0.6;
      pointerCallbackRef.current?.(nx.toFixed(4), ny.toFixed(4));
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    handleResize();

    const clock = new THREE.Clock();
    let rafId = 0;

    const renderFrame = () => {
      const elapsed = clock.getElapsedTime();
      uniforms.u_time.value = prefersReducedMotion ? 0 : elapsed;

      camera.position.x += (targetX - camera.position.x) * 0.04;
      camera.position.y += (targetY - camera.position.y) * 0.04;
      camera.lookAt(0, 0, 0);

      if (!prefersReducedMotion) {
        for (const s of spheres) {
          s.mesh.position.y = s.baseY + Math.sin(elapsed * s.floatFreq + s.offset) * s.floatAmp;
          s.mesh.rotation.x = elapsed * s.rotSpeed * 0.7;
          s.mesh.rotation.y = elapsed * s.rotSpeed;
        }
      }

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(renderFrame);
    };

    rafId = requestAnimationFrame(renderFrame);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('pointermove', handlePointerMove);
      gsap.killTweensOf(c1);
      gsap.killTweensOf(c2);
      bgGeo.dispose();
      bgMaterial.dispose();
      sphereGeo.dispose();
      glassMaterial.dispose();
      renderer.dispose();
      colorRefs.current = null;
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 h-full w-full pointer-events-none z-0"
    />
  );
}
