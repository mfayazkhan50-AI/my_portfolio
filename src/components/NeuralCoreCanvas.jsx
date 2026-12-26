import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

export default function NeuralCoreCanvas({ mode = 'engineer' }) {
  const hostRef = useRef(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const host = hostRef.current;
    if (!host || reduced) return undefined;

    let frameId = 0;
    let renderer;

    try {
      const width = host.clientWidth || 420;
      const height = host.clientHeight || 340;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
      camera.position.z = 4.2;

      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
      renderer.setSize(width, height);
      host.innerHTML = '';
      host.appendChild(renderer.domElement);

      const coreGeo = new THREE.IcosahedronGeometry(1.15, 1);
      const coreMat = new THREE.MeshBasicMaterial({
        color: mode === 'engineer' ? 0x10b981 : 0x06b6d4,
        wireframe: true,
        transparent: true,
        opacity: 0.55
      });
      const core = new THREE.Mesh(coreGeo, coreMat);
      scene.add(core);

      const count = 140;
      const positions = new Float32Array(count * 3);
      for (let i = 0; i < count; i++) {
        const radius = 1.65 + Math.random() * 1.15;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
        positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
        positions[i * 3 + 2] = radius * Math.cos(phi);
      }
      const ptsGeo = new THREE.BufferGeometry();
      ptsGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      const ptsMat = new THREE.PointsMaterial({
        color: 0x34d399,
        size: 0.045,
        transparent: true,
        opacity: 0.85
      });
      const points = new THREE.Points(ptsGeo, ptsMat);
      scene.add(points);

      const pointer = { x: 0, y: 0 };
      const onPointerMove = (e) => {
        const rect = host.getBoundingClientRect();
        pointer.x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        pointer.y = -((e.clientY - rect.top) / rect.height - 0.5) * 2;
      };
      host.addEventListener('pointermove', onPointerMove, { passive: true });

      const onResize = () => {
        if (!host) return;
        const w = host.clientWidth || 420;
        const h = host.clientHeight || 340;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };
      window.addEventListener('resize', onResize);

      const clock = new THREE.Clock();
      const tick = () => {
        const t = clock.getElapsedTime();
        core.rotation.y = t * 0.28 + pointer.x * 0.55;
        core.rotation.x = Math.sin(t * 0.5) * 0.22 + pointer.y * 0.45;
        core.position.y = Math.sin(t * 1.4) * 0.08;

        points.rotation.y = -t * 0.1;
        points.rotation.x = pointer.y * 0.2;

        renderer.render(scene, camera);
        frameId = requestAnimationFrame(tick);
      };

      setReady(true);
      tick();

      return () => {
        cancelAnimationFrame(frameId);
        host.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('resize', onResize);
        coreGeo.dispose();
        coreMat.dispose();
        ptsGeo.dispose();
        ptsMat.dispose();
        renderer.dispose();
      };
    } catch {
      setReady(false);
      return undefined;
    }
  }, [mode]);

  return (
    <div className="neural-shell">
      <div className="neural-host" ref={hostRef} aria-hidden="true" />
      {!ready && (
        <div className="neural-fallback mono">
          <span>NEURAL CORE // READY</span>
        </div>
      )}
      <div className="neural-caption mono">
        <span>{mode === 'engineer' ? 'LangGraph · RAGAS · FastAPI' : 'ROI · Reliability · Ownership'}</span>
      </div>
    </div>
  );
}