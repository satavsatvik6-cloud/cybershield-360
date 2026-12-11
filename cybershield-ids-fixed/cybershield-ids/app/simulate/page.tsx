'use client';
import { useState } from 'react';

const types = [
  'Port Scan Simulation',
  'Brute Force Simulation',
  'Suspicious HTTP Simulation',
  'DoS Pattern Simulation',
  'Malware Communication Simulation',
  'SQL Injection Pattern Simulation',
];

type SimulationResult = {
  detection?: { severity: string; reason: string; risk: number; action: string };
  error?: string;
};

export default function Simulate() {
  const [type, setType] = useState(types[0]);
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<SimulationResult>();

  async function go() {
    if (busy) return;
    setBusy(true);
    setResult(undefined);
    try {
      const response = await fetch('/api/simulate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          attackType: type,
          sourceIp: '10.10.20.15',
          destinationIp: '10.10.20.10',
          protocol: type.includes('HTTP') ? 'HTTP' : 'TCP',
        }),
      });
      const payload = await response.json() as SimulationResult;
      if (!response.ok) throw new Error(payload.error || 'Simulation could not be saved.');
      setResult(payload);
    } catch (error) {
      setResult({ error: error instanceof Error ? error.message : 'Unexpected error. Please try again.' });
    } finally {
      setBusy(false);
    }
  }

  return <>
    <header className="topbar"><div><div className="eyebrow">CONTROLLED EVENT GENERATOR</div><div className="title">Attack Simulator</div><div className="muted">Generate synthetic security telemetry. No real network attack is performed.</div></div><span className="sim">SAFE / DEMO</span></header>
    <div className="grid two">
      <div className="card"><div className="section-title">Simulation Scenario</div><div className="form">
        <div className="field"><label htmlFor="attack-type">Attack pattern</label><select id="attack-type" value={type} onChange={e => setType(e.target.value)}>{types.map(x => <option key={x} value={x}>{x}</option>)}</select></div>
        <div className="field"><label>Source IP (fictional lab)</label><input value="10.10.20.15" readOnly /></div>
        <div className="field"><label>Target</label><input value="10.10.20.10 / Demo Web Server" readOnly /></div>
        <button className="btn" onClick={go} disabled={busy}>{busy ? 'Running IDS pipeline…' : 'Simulate Attack'}</button>
      </div></div>
      <div className="card"><div className="section-title">Detection Pipeline</div>
        <div className="alert">① Synthetic event generated</div><div className="alert">② IDS rule evaluation</div><div className="alert">③ Alert persisted to PostgreSQL</div><div className="alert">④ Dashboard/logs updated</div>
        {result?.error && <div className="alert" role="alert"><b>Simulation failed</b><div className="muted" style={{ marginTop: 5 }}>{result.error}</div></div>}
        {result?.detection && <div className="alert" role="status"><b>Detection: {result.detection.severity}</b><div className="muted" style={{ marginTop: 5 }}>{result.detection.reason}</div><div style={{ marginTop: 8 }}>Risk score: <b>{result.detection.risk}</b>/100</div><div className="muted" style={{ marginTop: 5 }}>{result.detection.action}</div></div>}
      </div>
    </div>
    <p className="muted" style={{ marginTop: 18 }}>All IPs and events in this module are synthetic documentation/lab data.</p>
  </>;
}
