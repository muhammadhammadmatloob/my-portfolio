import { useEffect, useRef } from 'react';
import * as THREE from 'three';

// Fixed WebGL cosmic background matching the approved preview:
// 3 ringed planets (violet right, blue lower-left, rose upper-left) with
// moons + orbit rings, asteroids, starfield/nebula points, pointer+scroll parallax.
export default function CosmicScene() {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return undefined;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' });
    } catch {
      return undefined; // CSS starfield remains as fallback
    }
    const portrait = () => window.innerHeight > window.innerWidth;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, portrait() ? 1.5 : 1.75));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.domElement.className = 'cosmic-canvas';
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x030817, 0.028);
    const camera = new THREE.PerspectiveCamera(55, window.innerWidth / window.innerHeight, 0.1, 120);
    camera.position.set(0, 0, 16);

    scene.add(new THREE.AmbientLight(0x8b9cf9, 0.85));
    const key = new THREE.PointLight(0xc4b5fd, 220, 80);
    key.position.set(8, 7, 9);
    scene.add(key);
    const rim = new THREE.PointLight(0x22d3ee, 110, 70);
    rim.position.set(-10, -5, 7);
    scene.add(rim);

    const world = new THREE.Group();
    scene.add(world);

    function makePlanet({ radius, color, emissive, ringColor, position, moonColor }) {
      const group = new THREE.Group();
      group.position.copy(position);
      const planet = new THREE.Mesh(
        new THREE.SphereGeometry(radius, 48, 48),
        new THREE.MeshStandardMaterial({ color, emissive, emissiveIntensity: 0.3, roughness: 0.62, metalness: 0.12, transparent: true, opacity: 0.62 })
      );
      group.add(planet);
      // surface bands
      for (let i = 0; i < 3; i += 1) {
        const band = new THREE.Mesh(
          new THREE.TorusGeometry(radius * (0.82 - i * 0.16), radius * 0.035, 8, 72),
          new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.13 - i * 0.03 })
        );
        band.rotation.x = Math.PI / 2 + (i - 1) * 0.32;
        band.position.y = (i - 1) * radius * 0.34;
        group.add(band);
      }
      const ring = new THREE.Mesh(
        new THREE.RingGeometry(radius * 1.32, radius * 1.95, 96),
        new THREE.MeshBasicMaterial({ color: ringColor, transparent: true, opacity: 0.42, side: THREE.DoubleSide })
      );
      ring.rotation.x = Math.PI / 2.35;
      ring.rotation.y = 0.28;
      group.add(ring);
      const ring2 = new THREE.Mesh(
        new THREE.RingGeometry(radius * 2.02, radius * 2.16, 96),
        new THREE.MeshBasicMaterial({ color: 0xe0e7ff, transparent: true, opacity: 0.22, side: THREE.DoubleSide })
      );
      ring2.rotation.copy(ring.rotation);
      group.add(ring2);
      const orbit = new THREE.Group();
      const moon = new THREE.Mesh(
        new THREE.SphereGeometry(radius * 0.2, 24, 24),
        new THREE.MeshStandardMaterial({ color: moonColor, emissive: moonColor, emissiveIntensity: 0.35, roughness: 0.7 })
      );
      moon.position.set(radius * 2.55, radius * 0.42, 0);
      orbit.add(moon);
      const orbitLine = new THREE.Mesh(
        new THREE.TorusGeometry(radius * 2.58, 0.012, 6, 96),
        new THREE.MeshBasicMaterial({ color: 0xa5b4fc, transparent: true, opacity: 0.3 })
      );
      orbitLine.rotation.x = Math.PI / 2.25;
      orbit.add(orbitLine);
      group.add(orbit);
      world.add(group);
      return { group, planet, ring, ring2, orbit };
    }

    const planets = [
      makePlanet({ radius: 2.55, color: 0x7c3aed, emissive: 0x4c1d95, ringColor: 0xa78bfa, position: new THREE.Vector3(7.6, 2.5, -4.5), moonColor: 0x67e8f9 }),
      makePlanet({ radius: 1.55, color: 0x2563eb, emissive: 0x1e3a8a, ringColor: 0x38bdf8, position: new THREE.Vector3(-8.2, -4.4, -3.5), moonColor: 0xc4b5fd }),
      makePlanet({ radius: 0.92, color: 0xdb2777, emissive: 0x831843, ringColor: 0xf9a8d4, position: new THREE.Vector3(-8.8, 4.7, -5.5), moonColor: 0xfde68a })
    ];

    // asteroids
    const asteroidGeo = new THREE.IcosahedronGeometry(0.05, 0);
    const asteroidMat = new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.95, flatShading: true, transparent: true, opacity: 0.45 });
    const asteroids = new THREE.InstancedMesh(asteroidGeo, asteroidMat, 28);
    const dummy = new THREE.Object3D();
    for (let i = 0; i < 28; i += 1) {
      const side = Math.random() < 0.5 ? -1 : 1;
      dummy.position.set(side * (6.5 + Math.random() * 8), (Math.random() - 0.5) * 16, -6 - Math.random() * 8);
      dummy.rotation.set(Math.random() * 3, Math.random() * 3, Math.random() * 3);
      const s = 0.4 + Math.random() * 0.9;
      dummy.scale.set(s, s * (0.6 + Math.random() * 0.7), s);
      dummy.updateMatrix();
      asteroids.setMatrixAt(i, dummy.matrix);
    }
    world.add(asteroids);

    // starfield + nebula points
    function points(count, spread, size, colors) {
      const pos = new Float32Array(count * 3);
      const col = new Float32Array(count * 3);
      const palette = colors.map((c) => new THREE.Color(c));
      for (let i = 0; i < count; i += 1) {
        pos[i * 3] = (Math.random() - 0.5) * spread[0];
        pos[i * 3 + 1] = (Math.random() - 0.5) * spread[1];
        pos[i * 3 + 2] = -2 - Math.random() * spread[2];
        const c = palette[Math.floor(Math.random() * palette.length)];
        col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b;
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
      const mat = new THREE.PointsMaterial({ size, vertexColors: true, transparent: true, opacity: 0.9, depthWrite: false });
      const pts = new THREE.Points(geo, mat);
      world.add(pts);
      return pts;
    }
    const stars = points(900, [38, 24, 18], 0.055, [0xffffff, 0xbae6fd, 0xc4b5fd]);
    const nebula = points(260, [34, 20, 10], 0.13, [0x8b5cf6, 0x2563eb, 0xdb2777, 0x22d3ee]);
    nebula.material.opacity = 0.12;

    function layout() {
      const p = portrait();
      planets[0].group.position.set(p ? 5.6 : 9.4, p ? 5.0 : 3.4, -8);
      planets[0].group.scale.setScalar(p ? 0.5 : 0.78);
      planets[1].group.position.set(p ? -5.0 : -9.6, p ? -5.4 : -4.8, -7);
      planets[1].group.scale.setScalar(p ? 0.55 : 0.8);
      planets[2].group.position.set(p ? -4.8 : -9.8, p ? 5.6 : 5.2, -8.5);
      planets[2].group.scale.setScalar(p ? 0.55 : 0.75);
    }
    layout();

    let pointerX = 0; let pointerY = 0; let targetX = 0; let targetY = 0;
    const onPointer = (e) => {
      targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    if (!reduced) window.addEventListener('pointermove', onPointer, { passive: true });

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, portrait() ? 1.5 : 1.75));
      renderer.setSize(window.innerWidth, window.innerHeight);
      layout();
      if (reduced) renderer.render(scene, camera);
    };
    window.addEventListener('resize', onResize);

    let raf = 0;
    const clock = new THREE.Clock();
    const animate = () => {
      raf = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      pointerX += (targetX - pointerX) * 0.045;
      pointerY += (targetY - pointerY) * 0.045;
      const scroll = Math.min(window.scrollY / Math.max(document.body.scrollHeight - window.innerHeight, 1), 1);
      planets.forEach((p, i) => {
        p.planet.rotation.y = t * (0.06 + i * 0.025);
        p.ring.rotation.z = t * 0.03 * (i % 2 ? -1 : 1);
        p.ring2.rotation.z = -t * 0.02;
        p.orbit.rotation.y = t * (0.22 - i * 0.045);
        p.group.position.y += Math.sin(t * 0.55 + i * 2.1) * 0.0016;
      });
      asteroids.rotation.y = t * 0.012;
      asteroids.rotation.x = Math.sin(t * 0.08) * 0.04;
      stars.rotation.y = t * 0.006;
      nebula.rotation.y = -t * 0.004;
      world.position.x = pointerX * -0.55;
      world.position.y = pointerY * 0.38 + scroll * 1.7;
      world.rotation.y = pointerX * 0.045;
      world.rotation.x = pointerY * 0.03;
      camera.position.y = -scroll * 1.15;
      camera.lookAt(0, 0, -4);
      renderer.render(scene, camera);
    };
    if (reduced) {
      renderer.render(scene, camera);
    } else {
      animate();
    }

    const onVisibility = () => {
      if (reduced) return;
      if (document.hidden) cancelAnimationFrame(raf);
      else animate();
    };
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onPointer);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibility);
      scene.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) (Array.isArray(obj.material) ? obj.material : [obj.material]).forEach((m) => m.dispose());
      });
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) mount.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={mountRef} className="cosmic-scene" aria-hidden="true" />;
}
