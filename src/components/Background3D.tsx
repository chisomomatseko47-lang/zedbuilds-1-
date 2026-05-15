import { useEffect, useRef } from "react";
import * as THREE from "three";
import { THEMES } from "../constants";

export const Background3D = ({ theme = 'dark' }: { theme?: 'dark' | 'light' }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const themeRef = useRef(theme);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    if (!canvasRef.current) return;

    const canvas = canvasRef.current;
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);

    const scene = new THREE.Scene();
    
    const cam = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 100);
    cam.position.z = 12;

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.3);
    scene.add(ambientLight);

    const emeraldLight = new THREE.PointLight(0x00E5A0, 4, 30);
    scene.add(emeraldLight);

    const copperLight = new THREE.PointLight(0xFF7A35, 3, 20);
    scene.add(copperLight);

    // Grid Floor
    const gridHelper = new THREE.GridHelper(60, 60, 0x1A2035, 0x0D1020);
    gridHelper.position.y = -8;
    scene.add(gridHelper);

    // Floating Particles
    const particlesCount = 400;
    const posArray = new Float32Array(particlesCount * 3);
    for (let i = 0; i < particlesCount * 3; i++) {
      posArray[i] = (Math.random() - 0.5) * 60;
    }
    const particlesGeo = new THREE.BufferGeometry();
    particlesGeo.setAttribute("position", new THREE.BufferAttribute(posArray, 3));
    const particlesMat = new THREE.PointsMaterial({
      size: 0.04,
      color: 0x00E5A0,
      transparent: true,
      opacity: 0.4,
    });
    const particles = new THREE.Points(particlesGeo, particlesMat);
    scene.add(particles);

    // Decorative Torus
    const torusGeo = new THREE.TorusGeometry(8, 0.2, 12, 60);
    const torusMat = new THREE.MeshPhongMaterial({
      color: 0x1A2035,
      wireframe: true,
      transparent: true,
      opacity: 0.15,
    });
    const torus = new THREE.Mesh(torusGeo, torusMat);
    torus.rotation.x = Math.PI / 3;
    scene.add(torus);

    // Animation variables
    let time = 0;
    const camTarget = { x: 0, y: 0 };
    let currentThemeMode = themeRef.current;

    const animate = () => {
      time += 0.01;
      
      const targetTheme = THEMES[themeRef.current];
      
      // Update colors based on theme change
      if (currentThemeMode !== themeRef.current) {
        currentThemeMode = themeRef.current;
        scene.fog = new THREE.FogExp2(targetTheme.bgN, themeRef.current === 'dark' ? 0.05 : 0.08);
        emeraldLight.color.set(targetTheme.emeraldN);
        copperLight.color.set(targetTheme.copperN);
        particlesMat.color.set(targetTheme.emeraldN);
        
        // Update grid colors (re-create for simplicity or just leave as is since grid is deep)
        // gridHelper.material.color.set(targetTheme.border);
      }

      if (!scene.fog) {
        scene.fog = new THREE.FogExp2(targetTheme.bgN, themeRef.current === 'dark' ? 0.05 : 0.08);
      }

      // Animate lights
      emeraldLight.position.set(Math.sin(time * 0.4) * 10, 2, Math.cos(time * 0.4) * 10);
      copperLight.position.set(Math.sin(time * 0.4 + Math.PI) * 8, -2, Math.cos(time * 0.4 + Math.PI) * 8);

      // Rotate objects
      torus.rotation.z += 0.002;
      particles.rotation.y += 0.0003;

      // Mouse following camera
      camTarget.x += (mouseRef.current.x * 2 - camTarget.x) * 0.03;
      camTarget.y += (-mouseRef.current.y * 1.5 - camTarget.y) * 0.03;
      cam.position.x = camTarget.x;
      cam.position.y = camTarget.y;
      cam.lookAt(0, 0, 0);

      renderer.render(scene, cam);
      requestAnimationFrame(animate);
    };

    const handleResize = () => {
      cam.aspect = window.innerWidth / window.innerHeight;
      cam.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };

    const aid = requestAnimationFrame(animate);
    window.addEventListener("resize", handleResize);
    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      cancelAnimationFrame(aid);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      renderer.dispose();
      particlesGeo.dispose();
      particlesMat.dispose();
      torusGeo.dispose();
      torusMat.dispose();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0 transition-colors duration-500"
      style={{ background: THEMES[theme].bg }}
    />
  );
};
