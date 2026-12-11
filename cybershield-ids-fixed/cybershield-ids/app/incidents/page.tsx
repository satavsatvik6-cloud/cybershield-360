'use client';
import { useEffect, useState } from 'react';
export default function Incidents(){
  const [items,setItems]=useState<any[]>([]);
  useEffect(()=>{fetch('/api/incidents').then(r=>r.json()).then(setItems).catch(()=>setItems([]))},[]);
  return <><header className="topbar"><div><div className="eyebrow">CASE MANAGEMENT</div><div className="title">Incidents</div><div className="muted">Track investigations created from significant detections.</div></div></header><div className="card"><table className="table"><thead><tr><th>Title</th><th>Severity</th><th>Status</th><th>Source</th><th>Updated</th></tr></thead><tbody>{items.map(i=><tr key={i.id}><td>{i.title}</td><td>{i.alert?.severity ?? '—'}</td><td>{i.status}</td><td>{i.alert?.sourceIp ?? '—'}</td><td>{new Date(i.updatedAt).toLocaleString()}</td></tr>)}</tbody></table>{!items.length&&<div className="muted" style={{padding:20}}>No incidents yet. Run a HIGH or CRITICAL simulation.</div>}</div></>
}
