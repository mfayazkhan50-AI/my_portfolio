import React, { useEffect, useRef, useState } from 'react';

const LOOP_STEPS = {
  'competitrack-ai': [
    'GET /sku-402 -> 200 OK (412ms)',
    'DIFF $92.00 -> $79.00 (-14.1%)',
    'WEBHOOK -> #pricing-alerts'
  ],
  bizbrain: [
    'HYBRID: ChromaDB + BM25 (4 hits)',
    'RAGAS faithfulness: 0.96 PASS',
    'CITED: Policy_v4.pdf p.12'
  ],
  'clinicflow-ai': [
    'INTENT: after_hours_booking',
    'RAG CHECK: clinic_faq.md OK',
    'SQLITE INSERT #CF-209'
  ],
  urdugpt: [
    'STAGE 01: PEFT LoRA SFT (r=16)',
    'STAGE 02: TRL DPO preference pass',
    'EXPORT: urdu-instruct-ready'
  ]
};

const URDU_SAMPLES = [
  {
    prompt: 'Summarize SLA refund terms',
    draft: 'Base: literal/awkward phrasing',
    aligned: 'DPO: Natural Urdu + key clauses',
    margin: '84%'
  },
  {
    prompt: 'Draft clinic intake reply',
    draft: 'Base: mixed script drift',
    aligned: 'DPO: Clean Urdu + slot check',
    margin: '91%'
  }
];

export default function DemoFrame({ project }) {
  const videoRef = useRef(null);
  const [stepIndex, setStepIndex] = useState(0);
  const steps = LOOP_STEPS[project.id] || ['Running pipeline...', 'Verifying schema...', 'Output ready'];

  useEffect(() => {
    if (project.videoSrc) return undefined;
    const timer = setInterval(() => {
      setStepIndex((i) => (i + 1) % steps.length);
    }, 1900);
    return () => clearInterval(timer);
  }, [project.id, project.videoSrc, steps.length]);

  useEffect(() => {
    const el = videoRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            el.play().catch(() => {});
          } else {
            el.pause();
          }
        });
      },
      { threshold: 0.35 }
    );

    io.observe(el);
    return () => io.disconnect();
  }, [project.videoSrc]);

  const urduSample = URDU_SAMPLES[stepIndex % URDU_SAMPLES.length];

  return (
    <div className="browser-frame">
      <div className="browser-bar mono">
        <span className="dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="frame-title">{project.id}.loop</span>
        <span className="frame-live">{project.videoSrc ? 'MP4/WEBM' : 'LIVE SIM'}</span>
      </div>

      <div className={`frame-stage ${project.darkFrame ? 'is-dimmed' : ''}`}>
        {project.videoSrc ? (
          <video
            ref={videoRef}
            src={project.videoSrc}
            poster={project.thumbnail || undefined}
            muted
            loop
            playsInline
            preload="metadata"
          />
        ) : project.visual === 'urdu' ? (
          <div className="urdu-loop mono">
            <div className="urdu-chain">
              <span>Base</span>
              <span>-&gt;</span>
              <strong className="em">LoRA SFT</strong>
              <span>-&gt;</span>
              <strong className="cy">TRL DPO</strong>
            </div>

            <div className="urdu-compare">
              <div className="urdu-line">
                <small>PROMPT</small>
                <span>{urduSample.prompt}</span>
              </div>
              <div className="urdu-line muted">
                <small>BEFORE</small>
                <span>{urduSample.draft}</span>
              </div>
              <div className="urdu-line ok">
                <small>AFTER</small>
                <span>{urduSample.aligned}</span>
              </div>
            </div>

            <div className="urdu-reward">
              <div className="urdu-reward-head">
                <span>DPO REWARD MARGIN</span>
                <strong>+{urduSample.margin}</strong>
              </div>
              <div className="urdu-bar">
                <i style={{ width: urduSample.margin }} />
              </div>
            </div>
          </div>
        ) : (
          <>
            <img src={project.thumbnail} alt={project.title} loading="lazy" />
            <div className="loop-overlay mono">
              <span className="loop-pill">{steps[stepIndex]}</span>
            </div>
          </>
        )}
      </div>
    </div>
  );
}