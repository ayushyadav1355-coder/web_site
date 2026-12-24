import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { useStudio } from '../../context/StudioContext';
import { GRMark } from '../brand/GRMark';
import { DOT_CENTERS } from '../brand/grGeometry';

/**
 * Helper: convert SVG path points cleanly into Three.js 2D Shape (flipped Y so top-left maps cleanly).
 * We build the EXACT GR silhouettes directly as crisp rounded Three.js shapes so:
 *   1) The browser bar has 3 TRUE transparent punched-through dot holes (THREE.Path).
 *   2) The R forms the TRUE unfilled negative-space UP-LEFT cursor arrow.
 *   3) Soft bevels catch studio rim light in Olive / Butter / Terracotta.
 */
function buildGRShapes(): { gShape: THREE.Shape; rShape: THREE.Shape } {
  // Normalize 240x176 coordinates centered at (0,0), width ~4.2 units
  const scale = 0.0175;
  const tx = (x: number) => (x - 120) * scale;
  const ty = (y: number) => (88 - y) * scale;

  // --- Shape 1: Browser Top Bar + Hanging Stub + G body ---
  const g = new THREE.Shape();
  // Top bar starting top-left after radius
  g.moveTo(tx(18), ty(8));
  g.lineTo(tx(222), ty(8));
  g.quadraticCurveTo(tx(232), ty(8), tx(232), ty(18));
  g.lineTo(tx(232), ty(21));
  g.quadraticCurveTo(tx(232), ty(31), tx(222), ty(31));
  // Along underside of bar to hanging stub right wall
  g.lineTo(tx(100), ty(31));
  g.lineTo(tx(100), ty(49));
  g.quadraticCurveTo(tx(100), ty(57), tx(92), ty(57));
  g.lineTo(tx(85), ty(57));
  g.quadraticCurveTo(tx(77), ty(57), tx(77), ty(49));
  g.lineTo(tx(77), ty(31));
  // Inner top-left corner fillet into G vertical stem
  g.lineTo(tx(52), ty(31));
  g.absarc(tx(52), ty(52), 21 * scale, Math.PI / 2, Math.PI, false);
  // Down inner left wall of G
  g.lineTo(tx(31), ty(114));
  // Inner bottom-left curve of G
  g.absarc(tx(62), ty(114), 31 * scale, Math.PI, (3 * Math.PI) / 2, false);
  // Inner bottom flat to inner riser
  g.lineTo(tx(77), ty(145));
  g.lineTo(tx(77), ty(119));
  // Crossbar underside left
  g.lineTo(tx(53), ty(119));
  g.quadraticCurveTo(tx(46), ty(119), tx(46), ty(112));
  g.lineTo(tx(46), ty(103));
  g.quadraticCurveTo(tx(46), ty(96), tx(53), ty(96));
  // Crossbar top right corner
  g.lineTo(tx(93), ty(96));
  g.quadraticCurveTo(tx(100), ty(96), tx(100), ty(103));
  // Outer right riser down to bottom-right corner
  g.lineTo(tx(100), ty(161));
  g.quadraticCurveTo(tx(100), ty(168), tx(93), ty(168));
  g.lineTo(tx(62), ty(168));
  // Outer bottom-left curve of G (huge sweeping corner)
  g.absarc(tx(62), ty(114), 54 * scale, (3 * Math.PI) / 2, Math.PI, true);
  // Straight up outer left wall to top-left corner
  g.lineTo(tx(8), ty(18));
  g.quadraticCurveTo(tx(8), ty(8), tx(18), ty(8));

  // Punch 3 circular browser dot holes cleanly THROUGH the extruded 3D top bar!
  DOT_CENTERS.forEach((dot) => {
    const hole = new THREE.Path();
    hole.absellipse(tx(dot.x), ty(dot.y), dot.r * scale, dot.r * scale, 0, Math.PI * 2, true, 0);
    g.holes.push(hole);
  });

  // --- Shape 2: R body (surrounds true UNFILLED negative-space cursor arrow) ---
  const r = new THREE.Shape();
  r.moveTo(tx(123), ty(45));
  r.lineTo(tx(184), ty(45));
  r.absarc(tx(184), ty(74), 29 * scale, Math.PI / 2, -0.05, true);
  r.quadraticCurveTo(tx(212), ty(94), tx(196), ty(100));
  r.lineTo(tx(224), ty(126));
  r.quadraticCurveTo(tx(230), ty(134), tx(221), ty(142));
  r.quadraticCurveTo(tx(214), ty(146), tx(209), ty(142.5));
  r.lineTo(tx(176), ty(113));
  r.quadraticCurveTo(tx(168), ty(104), tx(174), ty(96));
  r.lineTo(tx(185), ty(85));
  r.quadraticCurveTo(tx(191), ty(77), tx(185), ty(68));
  r.lineTo(tx(139), ty(68));
  r.lineTo(tx(139), ty(131));
  r.lineTo(tx(157), ty(115.5));
  r.quadraticCurveTo(tx(167), ty(110), tx(173), ty(119));
  r.quadraticCurveTo(tx(177), ty(126), tx(171.2), ty(131.8));
  r.lineTo(tx(136), ty(162.5));
  r.quadraticCurveTo(tx(124), ty(169), tx(116), ty(153.5));
  r.lineTo(tx(116), ty(52));
  r.quadraticCurveTo(tx(116), ty(45), tx(123), ty(45));

  return { gShape: g, rShape: r };
}

