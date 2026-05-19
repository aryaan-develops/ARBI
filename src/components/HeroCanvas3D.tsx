"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

interface HeroCanvas3DProps {
  isTechMode: boolean;
}

export default function HeroCanvas3D({ isTechMode }: HeroCanvas3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isTechRef = useRef(isTechMode);

  // Keep Ref updated with props changes for the mount-bound animate loop
  useEffect(() => {
    isTechRef.current = isTechMode;
  }, [isTechMode]);

  useEffect(() => {
    if (!canvasRef.current || !containerRef.current) return;

    const canvas = canvasRef.current;
    const container = containerRef.current;

    // --- SCENE & CAMERA SETTINGS ---
    const scene = new THREE.Scene();
    
    let width = container.clientWidth;
    let height = container.clientHeight;
    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 100);
    camera.position.set(0, 0, 7.5);

    // --- RENDERER SETTINGS ---
    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // --- CYBERPUNK NEON LIGHTS ---
    // Grayscale ambient in Doodle mode, deep obsidian ambient in Tech mode
    const ambientLight = new THREE.AmbientLight(0xffffff, isTechMode ? 0.05 : 1.2);
    scene.add(ambientLight);

    // Intense Cyan Spot reflecting off chrome
    const cyanLight = new THREE.PointLight(0x38bdf8, isTechMode ? 25 : 0, 20);
    cyanLight.position.set(-5, 4, 3);
    scene.add(cyanLight);

    // Intense Violet/Indigo Light from bottom right
    const violetLight = new THREE.PointLight(0x7c3aed, isTechMode ? 30 : 0, 20);
    violetLight.position.set(5, -4, 4);
    scene.add(violetLight);

    // Dynamic White highlight light for gloss look
    const whiteHighlight = new THREE.DirectionalLight(0xffffff, isTechMode ? 1.5 : 0.1);
    whiteHighlight.position.set(0, 6, 2);
    scene.add(whiteHighlight);

    // DYNAMIC CURSOR-TRACKING SPOTLIGHT (Elite Specular highlight)
    const cursorLight = new THREE.PointLight(0x00f0ff, isTechMode ? 45 : 0, 12);
    cursorLight.position.set(0, 0, 2);
    scene.add(cursorLight);

    // --- INTERACTIVE CYBER DATA GRIDS ---
    const gridCount = 2;
    const grids: THREE.GridHelper[] = [];
    const gridSpeeds: number[] = [];

    for (let i = 0; i < gridCount; i++) {
      const gridHelper = new THREE.GridHelper(16, 16, 0x38bdf8, 0x38bdf8);
      const gridMaterial = gridHelper.material as THREE.LineBasicMaterial;
      gridMaterial.transparent = true;
      gridMaterial.opacity = isTechMode ? 0.08 : 0.0;
      
      gridHelper.position.y = -4 + i * 5;
      gridHelper.position.z = -1;
      gridHelper.rotation.x = Math.PI / 2.8;
      gridHelper.rotation.y = (i * Math.PI) / 6;
      
      scene.add(gridHelper);
      grids.push(gridHelper);
      gridSpeeds.push(0.003 + i * 0.002);
    }

    // --- FLOATING CHROME METALLIC RINGS (Torus) ---
    interface ChromeRing {
      mesh: THREE.Mesh;
      driftSpeed: number;
      rotX: number;
      rotY: number;
      rotZ: number;
      initialX: number; // For parallax offset calculation
      driftY: number;   // For drifting base coordinate
      yAmplitude: number;
      timeOffset: number;
    }

    const rings: ChromeRing[] = [];

    const chromeMaterial = new THREE.MeshStandardMaterial({
      color: isTechMode ? 0x050507 : 0x18181b,
      metalness: isTechMode ? 0.95 : 0.0,
      roughness: isTechMode ? 0.15 : 0.9,
      wireframe: !isTechMode,
    });

    const ringData = [
      { radius: 1.3, tube: 0.04, speed: 0.002, rx: 0.004, ry: 0.006, rz: 0.002 },
      { radius: 0.8, tube: 0.03, speed: 0.003, rx: -0.005, ry: 0.003, rz: 0.004 },
      { radius: 1.6, tube: 0.05, speed: 0.0015, rx: 0.002, ry: -0.004, rz: 0.005 },
      { radius: 0.5, tube: 0.02, speed: 0.004, rx: 0.007, ry: 0.005, rz: -0.006 },
    ];

    ringData.forEach((data, index) => {
      const geometry = new THREE.TorusGeometry(data.radius, data.tube, 16, 80);
      const mesh = new THREE.Mesh(geometry, chromeMaterial);
      
      mesh.position.set(
        (Math.random() - 0.5) * 5,
        -4 + index * 2.5,
        (Math.random() - 0.5) * 3
      );
      
      mesh.rotation.set(
        Math.random() * Math.PI,
        Math.random() * Math.PI,
        0
      );

      scene.add(mesh);
      rings.push({
        mesh,
        driftSpeed: data.speed,
        rotX: data.rx,
        rotY: data.ry,
        rotZ: data.rz,
        initialX: mesh.position.x,
        driftY: mesh.position.y,
        yAmplitude: 0.2 + Math.random() * 0.3,
        timeOffset: Math.random() * 100,
      });
    });

    // --- GLOWING NETWORK NODES (Particles) ---
    const nodeCount = 55;
    const nodeGeometry = new THREE.BufferGeometry();
    const positions = new Float32Array(nodeCount * 3);
    const particleData: {
      pos: THREE.Vector3;
      vel: THREE.Vector3;
      originalPos: THREE.Vector3;
      swayOffset: number;
    }[] = [];

    for (let i = 0; i < nodeCount; i++) {
      const x = (Math.random() - 0.5) * 8;
      const y = (Math.random() - 0.5) * 7;
      const z = (Math.random() - 0.5) * 4;

      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;

      const pos = new THREE.Vector3(x, y, z);
      particleData.push({
        pos,
        vel: new THREE.Vector3(
          (Math.random() - 0.5) * 0.004,
          0.005 + Math.random() * 0.006,
          (Math.random() - 0.5) * 0.004
        ),
        originalPos: pos.clone(),
        swayOffset: Math.random() * 100,
      });
    }

    nodeGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));

    const nodeMaterial = new THREE.PointsMaterial({
      color: isTechMode ? 0x38bdf8 : 0x18181b,
      size: 0.07,
      transparent: true,
      opacity: 0.85,
      depthWrite: false,
    });

    const nodeParticles = new THREE.Points(nodeGeometry, nodeMaterial);
    scene.add(nodeParticles);

    // --- NETWORK CONNECTIONS ---
    const maxConnections = 120;
    const lineGeometry = new THREE.BufferGeometry();
    const linePositions = new Float32Array(maxConnections * 2 * 3);
    lineGeometry.setAttribute("position", new THREE.BufferAttribute(linePositions, 3));
    
    const lineMaterial = new THREE.LineBasicMaterial({
      color: isTechMode ? 0x4f46e5 : 0xa1a1aa,
      transparent: true,
      opacity: isTechMode ? 0.16 : 0.12,
      depthWrite: false,
    });

    const networkLines = new THREE.LineSegments(lineGeometry, lineMaterial);
    scene.add(networkLines);

    // --- TOUCH / MOBILE DETECTION & MOUSE TRACKING ---
    let mouseX = 0;
    let mouseY = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;
    
    let isMobile = false;
    if (typeof window !== "undefined") {
      isMobile = window.matchMedia("(pointer: coarse)").matches || "ontouchstart" in window;
    }

    const handleMouseMove = (event: MouseEvent) => {
      if (isMobile) return; // Ignore on mobile to allow cinematic auto-movement
      targetMouseX = (event.clientX / window.innerWidth) * 2 - 1;
      targetMouseY = -(event.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener("mousemove", handleMouseMove);

    // --- RENDER LOOP ---
    const clock = new THREE.Clock();
    let transitionFactor = isTechRef.current ? 1.0 : 0.0;

    const animate = () => {
      requestAnimationFrame(animate);

      const elapsedTime = clock.getElapsedTime();

      // --- SMOOTH THEME MORPHING LERP ---
      const targetVal = isTechRef.current ? 1.0 : 0.0;
      transitionFactor += (targetVal - transitionFactor) * 0.055; // Smooth 5.5% frame step

      // 1. Lerp Lighting parameters
      ambientLight.intensity = THREE.MathUtils.lerp(1.2, 0.05, transitionFactor);
      cyanLight.intensity = THREE.MathUtils.lerp(0.0, 25.0, transitionFactor);
      violetLight.intensity = THREE.MathUtils.lerp(0.0, 30.0, transitionFactor);
      whiteHighlight.intensity = THREE.MathUtils.lerp(0.15, 1.5, transitionFactor);
      cursorLight.intensity = THREE.MathUtils.lerp(0.0, 45.0, transitionFactor);

      // 2. Lerp floating rings standard mesh material (solidifying from wireframe outline)
      chromeMaterial.wireframe = transitionFactor < 0.45;
      chromeMaterial.metalness = THREE.MathUtils.lerp(0.0, 0.95, transitionFactor);
      chromeMaterial.roughness = THREE.MathUtils.lerp(0.9, 0.15, transitionFactor);
      chromeMaterial.color.lerpColors(
        new THREE.Color(0x18181b),
        new THREE.Color(0x050507),
        transitionFactor
      );

      // 3. Lerp particle node point colors
      nodeMaterial.color.lerpColors(
        new THREE.Color(0x18181b),
        new THREE.Color(0x38bdf8),
        transitionFactor
      );

      // 4. Lerp connection lines color and opacity
      lineMaterial.color.lerpColors(
        new THREE.Color(0xa1a1aa),
        new THREE.Color(0x4f46e5),
        transitionFactor
      );
      lineMaterial.opacity = THREE.MathUtils.lerp(0.12, 0.16, transitionFactor);

      // 5. Lerp 3D grid line opacities (invisible in Doodle blueprint mode, fading into glowing Tech mode)
      grids.forEach((grid) => {
        const mat = grid.material as THREE.LineBasicMaterial;
        mat.opacity = THREE.MathUtils.lerp(0.0, 0.08, transitionFactor);
        mat.color.lerpColors(
          new THREE.Color(0x18181b),
          new THREE.Color(0x38bdf8),
          transitionFactor
        );
      });

      // Cinematic Auto Sway for Mobile & Touch Screen devices
      if (isMobile) {
        targetMouseX = Math.sin(elapsedTime * 0.4) * 0.55;
        targetMouseY = Math.cos(elapsedTime * 0.35) * 0.35;
      }

      // Smooth mouse easing
      mouseX += (targetMouseX - mouseX) * 0.06;
      mouseY += (targetMouseY - mouseY) * 0.06;

      // Parallax camera tilt
      camera.position.x = mouseX * 1.8;
      camera.position.y = mouseY * 1.8;
      camera.lookAt(0, 0, 0);

      // Light sways slightly based on mouse
      cyanLight.position.x = -5 + mouseX * 2;
      violetLight.position.x = 5 + mouseX * 2;

      // Move glowing cursor spotlight inside scene coordinates
      cursorLight.position.x = mouseX * 6;
      cursorLight.position.y = mouseY * 4.5;
      cursorLight.position.z = 2.0;

      // Update Chrome Rings with Multi-layer Parallax
      rings.forEach((ring) => {
        const mesh = ring.mesh;
        
        // Upward anti-gravity drift
        ring.driftY += ring.driftSpeed;
        
        // Parallax depth projection (Closer elements translate further, background translates less)
        const parallaxFactor = (mesh.position.z + 4.5) * 0.15;
        
        mesh.position.x = ring.initialX + mouseX * parallaxFactor;
        mesh.position.y = ring.driftY + mouseY * parallaxFactor + Math.sin(elapsedTime * 0.5 + ring.timeOffset) * 0.04;
        
        // Rotating in space
        mesh.rotation.x += ring.rotX;
        mesh.rotation.y += ring.rotY;
        mesh.rotation.z += ring.rotZ;

        // Reset if drifted past ceiling
        if (ring.driftY > 4.5) {
          ring.driftY = -4.5;
          ring.initialX = (Math.random() - 0.5) * 5;
        }
      });

      // Update Data Grids
      grids.forEach((grid, idx) => {
        grid.position.y += gridSpeeds[idx];
        grid.rotation.z += 0.0003;
        
        if (grid.position.y > 5.5) {
          grid.position.y = -4.5;
        }
      });

      // Update Node Particles
      const pPositions = nodeGeometry.attributes.position.array as Float32Array;
      let lineIndex = 0;
      const linePosArray = lineGeometry.attributes.position.array as Float32Array;

      const mouse3D = new THREE.Vector3(mouseX * 4.5, mouseY * 3.5, 0);

      for (let i = 0; i < nodeCount; i++) {
        const data = particleData[i];
        
        data.pos.y += data.vel.y;
        data.pos.x += Math.sin(elapsedTime + data.swayOffset) * 0.005;
        data.pos.z += Math.cos(elapsedTime * 0.8 + data.swayOffset) * 0.003;

        // Mouse repulsion physics (enabled in Tech mode mostly)
        const distToMouse = data.pos.distanceTo(mouse3D);
        if (distToMouse < 2.0 && isTechRef.current) {
          const pushDir = new THREE.Vector3().subVectors(data.pos, mouse3D).normalize();
          const pushForce = (2.0 - distToMouse) * 0.055;
          data.pos.addScaledVector(pushDir, pushForce);
        }

        if (data.pos.y > 4.5) {
          data.pos.y = -4.5;
          data.pos.x = (Math.random() - 0.5) * 8;
        }

        pPositions[i * 3] = data.pos.x;
        pPositions[i * 3 + 1] = data.pos.y;
        pPositions[i * 3 + 2] = data.pos.z;
      }
      nodeGeometry.attributes.position.needsUpdate = true;

      // Update connecting lines
      for (let i = 0; i < nodeCount; i++) {
        for (let j = i + 1; j < nodeCount; j++) {
          if (lineIndex >= maxConnections) break;

          const pA = particleData[i].pos;
          const pB = particleData[j].pos;
          const dist = pA.distanceTo(pB);

          if (dist < 1.7) {
            linePosArray[lineIndex * 6] = pA.x;
            linePosArray[lineIndex * 6 + 1] = pA.y;
            linePosArray[lineIndex * 6 + 2] = pA.z;
            
            linePosArray[lineIndex * 6 + 3] = pB.x;
            linePosArray[lineIndex * 6 + 4] = pB.y;
            linePosArray[lineIndex * 6 + 5] = pB.z;
            
            lineIndex++;
          }
        }
      }

      for (let i = lineIndex; i < maxConnections; i++) {
        linePosArray[i * 6] = 0;
        linePosArray[i * 6 + 1] = 0;
        linePosArray[i * 6 + 2] = 0;
        linePosArray[i * 6 + 3] = 0;
        linePosArray[i * 6 + 4] = 0;
        linePosArray[i * 6 + 5] = 0;
      }
      lineGeometry.attributes.position.needsUpdate = true;

      renderer.render(scene, camera);
    };

    animate();

    // --- RESPONSIVE RESIZE HANDLING ---
    const handleResize = () => {
      if (!containerRef.current) return;
      width = container.clientWidth;
      height = container.clientHeight;

      camera.aspect = width / height;
      camera.updateProjectionMatrix();

      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
      renderer.dispose();
      nodeGeometry.dispose();
      nodeMaterial.dispose();
      lineGeometry.dispose();
      lineMaterial.dispose();
      chromeMaterial.dispose();
      rings.forEach(ring => ring.mesh.geometry.dispose());
      grids.forEach(grid => grid.geometry.dispose());
    };
  }, []);

  return (
    <div
      ref={containerRef}
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        overflow: "hidden",
        pointerEvents: "none",
        zIndex: 0,
      }}
    >
      <canvas
        ref={canvasRef}
        style={{
          width: "100%",
          height: "100%",
          display: "block",
          pointerEvents: "auto",
        }}
      />
    </div>
  );
}
