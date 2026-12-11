'use client';
import { useState } from 'react';

export default function Honeypot() {
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);

  async function gen() {
    if (busy) return;
    setBusy(true);
    setMsg('');
    try {
      const response = await fetch('/api/honeypot', { method: 'POST' });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || 'Could not record the event.');
      setMsg(`Event recorded: ${payload.event.service} / ${payload.event.eventType}`);
    } catch (error) {
      setMsg(error instanceof Error ? error.message : 'Unexpected error. Please try again.');
    } finally {
      setBusy(false);
    }
  }

  return <>
    <header className="topbar"><div><div className="eyebrow">DECEPTION MONITOR</div><div className="title">Honeypot</div><div className="muted">Safe simulated interaction telemetry for the college demonstration.</div></div><span className="sim">● DEMO MODE</span></header>
    <div className="grid three"><div className="card"><div className="label">SSH</div><div className="metric good">SIMULATED</div></div><div className="card"><div className="label">HTTP</div><div className="metric good">SIMULATED</div></div><div className="card"><div className="label">FTP</div><div className="metric good">SIMULATED</div></div></div>
    <div style={{ height: 14 }} />
    <div className="card"><div className="section-title">Generate Controlled Honeypot Event</div><button className="btn" onClick={gen} disabled={busy}>{busy ? 'Recording…' : 'Generate Event'}</button>{msg && <div className="alert" role="status" style={{ marginTop: 14 }}>{msg}</div>}</div>
  </>;
}
