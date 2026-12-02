// Readings at a glance: a row of tiles, each a name, a value and an optional meter. And a pill for a status word.
import './stats.css';

export type Stat = { label: string; value: string; hint?: string; meter?: number; tone?: 'ok' | 'warn' | 'error' };
export function StatTiles({ stats }: { stats: Stat[] }) {
  return (
    <div className="nk-stats">{stats.map(s => (
      <div key={s.label} className="nk-stat" data-tone={s.tone}>
        <small>{s.label}</small><b>{s.value}</b>
        {s.meter !== undefined ? <span className="nk-meter" role="meter" aria-label={s.label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(s.meter * 100)}><i style={{ width: `${Math.max(0, Math.min(1, s.meter)) * 100}%` }} /></span> : null}
        {s.hint ? <span>{s.hint}</span> : null}
      </div>))}
    </div>
  );
}

export function Pill({ tone, children }: { tone?: 'ok' | 'warn' | 'error' | 'busy'; children: string }) {
  return <span className="nk-pill" data-tone={tone}>{children}</span>;
}

/** A thin progress bar for a table cell. */
export function Progress({ value, label }: { value: number; label: string }) {
  return <span className="nk-meter" role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(value * 100)}><i style={{ width: `${Math.max(0, Math.min(1, value)) * 100}%` }} /></span>;
}
