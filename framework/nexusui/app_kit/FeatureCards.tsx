// A row of feature cards that scrolls sideways: words on the left, a tinted picture on the right. For an About
// page or a "What's new".
import { useRef, type ReactNode } from 'react';
import { Icon } from '../app_shell/AppShell';
import './feature-cards.css';

export type Feature = { status: string; title: string; text: string; icon?: string; art?: ReactNode; tint: string; lead?: boolean };

export function FeatureCards({ title, hint, features }: { title: string; hint?: string; features: Feature[] }) {
  const row = useRef<HTMLDivElement>(null);
  const turn = (by: number) => row.current?.scrollBy({ left: by * row.current.clientWidth * .8, behavior: 'smooth' });
  return (
    <section className="nk-features" aria-label={title}>
      <header><div><h3>{title}</h3>{hint ? <p>{hint}</p> : null}</div>
        <span><button type="button" aria-label="Earlier" onClick={() => turn(-1)}>‹</button><button type="button" aria-label="More" onClick={() => turn(1)}>›</button></span></header>
      <div className="nk-feature-row" ref={row} tabIndex={0}>{features.map(f => (
        <article key={f.title} className={f.lead ? 'nk-feature lead' : 'nk-feature'}>
          <div><small>{f.status}</small><h4>{f.title}</h4><p>{f.text}</p></div>
          <div className="nk-feature-art" style={{ background: f.tint }}>{f.art ?? (f.icon ? <Icon name={f.icon} /> : null)}</div>
        </article>))}
      </div>
    </section>
  );
}
