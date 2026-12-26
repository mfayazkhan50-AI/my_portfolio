import React, { useEffect, useRef, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  Cpu,
  Database,
  Maximize2,
  ShieldCheck,
  Sparkles,
  ZoomIn,
  ZoomOut
} from 'lucide-react';

const NODES = [
  {
    id: 'trigger',
    title: 'Webhook / Query',
    tag: 'TRIGGER',
    lane: 'green',
    x: 18,
    y: 34,
    engineerMeta: 'FastAPI + Pydantic',
    executiveMeta: 'Live request ingress'
  },
  {
    id: 'router',
    title: 'LangGraph Router',
    tag: 'AGENT',
    lane: 'green',
    x: 232,
    y: 34,
    engineerMeta: 'Stateful graph',
    executiveMeta: 'Routes intent & tools'
  },
  {
    id: 'rag',
    title: 'Hybrid RAG',
    tag: 'CHROMA + BM25',
    lane: 'green',
    x: 446,
    y: 34,
    engineerMeta: 'p95 < 420ms',
    executiveMeta: 'Exact docs & SKUs'
  },
  {
    id: 'eval',
    title: 'RAGAS Gate',
    tag: '0.96 PASS',
    lane: 'green',
    x: 660,
    y: 34,
    engineerMeta: 'Faithfulness check',
    executiveMeta: 'Blocks hallucinations'
  },
  {
    id: 'output',
    title: 'Verified Output',
    tag: '200 OK',
    lane: 'green',
    x: 874,
    y: 34,
    engineerMeta: 'Typed JSON + cites',
    executiveMeta: 'Actionable result'
  },
  {
    id: 'fallback',
    title: 'Guardrail Retry',
    tag: 'FALLBACK',
    lane: 'red',
    x: 660,
    y: 196,
    engineerMeta: 'Low score -> retry',
    executiveMeta: 'Safe escalation path'
  }
];

const EDGES = [
  { id: 'e1', from: 'trigger', to: 'router', lane: 'green' },
  { id: 'e2', from: 'router', to: 'rag', lane: 'green' },
  { id: 'e3', from: 'rag', to: 'eval', lane: 'green' },
  { id: 'e4', from: 'eval', to: 'output', lane: 'green' },
  { id: 'e5', from: 'eval', to: 'fallback', lane: 'red' },
  { id: 'e6', from: 'fallback', to: 'output', lane: 'red' }
];

const ICONS = {
  trigger: Sparkles,
  router: Cpu,
  rag: Database,
  eval: ShieldCheck,
  output: CheckCircle2,
  fallback: AlertTriangle
};

const WORLD_W = 1072;
const WORLD_H = 312;
const NODE_W = 174;
const NODE_H = 86;

function bezierPath(a, b) {
  const x1 = a.x + NODE_W;
  const y1 = a.y + NODE_H / 2;
  const x2 = b.x;
  const y2 = b.y + NODE_H / 2;

  if (a.id === 'eval' && b.id === 'fallback') {
    const sx = a.x + NODE_W / 2;
    const sy = a.y + NODE_H;
    const ex = b.x + NODE_W / 2;
    const ey = b.y;
    return `M ${sx} ${sy} C ${sx} ${sy + 42}, ${ex} ${ey - 42}, ${ex} ${ey}`;
  }

  if (a.id === 'fallback' && b.id === 'output') {
    const sx = a.x + NODE_W;
    const sy = a.y + NODE_H / 2;
    const ex = b.x + NODE_W / 2;
    const ey = b.y + NODE_H;
    return `M ${sx} ${sy} C ${ex + 45} ${sy}, ${ex + 45} ${ey + 64}, ${ex} ${ey}`;
  }

  const dx = Math.max(20, (x2 - x1) * 0.5);
  return `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`;
}

