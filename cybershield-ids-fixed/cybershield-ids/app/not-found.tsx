import Link from 'next/link';
export default function NotFound(){return <div className="card" style={{maxWidth:700,margin:'10vh auto'}}><div className="eyebrow">404</div><h1 className="title">Page not found</h1><p className="muted">The requested SOC module does not exist.</p><Link className="btn" href="/">Back to Dashboard</Link></div>}
