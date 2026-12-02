// A small pill of icon buttons floating over the foot of a view (a preview, a canvas, an avatar). Put it inside
// a container with `position: relative`.
import type { ReactNode } from 'react';
import { Icon } from '../app_shell/AppShell';
import './float-bar.css';

export function FloatBar({ label, children }: { label: string; children: ReactNode }) {
  return <div className="nk-float" role="toolbar" aria-label={label}>{children}</div>;
}

export function FloatButton({ icon, label, pressed, expanded, onClick }: { icon: string; label: string; pressed?: boolean; expanded?: boolean; onClick?: () => void }) {
  return <button type="button" aria-label={label} title={label} aria-pressed={pressed} aria-expanded={expanded} onClick={onClick}><Icon name={icon} /></button>;
}

/** What a bar button opens: a small panel above the bar. */
export function FloatPop({ label, children }: { label: string; children: ReactNode }) {
  return <div className="nk-float-pop" role="group" aria-label={label}>{children}</div>;
}
