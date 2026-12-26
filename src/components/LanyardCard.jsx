import React, { useEffect, useRef, useState } from 'react';
import { ShieldCheck } from 'lucide-react';

export default function LanyardCard({ profile }) {
  const stageRef = useRef(null);
  const [angle, setAngle] = useState(0);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [dragging, setDragging] = useState(false);
  const [isDesktopPhysics, setIsDesktopPhysics] = useState(false);

  const stateRef = useRef({
    angle: 0,
    vel: 0,
    targetAngle: 0,
    dragging: false,
    pointerX: 0
  });

  useEffect(() => {
    const syncViewport = () => {
      const desktop = window.matchMedia('(min-width: 768px) and (pointer: fine)').matches;
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      setIsDesktopPhysics(desktop && !reduced);
    };
    syncViewport();
    window.addEventListener('resize', syncViewport);
    return () => window.removeEventListener('resize', syncViewport);
  }, []);

  useEffect(() => {
    if (!isDesktopPhysics) return undefined;

    let rafId = 0;
    let last = performance.now();

    const step = (now) => {
      const dt = Math.min((now - last) / 1000, 0.033);
      last = now;

      const s = stateRef.current;
      const t = now / 1000;
      const ambient = s.dragging ? 0 : Math.sin(t * 1.35) * 2.0;
      const target = s.dragging ? s.targetAngle : ambient;

      const stiffness = s.dragging ? 140 : 28;
      const damping = s.dragging ? 16 : 5.2;
      const accel = (target - s.angle) * stiffness - s.vel * damping;

      s.vel += accel * dt;
      s.angle += s.vel * dt;

      setAngle(s.angle);
      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [isDesktopPhysics]);

  const handlePointerDown = (e) => {
    e.currentTarget.setPointerCapture?.(e.pointerId);
    stateRef.current.dragging = true;
    stateRef.current.pointerX = e.clientX;
    setDragging(true);
  };

  const handlePointerMove = (e) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;

    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -ny * 12, ry: nx * 16 });

    if (stateRef.current.dragging) {
      const dx = e.clientX - stateRef.current.pointerX;
      stateRef.current.targetAngle = Math.max(-26, Math.min(26, dx * 0.3));
    }
  };

  const releaseDrag = () => {
    stateRef.current.dragging = false;
    stateRef.current.targetAngle = 0;
    setDragging(false);
  };

  if (!isDesktopPhysics) {
    return (
      <div className="mobile-id-card">
        <img src={profile.photo} alt={profile.name} className="mobile-id-photo" />
        <div className="mobile-id-copy">
          <span className="eyebrow mono">AI Systems Engineer</span>
          <h2>{profile.name}</h2>
          <p className="summary">{profile.location} · {profile.overlap}</p>
          <div className="inline-links">
            <a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            {profile.fiverr && (
              <a className="secondary-link" href={profile.fiverr} target="_blank" rel="noopener noreferrer">
                Fiverr
              </a>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={stageRef}
      className="lanyard-stage"
      onPointerMove={handlePointerMove}
      onPointerLeave={() => {
        setTilt({ rx: 0, ry: 0 });
        releaseDrag();
      }}
    >
      <div className="lanyard-rig-col">
        <div className="lanyard-anchor" aria-hidden="true" />
        <div
          className={`lanyard-pendulum ${dragging ? 'is-dragging' : ''}`}
          style={{ transform: `rotate(${angle.toFixed(2)}deg)` }}
        >
          <div className="lanyard-strap-line" aria-hidden="true" />
          <div
            className="lanyard-badge"
            onPointerDown={handlePointerDown}
            onPointerUp={releaseDrag}
            onPointerCancel={releaseDrag}
            style={{
              transform: `perspective(900px) rotateX(${tilt.rx.toFixed(1)}deg) rotateY(${tilt.ry.toFixed(1)}deg)`
            }}
            title="Drag to swing ID badge"
          >
            <div className="badge-slot" aria-hidden="true" />
            <img src={profile.photo} alt={profile.name} className="badge-photo" />
            <div className="badge-name">{profile.shortName}</div>
            <div className="badge-role mono">AI SYSTEMS ENGINEER</div>
            <div className="badge-status mono">
              <ShieldCheck size={13} /> {dragging ? 'SWINGING' : 'DRAG ME'}
            </div>
          </div>
        </div>
      </div>

      <div className="lanyard-meta">
        <span className="eyebrow mono">Interactive ID Lanyard · Spring Physics</span>
        <h2>{profile.name}</h2>
        <p className="summary">
          {profile.role} · {profile.location} · {profile.overlap}
        </p>
        <div className="inline-links">
          <a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          {profile.fiverr && (
            <a className="secondary-link" href={profile.fiverr} target="_blank" rel="noopener noreferrer">
              Fiverr (Fixed Scope)
            </a>
          )}
        </div>
      </div>
    </div>
  );
}