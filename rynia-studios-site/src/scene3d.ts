import * as THREE from 'three';

export interface SceneHandle {
  rebindContainer: (nextContainer: HTMLElement) => void;
  destroy: () => void;
}

export function mountHeroScene(initialContainer: HTMLElement): SceneHandle | null {
  let container = initialContainer;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
  } catch {
    return null;
  }

  const width = container.clientWidth || window.innerWidth;
  const height = container.clientHeight || window.innerHeight;

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  renderer.setSize(width, height, false);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;

  const canvas = renderer.domElement;
  canvas.className = 'hero-webgl-canvas';
  canvas.setAttribute('aria-hidden', 'true');
  container.appendChild(canvas);

  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
  camera.position.set(0, 0.2, 8.6);

  // Sculptural studio lighting: warm cream key + emerald rim + soft forest fill
  const ambient = new THREE.AmbientLight(0xd8e8dc, 0.55);
  scene.add(ambient);

  const keyLight = new THREE.DirectionalLight(0xf4f1ea, 2.2);
  keyLight.position.set(5, 6, 5);
  scene.add(keyLight);

  const emeraldRim = new THREE.PointLight(0x22c55e, 18, 22, 1.8);
  emeraldRim.position.set(-4.2, -1.8, 3.2);
  scene.add(emeraldRim);

  const softMintFill = new THREE.PointLight(0x4ade80, 10, 18, 2.0);
  softMintFill.position.set(4.5, 3.2, -2.5);
  scene.add(softMintFill);

  // Master sculptural assembly positioned right-of-center on wide screens
  const root = new THREE.Group();
  scene.add(root);

  const updateResponsivePlacement = (w: number) => {
    if (w >= 960) {
      root.position.set(2.15, 0.05, 0);
      root.scale.setScalar(1.0);
    } else if (w >= 640) {
      root.position.set(0.9, -0.35, -0.6);
      root.scale.setScalar(0.82);
    } else {
      root.position.set(0, -0.85, -1.3);
      root.scale.setScalar(0.72);
    }
  };
  updateResponsivePlacement(width);

  // 1. Central dark obsidian-forest faceted core + crisp warm-cream wireframe cage
  const coreGroup = new THREE.Group();
  root.add(coreGroup);

  const coreGeo = new THREE.IcosahedronGeometry(1.38, 1);
  const coreMat = new THREE.MeshStandardMaterial({
    color: 0x1b2b1e,
    emissive: 0x0d1f12,
    emissiveIntensity: 0.55,
    roughness: 0.32,
    metalness: 0.46,
    flatShading: true,
  });
  const coreMesh = new THREE.Mesh(coreGeo, coreMat);
  coreGroup.add(coreMesh);

  const cageGeo = new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1.56, 1));
  const cageMat = new THREE.LineBasicMaterial({
    color: 0xf4f1ea,
    transparent: true,
    opacity: 0.28,
  });
  const cageLines = new THREE.LineSegments(cageGeo, cageMat);
  coreGroup.add(cageLines);

  // Glowing emerald inner crystal (botanical heart)
  const heartGeo = new THREE.OctahedronGeometry(0.68, 0);
  const heartMat = new THREE.MeshStandardMaterial({
    color: 0x16a34a,
    emissive: 0x22c55e,
    emissiveIntensity: 1.25,
    roughness: 0.18,
    metalness: 0.25,
    flatShading: true,
  });
  const heartMesh = new THREE.Mesh(heartGeo, heartMat);
  coreGroup.add(heartMesh);

  // 2. Twin precision orbital rings (cream & emerald)
  const ring1Geo = new THREE.TorusGeometry(2.35, 0.014, 12, 96);
  const ring1Mat = new THREE.MeshBasicMaterial({
    color: 0x22c55e,
    transparent: true,
    opacity: 0.42,
  });
  const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
  ring1.rotation.set(Math.PI * 0.38, Math.PI * 0.12, 0);
  root.add(ring1);

  const ring2Geo = new THREE.TorusGeometry(2.92, 0.01, 10, 96);
  const ring2Mat = new THREE.MeshBasicMaterial({
    color: 0xf4f1ea,
    transparent: true,
    opacity: 0.18,
  });
  const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
  ring2.rotation.set(-Math.PI * 0.32, Math.PI * 0.24, Math.PI * 0.15);
  root.add(ring2);

  // 3. Orbiting architectural module nodes + curved wirepulse data arcs + traveling pulses
  interface PulseRunner {
    curve: THREE.CatmullRomCurve3;
    mesh: THREE.Mesh;
    speed: number;
    offset: number;
  }

  interface OrbitNode {
    mesh: THREE.Group;
    basePos: THREE.Vector3;
    phase: number;
  }

  const nodeCoords: Array<[number, number, number]> = [
    [-2.25, 1.35, 0.65],
    [2.35, 1.1, -0.55],
    [-1.9, -1.55, -0.45],
    [2.1, -1.4, 0.78],
    [0.15, 2.55, -0.3],
  ];

  const nodeBoxGeo = new THREE.BoxGeometry(0.42, 0.28, 0.42);
  const nodeBoxMat = new THREE.MeshStandardMaterial({
    color: 0x1e2c21,
    roughness: 0.3,
    metalness: 0.48,
  });
  const nodeEdgeGeo = new THREE.EdgesGeometry(nodeBoxGeo);
  const nodeEdgeMat = new THREE.LineBasicMaterial({
    color: 0x4ade80,
    transparent: true,
    opacity: 0.72,
  });

  const pulseGeo = new THREE.SphereGeometry(0.055, 10, 10);
  const pulseMat = new THREE.MeshBasicMaterial({ color: 0x4ade80 });
  const arcMat = new THREE.LineBasicMaterial({
    color: 0x22c55e,
    transparent: true,
    opacity: 0.25,
  });

  const orbitNodes: OrbitNode[] = [];
  const pulseRunners: PulseRunner[] = [];

  nodeCoords.forEach(([x, y, z], idx) => {
    const pos = new THREE.Vector3(x, y, z);
    const holder = new THREE.Group();
    holder.position.copy(pos);

    const box = new THREE.Mesh(nodeBoxGeo, nodeBoxMat);
    const edges = new THREE.LineSegments(nodeEdgeGeo, nodeEdgeMat);
    holder.add(box, edges);
    root.add(holder);

    orbitNodes.push({ mesh: holder, basePos: pos, phase: idx * 1.3 });

    // Curved data link from core to node
    const mid = pos
      .clone()
      .multiplyScalar(0.55)
      .add(new THREE.Vector3(0, idx % 2 === 0 ? 0.45 : -0.4, 0.35));
    const curve = new THREE.CatmullRomCurve3([new THREE.Vector3(0, 0, 0), mid, pos]);
    const arcPoints = curve.getPoints(28);
    const arcGeo = new THREE.BufferGeometry().setFromPoints(arcPoints);
    const arcLine = new THREE.Line(arcGeo, arcMat);
    root.add(arcLine);

    const pulse = new THREE.Mesh(pulseGeo, pulseMat);
    root.add(pulse);
    pulseRunners.push({
      curve,
      mesh: pulse,
      speed: 0.26 + (idx % 3) * 0.08,
      offset: idx * 0.21,
    });
  });

  // 4. Subtle floating warm-cream & emerald botanical dust particles
  const particleCount = 140;
  const positions = new Float32Array(particleCount * 3);
  const colors = new Float32Array(particleCount * 3);
  const creamColor = new THREE.Color(0xf4f1ea);
  const emeraldColor = new THREE.Color(0x4ade80);

  for (let i = 0; i < particleCount; i++) {
    const r = 3.2 + Math.random() * 4.8;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.72;
    positions[i * 3 + 2] = r * Math.cos(phi) - 0.8;

    const c = Math.random() > 0.42 ? creamColor : emeraldColor;
    colors[i * 3] = c.r;
    colors[i * 3 + 1] = c.g;
    colors[i * 3 + 2] = c.b;
  }

  const dustGeo = new THREE.BufferGeometry();
  dustGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  dustGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

  const dustMat = new THREE.PointsMaterial({
    size: 0.042,
    vertexColors: true,
    transparent: true,
    opacity: 0.58,
    sizeAttenuation: true,
    depthWrite: false,
  });
  const dustPoints = new THREE.Points(dustGeo, dustMat);
  root.add(dustPoints);

  // Smooth pointer & scroll interaction state
  const pointer = { targetX: 0, targetY: 0, x: 0, y: 0 };
  let scrollProgress = 0;

  const onPointerMove = (e: PointerEvent) => {
    pointer.targetX = (e.clientX / window.innerWidth) * 2 - 1;
    pointer.targetY = -((e.clientY / window.innerHeight) * 2 - 1);
  };

  const onScroll = () => {
    scrollProgress = Math.min(window.scrollY / Math.max(window.innerHeight, 1), 1.4);
  };

  window.addEventListener('pointermove', onPointerMove, { passive: true });
  window.addEventListener('scroll', onScroll, { passive: true });

  const onResize = () => {
    const w = container.clientWidth || window.innerWidth;
    const h = container.clientHeight || window.innerHeight;
    if (w === 0 || h === 0) return;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setSize(w, h, false);
    updateResponsivePlacement(w);
    renderer.render(scene, camera);
  };
  window.addEventListener('resize', onResize, { passive: true });

  const resizeObserver =
    typeof ResizeObserver !== 'undefined' ? new ResizeObserver(() => onResize()) : null;
  resizeObserver?.observe(container);

  const onContextLost = (e: Event) => {
    e.preventDefault();
    stop();
  };
  const onContextRestored = () => {
    onResize();
    start();
  };
  canvas.addEventListener('webglcontextlost', onContextLost);
  canvas.addEventListener('webglcontextrestored', onContextRestored);

  // Pause rendering when hero is scrolled out of view or tab is hidden -> 0% idle GPU
  let isVisible = true;
  let rafId = 0;
  const clock = new THREE.Clock();

  const renderFrame = (elapsed: number) => {
    pointer.x += (pointer.targetX - pointer.x) * 0.05;
    pointer.y += (pointer.targetY - pointer.y) * 0.05;

    root.rotation.y = elapsed * 0.11 + pointer.x * 0.34 + scrollProgress * 0.45;
    root.rotation.x = pointer.y * 0.22 - scrollProgress * 0.18;

    coreMesh.rotation.y = elapsed * 0.16;
    coreMesh.rotation.x = Math.sin(elapsed * 0.32) * 0.18;
    cageLines.rotation.y = -elapsed * 0.11;
    cageLines.rotation.z = elapsed * 0.07;

    heartMesh.rotation.y = -elapsed * 0.45;
    const pulseScale = 1 + Math.sin(elapsed * 2.1) * 0.07;
    heartMesh.scale.setScalar(pulseScale);

    ring1.rotation.z = elapsed * 0.14;
    ring2.rotation.z = -elapsed * 0.09;

    orbitNodes.forEach((n) => {
      n.mesh.position.y = n.basePos.y + Math.sin(elapsed * 1.15 + n.phase) * 0.12;
      n.mesh.rotation.y = elapsed * 0.55 + n.phase;
      n.mesh.rotation.x = Math.sin(elapsed * 0.45 + n.phase) * 0.25;
    });

    pulseRunners.forEach((runner) => {
      const t = (elapsed * runner.speed + runner.offset) % 1;
      runner.curve.getPointAt(t, runner.mesh.position);
    });

    dustPoints.rotation.y = -elapsed * 0.035;
    renderer.render(scene, camera);
  };

  const loop = () => {
    if (!isVisible) return;
    rafId = window.requestAnimationFrame(loop);
    renderFrame(clock.getElapsedTime());
  };

  const start = () => {
    if (reducedMotion) {
      renderFrame(1.4);
      return;
    }
    if (!rafId) {
      clock.start();
      rafId = window.requestAnimationFrame(loop);
    }
  };

  const stop = () => {
    if (rafId) {
      window.cancelAnimationFrame(rafId);
      rafId = 0;
    }
  };

  const intersectionObserver = new IntersectionObserver(
    (entries) => {
      const entry = entries[0];
      isVisible = Boolean(entry?.isIntersecting) && !document.hidden;
      if (isVisible) start();
      else stop();
    },
    { threshold: 0.02 }
  );
  intersectionObserver.observe(container);

  const onVisibilityChange = () => {
    isVisible = !document.hidden;
    if (isVisible) start();
    else stop();
  };
  document.addEventListener('visibilitychange', onVisibilityChange);

  // Fade canvas in gently on mount
  requestAnimationFrame(() => {
    canvas.classList.add('is-ready');
  });

  start();

  return {
    rebindContainer: (nextContainer: HTMLElement) => {
      if (nextContainer === container) return;
      intersectionObserver.unobserve(container);
      resizeObserver?.unobserve(container);
      container = nextContainer;
      if (canvas.parentElement !== container) {
        container.appendChild(canvas);
      }
      intersectionObserver.observe(container);
      resizeObserver?.observe(container);
      isVisible = !document.hidden;
      onResize();
      start();
    },
    destroy: () => {
      stop();
      intersectionObserver.disconnect();
      resizeObserver?.disconnect();
      canvas.removeEventListener('webglcontextlost', onContextLost);
      canvas.removeEventListener('webglcontextrestored', onContextRestored);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
      canvas.remove();
    },
  };
}
