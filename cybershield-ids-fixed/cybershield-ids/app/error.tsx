'use client';
export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return <div className="card" style={{ maxWidth: 700, margin: '10vh auto' }}><div className="eyebrow">SYSTEM ERROR</div><h1 className="title">Something went wrong</h1><p className="muted">The page failed to render. Your saved security telemetry is not intentionally deleted.</p><button className="btn" onClick={() => reset()}>Try again</button></div>;
}