export default function AgentPipelineVisual({ mode = 'engineer' }) {
  const viewportRef = useRef(null);
  const [activeId, setActiveId] = useState('rag');
  const [fitScale, setFitScale] = useState(0.55);
  const [zoomOffset, setZoomOffset] = useState(0);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const dragRef = useRef({ active: false, startX: 0, startY: 0, originX: 0, originY: 0 });

  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return undefined;

    const computeFit = () => {
      const w = el.clientWidth || 360;
      const h = el.clientHeight || 260;
      const scaleW = (w - 16) / WORLD_W;
      const scaleH = (h - 16) / WORLD_H;
      const next = Math.max(0.28, Math.min(1, Math.min(scaleW, scaleH)));
      setFitScale(next);
    };

    computeFit();
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(computeFit) : null;
    ro?.observe(el);
    window.addEventListener('resize', computeFit);
    return () => {
      ro?.disconnect();
      window.removeEventListener('resize', computeFit);
    };
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return undefined;
    const sequence = ['trigger', 'router', 'rag', 'eval', 'fallback', 'output'];
    let idx = 0;
    const timer = setInterval(() => {
      idx = (idx + 1) % sequence.length;
      setActiveId(sequence[idx]);
    }, 1700);
    return () => clearInterval(timer);
  }, []);

  const scale = Math.max(0.25, Math.min(1.35, +(fitScale + zoomOffset).toFixed(2)));
  const nodeMap = Object.fromEntries(NODES.map((n) => [n.id, n]));
  const activeNode = nodeMap[activeId] || NODES[0];

  const onPointerDown = (e) => {
    if (e.target.closest('button')) return;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      originX: pan.x,
      originY: pan.y
    };
  };

  const onPointerMove = (e) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;
    setPan({
      x: Math.max(-420, Math.min(420, dragRef.current.originX + dx)),
      y: Math.max(-180, Math.min(180, dragRef.current.originY + dy))
    });
  };

  const onPointerUp = () => {
    dragRef.current.active = false;
  };

  const fitView = () => {
    setZoomOffset(0);
    setPan({ x: 0, y: 0 });
  };

  return (
    <div className="n8n-canvas-card">
      <div className="n8n-toolbar mono">
        <div className="n8n-title">
          <Activity size={13} />
          <span>AGENT GRAPH</span>
        </div>
        <div className="n8n-controls">
          <button
            type="button"
            onClick={() => setZoomOffset((o) => Math.max(-(fitScale - 0.25), +(o - 0.12).toFixed(2)))}
            aria-label="Zoom out"
          >
            <ZoomOut size={13} />
          </button>
          <span>{Math.round(scale * 100)}%</span>
          <button
            type="button"
            onClick={() => setZoomOffset((o) => Math.min(1.35 - fitScale, +(o + 0.12).toFixed(2)))}
            aria-label="Zoom in"
          >
            <ZoomIn size={13} />
          </button>
          <button type="button" onClick={fitView} aria-label="Fit workflow">
            <Maximize2 size={13} />
          </button>
        </div>
      </div>

      <div
        ref={viewportRef}
        className="n8n-viewport"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        <div
          className="n8n-stage"
          style={{
            width: `${WORLD_W * scale}px`,
            height: `${WORLD_H * scale}px`,
            transform: `translate3d(${pan.x}px, ${pan.y}px, 0)`
          }}
        >
          <div
            className="n8n-world"
            style={{
              width: `${WORLD_W}px`,
              height: `${WORLD_H}px`,
              transform: `scale(${scale})`
            }}
          >
            <svg className="n8n-wires" viewBox={`0 0 ${WORLD_W} ${WORLD_H}`} aria-hidden="true">
              {EDGES.map((edge) => {
                const from = nodeMap[edge.from];
                const to = nodeMap[edge.to];
                const d = bezierPath(from, to);
                const isLit = activeId === edge.from || activeId === edge.to;
                return (
                  <g key={edge.id} className={`wire-${edge.lane} ${isLit ? 'is-lit' : ''}`}>
                    <path d={d} className="wire-base" />
                    <path d={d} className="wire-flow" />
                  </g>
                );
              })}
            </svg>

            {NODES.map((node) => {
              const Icon = ICONS[node.id] || Cpu;
              const isActive = activeId === node.id;
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => setActiveId(node.id)}
                  className={`n8n-node lane-${node.lane} ${isActive ? 'is-active' : ''}`}
                  style={{ left: node.x, top: node.y, width: NODE_W, height: NODE_H }}
                >
                  <span className="port port-in" aria-hidden="true" />
                  <div className="n8n-node-top mono">
                    <Icon size={14} />
                    <span>{node.tag}</span>
                  </div>
                  <strong className="n8n-node-title">{node.title}</strong>
                  <small className="mono">
                    {mode === 'executive' ? node.executiveMeta : node.engineerMeta}
                  </small>
                  <span className="port port-out" aria-hidden="true" />
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="n8n-statusbar mono">
        <span className="status-node">
          Active: <strong className={activeNode.lane === 'red' ? 'txt-red' : 'txt-green'}>{activeNode.title}</strong>
        </span>
        <span className="status-legend">
          <i className="dot-g" /> Pass · <i className="dot-r" /> Retry
        </span>
      </div>
    </div>
  );
}