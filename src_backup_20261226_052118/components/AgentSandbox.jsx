import React, { useEffect, useState } from 'react';
import { Check, Play, RotateCcw, Terminal } from 'lucide-react';
import { SANDBOX_SCENARIOS } from '../data/portfolioData';

export default function AgentSandbox() {
  const [scenarioIndex, setScenarioIndex] = useState(0);
  const [runId, setRunId] = useState(0);
  const [activeStep, setActiveStep] = useState(0);
  const [completed, setCompleted] = useState(false);

  const scenario = SANDBOX_SCENARIOS[scenarioIndex];

  useEffect(() => {
    setActiveStep(0);
    setCompleted(false);

    const timers = [];
    scenario.logs.forEach((_, idx) => {
      if (idx === 0) return;
      timers.push(
        window.setTimeout(() => {
          setActiveStep(idx);
        }, idx * 580)
      );
    });

    timers.push(
      window.setTimeout(() => {
        setCompleted(true);
      }, scenario.logs.length * 580 + 180)
    );

    return () => timers.forEach((id) => window.clearTimeout(id));
  }, [scenarioIndex, runId, scenario.logs]);

  const handleSelectScenario = (index) => {
    setScenarioIndex(index);
    setRunId((n) => n + 1);
  };

  const handleRerun = () => {
    setRunId((n) => n + 1);
  };

  const visibleLogs = completed ? scenario.logs : scenario.logs.slice(0, activeStep + 1);

  return (
    <div className="sandbox-shell os-card" aria-label="Interactive Python AI Agent Sandbox">
      <div className="sandbox-topbar">
        <div className="sandbox-dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <span className="sandbox-module mono">{scenario.module}</span>
        <span className={`sandbox-state mono ${completed ? 'done' : 'running'}`}>
          <span className="state-dot" />
          {completed ? 'EXIT 0' : 'RUNNING'}
        </span>
      </div>

      <div className="sandbox-tabs" role="tablist" aria-label="Select live agent workflow">
        {SANDBOX_SCENARIOS.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={idx === scenarioIndex}
            className={`sandbox-tab ${idx === scenarioIndex ? 'active' : ''}`}
            onClick={() => handleSelectScenario(idx)}
          >
            <Play size={11} />
            <span>{item.label}</span>
          </button>
        ))}
      </div>

      <div className="sandbox-cmd">
        <div className="cmd-line mono">
          <Terminal size={13} />
          <span className="cmd-prompt">$</span>
          <span className="cmd-text">python -m {scenario.command}</span>
        </div>
        <button
          type="button"
          className="rerun-btn mono"
          onClick={handleRerun}
          aria-label="Re-run agent simulation"
          title="Re-run workflow"
        >
          <RotateCcw size={12} />
          <span>Run</span>
        </button>
      </div>

      <div className="sandbox-graph" aria-label="LangGraph execution nodes">
        {scenario.nodes.map((node, idx) => {
          const isDone = completed || idx < activeStep;
          const isCurrent = !completed && idx === activeStep;
          return (
            <React.Fragment key={node.id}>
              <div className={`graph-node ${isDone ? 'done' : ''} ${isCurrent ? 'current' : ''}`}>
                <div className="node-head">
                  <span className="node-indicator">
                    {isDone ? <Check size={10} /> : idx + 1}
                  </span>
                  <span className="node-name">{node.name}</span>
                </div>
                <span className="node-tech mono">{node.tech}</span>
              </div>
              {idx < scenario.nodes.length - 1 && (
                <div className={`graph-edge ${isDone ? 'lit' : ''}`} aria-hidden="true" />
              )}
            </React.Fragment>
          );
        })}
      </div>

      <div className="sandbox-logs mono" role="log" aria-live="polite">
        {visibleLogs.map((log, idx) => (
          <div className="log-row" key={`${scenario.id}-${runId}-${idx}`}>
            <span className="log-tag">[{log.tag}]</span>
            <span className="log-msg">{log.text}</span>
          </div>
        ))}
        {!completed && (
          <div className="log-cursor">
            <span className="blink-block" />
          </div>
        )}
      </div>

      <div className={`sandbox-output mono tabular ${completed ? 'ready' : ''}`}>
        {Object.entries(scenario.result).map(([key, value]) => (
          <div className="output-metric" key={key}>
            <span className="metric-key">{key}</span>
            <span className="metric-val">{value}</span>
          </div>
        ))}
      </div>

      <style>{`
        .sandbox-shell {
          overflow: hidden;
          border-color: rgba(16, 185, 129, 0.24);
          background: linear-gradient(180deg, #131317 0%, #0C0C0F 100%);
          box-shadow: 0 24px 60px -24px rgba(0, 0, 0, 0.85), 0 0 0 1px rgba(255, 255, 255, 0.04) inset;
        }
        .sandbox-topbar {
          display: flex; align-items: center; justify-content: space-between; gap: 0.75rem;
          padding: 0.7rem 0.95rem; border-bottom: 1px solid var(--border-subtle);
          background: rgba(255, 255, 255, 0.02);
        }
        .sandbox-dots { display: flex; gap: 0.38rem; }
        .sandbox-dots span { width: 9px; height: 9px; border-radius: 50%; background: #27272A; }
        .sandbox-dots span:nth-child(1) { background: rgba(239, 68, 68, 0.65); }
        .sandbox-dots span:nth-child(2) { background: rgba(245, 158, 11, 0.65); }
        .sandbox-dots span:nth-child(3) { background: rgba(16, 185, 129, 0.75); }
        .sandbox-module { font-size: 0.72rem; color: var(--text-muted); }
        .sandbox-state {
          display: inline-flex; align-items: center; gap: 0.35rem;
          padding: 0.16rem 0.5rem; border-radius: 999px; font-size: 0.66rem; font-weight: 600;
        }
        .sandbox-state.running { background: rgba(245, 158, 11, 0.12); color: #FCD34D; border: 1px solid rgba(245, 158, 11, 0.3); }
        .sandbox-state.done { background: rgba(16, 185, 129, 0.12); color: var(--accent-bright); border: 1px solid rgba(16, 185, 129, 0.32); }
        .state-dot { width: 6px; height: 6px; border-radius: 50%; background: currentColor; }

        .sandbox-tabs {
          display: flex; flex-wrap: wrap; gap: 0.4rem; padding: 0.65rem 0.9rem;
          border-bottom: 1px solid var(--border-subtle); background: rgba(9, 9, 11, 0.45);
        }
        .sandbox-tab {
          display: inline-flex; align-items: center; gap: 0.35rem;
          padding: 0.34rem 0.65rem; border-radius: 7px; border: 1px solid var(--border-subtle);
          background: transparent; color: var(--text-muted); font: 500 0.74rem var(--font-mono);
          cursor: pointer; transition: all 0.2s var(--ease-out-expo);
        }
        .sandbox-tab:hover { color: var(--text-main); border-color: var(--border-strong); }
        .sandbox-tab.active {
          background: rgba(16, 185, 129, 0.13); border-color: rgba(16, 185, 129, 0.42); color: #A7F3D0;
        }

        .sandbox-cmd {
          display: flex; align-items: center; justify-content: space-between; gap: 0.6rem;
          padding: 0.68rem 0.95rem; border-bottom: 1px solid var(--border-subtle);
          background: rgba(0, 0, 0, 0.28);
        }
        .cmd-line {
          display: flex; align-items: center; gap: 0.45rem; min-width: 0;
          font-size: 0.74rem; color: var(--text-secondary); overflow: hidden;
        }
        .cmd-line svg { color: var(--accent-bright); flex: 0 0 auto; }
        .cmd-prompt { color: var(--accent-emerald); font-weight: 600; }
        .cmd-text { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .rerun-btn {
          display: inline-flex; align-items: center; gap: 0.32rem; flex: 0 0 auto;
          padding: 0.26rem 0.58rem; border-radius: 6px; border: 1px solid var(--border-strong);
          background: rgba(255, 255, 255, 0.03); color: var(--text-secondary); font-size: 0.7rem;
          cursor: pointer; transition: all 0.2s ease;
        }
        .rerun-btn:hover { border-color: var(--border-emerald); color: var(--accent-bright); }

        .sandbox-graph {
          display: grid; grid-template-columns: 1fr 16px 1fr 16px 1fr 16px 1fr;
          align-items: center; gap: 0; padding: 1rem 0.9rem;
          border-bottom: 1px solid var(--border-subtle);
        }
        .graph-node {
          padding: 0.55rem 0.5rem; border-radius: 9px;
          border: 1px solid var(--border-subtle); background: rgba(24, 24, 27, 0.7);
          transition: all 0.3s var(--ease-out-expo); min-width: 0;
        }
        .graph-node.current {
          border-color: var(--accent-emerald); background: rgba(16, 185, 129, 0.14);
          box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.14);
        }
        .graph-node.done {
          border-color: rgba(16, 185, 129, 0.38); background: rgba(16, 185, 129, 0.06);
        }
        .node-head { display: flex; align-items: center; gap: 0.35rem; margin-bottom: 0.22rem; }
        .node-indicator {
          display: grid; place-items: center; width: 16px; height: 16px; flex: 0 0 16px;
          border-radius: 50%; background: rgba(255, 255, 255, 0.06); color: var(--text-muted);
          font: 600 0.62rem var(--font-mono);
        }
        .graph-node.done .node-indicator,
        .graph-node.current .node-indicator {
          background: var(--accent-emerald); color: #04130D;
        }
        .node-name {
          font-size: 0.72rem; font-weight: 600; color: var(--text-main);
          white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
        }
        .node-tech {
          display: block; font-size: 0.62rem; color: var(--text-dim);
          white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
        }
        .graph-node.done .node-tech,
        .graph-node.current .node-tech { color: #A7F3D0; }
        .graph-edge {
          height: 2px; background: rgba(255, 255, 255, 0.1); position: relative;
          transition: background 0.3s ease;
        }
        .graph-edge.lit { background: var(--accent-emerald); box-shadow: 0 0 8px rgba(16, 185, 129, 0.5); }

        .sandbox-logs {
          min-height: 138px; padding: 0.85rem 0.95rem; display: flex; flex-direction: column; gap: 0.45rem;
          font-size: 0.73rem; line-height: 1.5; background: rgba(9, 9, 11, 0.6);
        }
        .log-row { display: flex; gap: 0.55rem; align-items: flex-start; animation: logSlide 0.25s var(--ease-out-expo); }
        @keyframes logSlide { from { opacity: 0; transform: translateY(4px); } to { opacity: 1; transform: none; } }
        .log-tag { color: var(--accent-bright); flex: 0 0 auto; font-weight: 600; }
        .log-msg { color: var(--text-secondary); }
        .log-cursor { padding-top: 0.15rem; }
        .blink-block {
          display: inline-block; width: 7px; height: 13px; background: var(--accent-emerald);
          animation: cursorBlink 0.9s steps(1) infinite;
        }
        @keyframes cursorBlink { 50% { opacity: 0; } }

        .sandbox-output {
          display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 0.5rem;
          padding: 0.75rem 0.95rem; border-top: 1px solid var(--border-subtle);
          background: rgba(16, 185, 129, 0.04); opacity: 0.45; transition: opacity 0.35s ease;
        }
        .sandbox-output.ready { opacity: 1; }
        .output-metric { display: flex; flex-direction: column; gap: 0.12rem; min-width: 0; }
        .metric-key { font-size: 0.62rem; text-transform: uppercase; color: var(--text-dim); }
        .metric-val {
          font-size: 0.72rem; font-weight: 600; color: #A7F3D0;
          white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
        }

        @media (max-width: 560px) {
          .sandbox-graph { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0.5rem; }
          .graph-edge { display: none; }
          .sandbox-output { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0.65rem; }
        }
      `}</style>
    </div>
  );
}