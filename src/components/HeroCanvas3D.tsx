"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

interface HeroCanvas3DProps {
  currentDimension: "doodle" | "tech" | "verse";
  isGlitching: boolean;
}

export default function HeroCanvas3D({ currentDimension, isGlitching }: HeroCanvas3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const currentDimensionRef = useRef(currentDimension);
  const isGlitchingRef = useRef(isGlitching);

  // Keep Refs updated with props changes for the mount-bound animate loop
  useEffect(() => {
    currentDimensionRef.current = currentDimension;
  }, [currentDimension]);

  useEffect(() => {
    isGlitchingRef.current = isGlitching;
  }, [isGlitching]);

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

    // --- DYNAMIC MULTIVERSE LIGHTS ---
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.2);
    scene.add(ambientLight);

    const cyanLight = new THREE.PointLight(0x38bdf8, 0, 20);
    cyanLight.position.set(-5, 4, 3);
    scene.add(cyanLight);

    const violetLight = new THREE.PointLight(0x7c3aed, 0, 20);
    violetLight.position.set(5, -4, 4);
    scene.add(violetLight);

    const whiteHighlight = new THREE.DirectionalLight(0xffffff, 0.15);
    whiteHighlight.position.set(0, 6, 2);
    scene.add(whiteHighlight);

    const cursorLight = new THREE.PointLight(0x00f0ff, 0, 12);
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
      gridMaterial.opacity = 0.0;
      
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
      color: 0x18181b,
      metalness: 0.0,
      roughness: 0.9,
      wireframe: true,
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
      color: 0x18181b,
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
      color: 0xa1a1aa,
      transparent: true,
      opacity: 0.12,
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

    // Pre-allocated colors to avoid Garbage Collection (GC) overhead inside the 60FPS render loop
    const colorDoodleAmbient = new THREE.Color(0xffffff);
    const colorTechAmbient = new THREE.Color(0xffffff);
    const colorVerseAmbient = new THREE.Color(0xec4899);

    const colorDoodleCyan = new THREE.Color(0x000000);
    const colorTechCyan = new THREE.Color(0x38bdf8);
    const colorVerseCyan = new THREE.Color(0xec4899);

    const colorDoodleViolet = new THREE.Color(0x000000);
    const colorTechViolet = new THREE.Color(0x7c3aed);
    const colorVerseViolet = new THREE.Color(0xfacc15);

    const colorDoodleWhite = new THREE.Color(0xffffff);
    const colorTechWhite = new THREE.Color(0xffffff);
    const colorVerseWhite = new THREE.Color(0x22d3ee);

    const colorDoodleCursor = new THREE.Color(0x000000);
    const colorTechCursor = new THREE.Color(0x00f0ff);
    const colorVerseCursor = new THREE.Color(0xffff00);

    const colorDoodleRing = new THREE.Color(0x18181b);
    const colorTechRing = new THREE.Color(0x050507);
    const colorVerseRing = new THREE.Color(0x1e1b4b);

    const colorDoodleNode = new THREE.Color(0x18181b);
    const colorTechNode = new THREE.Color(0x38bdf8);
    const colorVerseNode = new THREE.Color(0xfacc15);

    const colorDoodleLine = new THREE.Color(0xa1a1aa);
    const colorTechLine = new THREE.Color(0x4f46e5);
    const colorVerseLine = new THREE.Color(0xec4899);

    const colorDoodleGrid = new THREE.Color(0x18181b);
    const colorTechGrid = new THREE.Color(0x38bdf8);
    const colorVerseGrid = new THREE.Color(0x22d3ee);

    // Reusable Color helper target to prevent allocations
    const mixTargetColor = new THREE.Color();

    const mixColors = (
      c1: THREE.Color, w1: number,
      c2: THREE.Color, w2: number,
      c3: THREE.Color, w3: number,
      target: THREE.Color
    ) => {
      target.r = c1.r * w1 + c2.r * w2 + c3.r * w3;
      target.g = c1.g * w1 + c2.g * w2 + c3.g * w3;
      target.b = c1.b * w1 + c2.b * w2 + c3.b * w3;
      return target;
    };

    // 3-Way Dimensional transition state LERPs
    let doodleFactor = currentDimensionRef.current === "doodle" ? 1.0 : 0.0;
    let techFactor = currentDimensionRef.current === "tech" ? 1.0 : 0.0;
    let verseFactor = currentDimensionRef.current === "verse" ? 1.0 : 0.0;

    const animate = () => {
      requestAnimationFrame(animate);

      const elapsedTime = clock.getElapsedTime();

      // --- SMOOTH 3-WAY DIMENSIONAL SHIFT ---
      const activeDim = currentDimensionRef.current;
      const targetDoodle = activeDim === "doodle" ? 1.0 : 0.0;
      const targetTech = activeDim === "tech" ? 1.0 : 0.0;
      const targetVerse = activeDim === "verse" ? 1.0 : 0.0;

      // Quick 8.5% smooth step interpolation
      doodleFactor += (targetDoodle - doodleFactor) * 0.085;
      techFactor += (targetTech - techFactor) * 0.085;
      verseFactor += (targetVerse - verseFactor) * 0.085;

      // 1. Interpolate Multiverse Lighting
      // Ambient Light
      ambientLight.intensity = 1.2 * doodleFactor + 0.05 * techFactor + 0.4 * verseFactor;
      mixColors(colorDoodleAmbient, doodleFactor, colorTechAmbient, techFactor, colorVerseAmbient, verseFactor, mixTargetColor);
      ambientLight.color.copy(mixTargetColor);

      // Cyan / Magenta Light
      cyanLight.intensity = 0.0 * doodleFactor + 25.0 * techFactor + 40.0 * verseFactor;
      mixColors(colorDoodleCyan, doodleFactor, colorTechCyan, techFactor, colorVerseCyan, verseFactor, mixTargetColor);
      cyanLight.color.copy(mixTargetColor);

      // Violet / Comic Yellow Light
      violetLight.intensity = 0.0 * doodleFactor + 30.0 * techFactor + 45.0 * verseFactor;
      mixColors(colorDoodleViolet, doodleFactor, colorTechViolet, techFactor, colorVerseViolet, verseFactor, mixTargetColor);
      violetLight.color.copy(mixTargetColor);

      // White / Electric Cyan directional light
      whiteHighlight.intensity = 0.15 * doodleFactor + 1.5 * techFactor + 2.0 * verseFactor;
      mixColors(colorDoodleWhite, doodleFactor, colorTechWhite, techFactor, colorVerseWhite, verseFactor, mixTargetColor);
      whiteHighlight.color.copy(mixTargetColor);

      // Cursor spotlight
      cursorLight.intensity = 0.0 * doodleFactor + 45.0 * techFactor + 60.0 * verseFactor;
      mixColors(colorDoodleCursor, doodleFactor, colorTechCursor, techFactor, colorVerseCursor, verseFactor, mixTargetColor);
      cursorLight.color.copy(mixTargetColor);

      // 2. Interpolate floating rings material properties (solidifying/metallic in Tech/Verse, wireframe in Doodle)
      chromeMaterial.wireframe = doodleFactor > 0.45;
      chromeMaterial.metalness = 0.0 * doodleFactor + 0.95 * techFactor + 0.85 * verseFactor;
      chromeMaterial.roughness = 0.9 * doodleFactor + 0.15 * techFactor + 0.05 * verseFactor;
      
      mixColors(colorDoodleRing, doodleFactor, colorTechRing, techFactor, colorVerseRing, verseFactor, mixTargetColor);
      chromeMaterial.color.copy(mixTargetColor);

      // 3. Interpolate particle nodes color and size
      mixColors(colorDoodleNode, doodleFactor, colorTechNode, techFactor, colorVerseNode, verseFactor, mixTargetColor);
      nodeMaterial.color.copy(mixTargetColor);

      nodeMaterial.size = 0.07 * doodleFactor + 0.07 * techFactor + 0.11 * verseFactor; // Slightly larger comic nodes

      // 4. Interpolate connection lines color and opacity
      mixColors(colorDoodleLine, doodleFactor, colorTechLine, techFactor, colorVerseLine, verseFactor, mixTargetColor);
      lineMaterial.color.copy(mixTargetColor);
      lineMaterial.opacity = 0.12 * doodleFactor + 0.16 * techFactor + 0.35 * verseFactor; // Thicker visual structure in Verse mode

      // 5. Interpolate 3D grid line opacities and colors
      grids.forEach((grid) => {
        const mat = grid.material as THREE.LineBasicMaterial;
        mat.opacity = 0.0 * doodleFactor + 0.08 * techFactor + 0.15 * verseFactor;
        
        mixColors(colorDoodleGrid, doodleFactor, colorTechGrid, techFactor, colorVerseGrid, verseFactor, mixTargetColor);
        mat.color.copy(mixTargetColor);
      });

      // Cinematic Auto Sway for Mobile & Touch Screen devices
      if (isMobile) {
        targetMouseX = Math.sin(elapsedTime * 0.4) * 0.55;
        targetMouseY = Math.cos(elapsedTime * 0.35) * 0.35;
      }

      // Smooth mouse easing
      mouseX += (targetMouseX - mouseX) * 0.06;
      mouseY += (targetMouseY - mouseY) * 0.06;

      // Parallax camera tilt with high-energy glitch vibration
      let camX = mouseX * 1.8;
      let camY = mouseY * 1.8;
      let camZ = 7.5;

      if (isGlitchingRef.current) {
        camX += (Math.random() - 0.5) * 0.5;
        camY += (Math.random() - 0.5) * 0.5;
        camZ += (Math.random() - 0.5) * 0.3;
        camera.rotation.z = (Math.random() - 0.5) * 0.08;
      } else {
        camera.rotation.z = 0;
      }

      camera.position.set(camX, camY, camZ);
      camera.lookAt(0, 0, 0);

      // Light sways slightly based on mouse
      cyanLight.position.x = -5 + mouseX * 2;
      violetLight.position.x = 5 + mouseX * 2;

      // Move glowing cursor spotlight inside scene coordinates
      cursorLight.position.x = mouseX * 6;
      cursorLight.position.y = mouseY * 4.5;
      cursorLight.position.z = 2.0;

      // Update Chrome Rings with Multi-layer Parallax & Transition Glitch Jitter
      rings.forEach((ring) => {
        const mesh = ring.mesh;
        
        // Upward anti-gravity drift
        ring.driftY += ring.driftSpeed;
        
        // Parallax depth projection (Closer elements translate further, background translates less)
        const parallaxFactor = (mesh.position.z + 4.5) * 0.15;
        
        let targetX = ring.initialX + mouseX * parallaxFactor;
        let targetY = ring.driftY + mouseY * parallaxFactor + Math.sin(elapsedTime * 0.5 + ring.timeOffset) * 0.04;
        let targetZ = mesh.position.z;

        // Apply physical dissolution and vertex noise displacement if glitching
        if (isGlitchingRef.current) {
          targetX += (Math.random() - 0.5) * 0.5;
          targetY += (Math.random() - 0.5) * 0.5;
          targetZ += (Math.random() - 0.5) * 0.4;
          mesh.scale.setScalar(1.0 + (Math.random() - 0.5) * 0.35);
          mesh.rotation.x += (Math.random() - 0.5) * 0.25;
          mesh.rotation.y += (Math.random() - 0.5) * 0.25;
        } else {
          mesh.scale.setScalar(1.0);
          mesh.rotation.x += ring.rotX;
          mesh.rotation.y += ring.rotY;
          mesh.rotation.z += ring.rotZ;
        }

        mesh.position.set(targetX, targetY, targetZ);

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

      // Update Node Particles with chromatic noise splits during glitch transitions
      const pPositions = nodeGeometry.attributes.position.array as Float32Array;
      let lineIndex = 0;
      const linePosArray = lineGeometry.attributes.position.array as Float32Array;

      const mouse3D = new THREE.Vector3(mouseX * 4.5, mouseY * 3.5, 0);

      for (let i = 0; i < nodeCount; i++) {
        const data = particleData[i];
        
        data.pos.y += data.vel.y;
        data.pos.x += Math.sin(elapsedTime + data.swayOffset) * 0.005;
        data.pos.z += Math.cos(elapsedTime * 0.8 + data.swayOffset) * 0.003;

        // Mouse repulsion physics (enabled in Tech and Verse modes)
        const distToMouse = data.pos.distanceTo(mouse3D);
        if (distToMouse < 2.0 && currentDimensionRef.current !== "doodle") {
          const pushDir = new THREE.Vector3().subVectors(data.pos, mouse3D).normalize();
          const pushForce = (2.0 - distToMouse) * 0.055;
          data.pos.addScaledVector(pushDir, pushForce);
        }

        if (data.pos.y > 4.5) {
          data.pos.y = -4.5;
          data.pos.x = (Math.random() - 0.5) * 8;
        }

        // Apply noise displacement jitter during shifts
        let px = data.pos.x;
        let py = data.pos.y;
        let pz = data.pos.z;

        if (isGlitchingRef.current) {
          px += (Math.random() - 0.5) * 0.55;
          py += (Math.random() - 0.5) * 0.55;
          pz += (Math.random() - 0.5) * 0.35;
        }

        pPositions[i * 3] = px;
        pPositions[i * 3 + 1] = py;
        pPositions[i * 3 + 2] = pz;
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