const BACKDROP_VERT = `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const BACKDROP_FRAG = `
uniform float uTime;
uniform vec2 uPointer;
uniform vec3 uColorA;
uniform vec3 uColorB;
uniform vec3 uGlow;
varying vec2 vUv;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

void main() {
  vec2 uv = vUv;
  float dist = distance(uv, uPointer * 0.28 + vec2(0.62, 0.52));
  float wave = sin(uv.x * 3.8 + uTime * 0.22) * cos(uv.y * 3.2 - uTime * 0.16) * 0.5 + 0.5;
  vec3 col = mix(uColorA, uColorB, smoothstep(0.0, 1.15, dist * 1.1 + wave * 0.28));
  float glow = smoothstep(0.75, 0.0, dist) * 0.26;
  col = mix(col, uGlow, glow);
  // Subtle organic editorial grain baked straight into shader
  float grain = (hash(uv * 320.0 + fract(uTime * 0.35)) - 0.5) * 0.038;
  col += grain;
  gl_FragColor = vec4(col, 1.0);
}
`;

const THEME_PALETTES = {
  olive: {
    mark: 0xf8e9a6,
    side: 0xdfd08a,
    dot1: 0xe88350,
    dot2: 0xf6b95c,
    dot3: 0xbbcb7c,
    bgA: 0x4a5320,
    bgB: 0x2b3010,
    glow: 0xe88350,
    frameLine: 0xf8e9a6,
  },
  butter: {
    mark: 0x4a5320,
    side: 0x2b3010,
    dot1: 0xe88350,
    dot2: 0xf6b95c,
    dot3: 0xbbcb7c,
    bgA: 0xf8e9a6,
    bgB: 0xe7d68b,
    glow: 0xf6b95c,
    frameLine: 0x2b3010,
  },
  terracotta: {
    mark: 0x2b3010,
    side: 0x1d210a,
    dot1: 0xf8e9a6,
    dot2: 0xf6b95c,
    dot3: 0xbbcb7c,
    bgA: 0xe88350,
    bgB: 0xc96637,
    glow: 0xf6b95c,
    frameLine: 0x2b3010,
  },
} as const;

export function HeroScene3D() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { theme, motion, enable3D } = useStudio();
  const [webglError, setWebglError] = useState(false);

  const themeRef = useRef(theme);
  const motionRef = useRef(motion);
  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);
  useEffect(() => {
    motionRef.current = motion;
  }, [motion]);

  useEffect(() => {
    if (!enable3D || !containerRef.current) return;
    const container = containerRef.current;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglError(true);
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(container.clientWidth || 1, container.clientHeight || 1);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.06;
    container.appendChild(renderer.domElement);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setWebglError(true);
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost, false);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      36,
      (container.clientWidth || 1) / (container.clientHeight || 1),
      0.1,
      50
    );
    camera.position.set(0, 0.1, 8.2);

    // 1. Shader backdrop plane filling view
    const initPal = THEME_PALETTES[themeRef.current];
    const shaderUniforms = {
      uTime: { value: 0 },
      uPointer: { value: new THREE.Vector2(0, 0) },
      uColorA: { value: new THREE.Color(initPal.bgA) },
      uColorB: { value: new THREE.Color(initPal.bgB) },
      uGlow: { value: new THREE.Color(initPal.glow) },
    };
    const bgGeo = new THREE.PlaneGeometry(36, 22);
    const bgMat = new THREE.ShaderMaterial({
      uniforms: shaderUniforms,
      vertexShader: BACKDROP_VERT,
      fragmentShader: BACKDROP_FRAG,
      depthWrite: false,
    });
    const bgMesh = new THREE.Mesh(bgGeo, bgMat);
    bgMesh.position.z = -5;
    scene.add(bgMesh);

    // 2. Studio lighting rig
    const ambient = new THREE.AmbientLight(0xffffff, 0.9);
    const keyLight = new THREE.DirectionalLight(0xfff5d4, 1.55);
    keyLight.position.set(4.5, 5.5, 6);
    const rimLight = new THREE.DirectionalLight(0xe88350, 0.95);
    rimLight.position.set(-5, -2.5, 4);
    const backLight = new THREE.PointLight(0xbbcb7c, 0.65, 16);
    backLight.position.set(0.5, 3, -2);
    scene.add(ambient, keyLight, rimLight, backLight);

    // 3. Hero GR extruded mark group
    const markGroup = new THREE.Group();
    const { gShape, rShape } = buildGRShapes();

    const extrudeSettings: THREE.ExtrudeGeometryOptions = {
      depth: 0.38,
      bevelEnabled: true,
      bevelThickness: 0.055,
      bevelSize: 0.042,
      bevelSegments: 4,
      curveSegments: 24,
    };

    const gGeo = new THREE.ExtrudeGeometry(gShape, extrudeSettings);
    const rGeo = new THREE.ExtrudeGeometry(rShape, extrudeSettings);
    gGeo.translate(0, 0, -0.19);
    rGeo.translate(0, 0, -0.19);

    const faceMat = new THREE.MeshStandardMaterial({
      color: initPal.mark,
      roughness: 0.36,
      metalness: 0.08,
    });
    const sideMat = new THREE.MeshStandardMaterial({
      color: initPal.side,
      roughness: 0.55,
      metalness: 0.14,
    });

    const gMesh = new THREE.Mesh(gGeo, [faceMat, sideMat]);
    const rMesh = new THREE.Mesh(rGeo, [faceMat, sideMat]);
    markGroup.add(gMesh, rMesh);

    // 4. Three floating tactile accent dots echoing the browser chrome
    const dotGeo = new THREE.SphereGeometry(0.16, 24, 24);
    const dotMats = [
      new THREE.MeshStandardMaterial({ color: initPal.dot1, roughness: 0.3, metalness: 0.05 }),
      new THREE.MeshStandardMaterial({ color: initPal.dot2, roughness: 0.3, metalness: 0.05 }),
      new THREE.MeshStandardMaterial({ color: initPal.dot3, roughness: 0.3, metalness: 0.05 }),
    ];
    const dots = dotMats.map((m, i) => {
      const s = new THREE.Mesh(dotGeo, m);
      s.position.set(-1.7 + i * 0.48, 1.88, 0.55 + i * 0.1);
      return s;
    });
    markGroup.add(...dots);

    // 5. Minimal architectural hairline frame echoing video ref 00:00
    const frameGeo = new THREE.EdgesGeometry(new THREE.BoxGeometry(5.1, 3.8, 0.02));
    const frameMat = new THREE.LineBasicMaterial({
      color: initPal.frameLine,
      transparent: true,
      opacity: 0.16,
    });
    const frameWire = new THREE.LineSegments(frameGeo, frameMat);
    frameWire.position.set(0, 0, -0.75);
    markGroup.add(frameWire);

    // Subtle floating star particles for atmospheric depth (video ref 00:25)
    const pCount = 72;
    const pPos = new Float32Array(pCount * 3);
    for (let i = 0; i < pCount; i++) {
      pPos[i * 3] = (Math.random() - 0.5) * 14;
      pPos[i * 3 + 1] = (Math.random() - 0.5) * 9;
      pPos[i * 3 + 2] = -3.8 + Math.random() * 5.2;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
    const pMat = new THREE.PointsMaterial({
      color: initPal.mark,
      size: 0.055,
      transparent: true,
      opacity: 0.45,
    });
    const stars = new THREE.Points(pGeo, pMat);
    scene.add(stars);

    scene.add(markGroup);

    // Responsive positioning (shift 3D mark right on wide screens so headline reads crystal clear)
    const updateLayout = () => {
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      if (w >= 1024) {
        markGroup.position.set(2.15, 0.05, 0);
        markGroup.scale.setScalar(0.95);
      } else if (w >= 768) {
        markGroup.position.set(1.5, -0.35, -0.4);
        markGroup.scale.setScalar(0.76);
      } else {
        markGroup.position.set(0, 1.35, -1.2);
        markGroup.scale.setScalar(0.54);
      }
    };
    updateLayout();

    const ro = new ResizeObserver(updateLayout);
    ro.observe(container);

    // Pointer + Scroll refs (zero React re-renders!)
    const pointerTarget = { x: 0, y: 0 };
    const pointerCurrent = { x: 0, y: 0 };
    let scrollRatio = 0;

    const onPointer = (e: PointerEvent) => {
      pointerTarget.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerTarget.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    const onScroll = () => {
      scrollRatio = Math.min(1, Math.max(0, window.scrollY / Math.max(1, window.innerHeight)));
    };
    window.addEventListener('pointermove', onPointer, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });

    // Reusable target Color objects
    const targetMark = new THREE.Color();
    const targetSide = new THREE.Color();
    const targetBgA = new THREE.Color();
    const targetBgB = new THREE.Color();
    const targetGlow = new THREE.Color();
    const targetFrame = new THREE.Color();
    const targetDotColors = [new THREE.Color(), new THREE.Color(), new THREE.Color()];

    const clock = new THREE.Clock();
    let rafId = 0;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();
      const motionMode = motionRef.current;
      const mult = motionMode === 'reduced' ? 0 : motionMode === 'subtle' ? 0.45 : 1;

      // Smooth pointer tracking
      pointerCurrent.x += (pointerTarget.x - pointerCurrent.x) * 0.065;
      pointerCurrent.y += (pointerTarget.y - pointerCurrent.y) * 0.065;

      // Smoothly crossfade palette colors inside GPU loop
      const pal = THEME_PALETTES[themeRef.current];
      targetMark.setHex(pal.mark);
      targetSide.setHex(pal.side);
      targetBgA.setHex(pal.bgA);
      targetBgB.setHex(pal.bgB);
      targetGlow.setHex(pal.glow);
      targetFrame.setHex(pal.frameLine);
      targetDotColors[0].setHex(pal.dot1);
      targetDotColors[1].setHex(pal.dot2);
      targetDotColors[2].setHex(pal.dot3);

      faceMat.color.lerp(targetMark, 0.08);
      sideMat.color.lerp(targetSide, 0.08);
      pMat.color.lerp(targetMark, 0.08);
      frameMat.color.lerp(targetFrame, 0.08);
      shaderUniforms.uColorA.value.lerp(targetBgA, 0.08);
      shaderUniforms.uColorB.value.lerp(targetBgB, 0.08);
      shaderUniforms.uGlow.value.lerp(targetGlow, 0.08);
      dotMats.forEach((m, i) => m.color.lerp(targetDotColors[i], 0.08));

      shaderUniforms.uTime.value = elapsed * mult;
      shaderUniforms.uPointer.value.set(pointerCurrent.x, pointerCurrent.y);

      // Tactile 3D tilt & gentle float reacting to cursor and hero scroll
      markGroup.rotation.y = pointerCurrent.x * 0.28 * mult + Math.sin(elapsed * 0.45) * 0.09 * mult - scrollRatio * 0.45 * mult;
      markGroup.rotation.x = -pointerCurrent.y * 0.2 * mult + Math.cos(elapsed * 0.38) * 0.05 * mult + scrollRatio * 0.28 * mult;
      markGroup.rotation.z = Math.sin(elapsed * 0.28) * 0.015 * mult;

      // Floating R subtle depth separation for extra 3D punch
      rMesh.position.z = Math.sin(elapsed * 0.9) * 0.065 * mult;
      dots.forEach((dot, i) => {
        dot.position.y = 1.88 + Math.sin(elapsed * 1.45 + i * 1.15) * 0.08 * mult;
      });
      stars.rotation.z = elapsed * 0.018 * mult;
      stars.position.y = scrollRatio * 0.8 * mult;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener('pointermove', onPointer);
      window.removeEventListener('scroll', onScroll);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      bgGeo.dispose();
      bgMat.dispose();
      gGeo.dispose();
      rGeo.dispose();
      faceMat.dispose();
      sideMat.dispose();
      dotGeo.dispose();
      dotMats.forEach((m) => m.dispose());
      frameGeo.dispose();
      frameMat.dispose();
      pGeo.dispose();
      pMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [enable3D]);

  // Clean zero-GPU fallback when 3D is toggled off or WebGL unavailable
  if (!enable3D || webglError) {
    const markColor = theme === 'olive' ? '#F8E9A6' : theme === 'butter' ? '#4A5320' : '#2B3010';
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-end overflow-hidden pr-[8%] opacity-22 md:opacity-35"
      >
        <GRMark width={420} color={markColor} />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
