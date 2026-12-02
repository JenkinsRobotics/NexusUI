// A toolbar button that opens a short menu of choices, the chosen one ticked (Sort, View).
import { useState } from 'react';
import { Icon } from '../app_shell/AppShell';

type Option<T extends string> = { id: T; label: string; icon?: string };

export function BarMenu<T extends string>({ label, icon, text, value, options, onChoose }: { label: string; icon: string; text?: string; value: T; options: Option<T>[]; onChoose: (id: T) => void }) {
  const [open, setOpen] = useState(false);
  return (
    <span className="nk-bar-menu" onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false); }} onKeyDown={e => { if (e.key === 'Escape') setOpen(false); }}>
      <button type="button" className="nk-bar-button" aria-label={label} aria-haspopup="menu" aria-expanded={open} onClick={() => setOpen(!open)}>
        <Icon name={icon} />{text ? <span>{text}</span> : null}<Icon name="chevron-right" />
      </button>
      {open ? <span className="nk-bar-pop" role="menu">{options.map(o => (
        <button type="button" key={o.id} role="menuitemradio" aria-checked={o.id === value} onClick={() => { onChoose(o.id); setOpen(false); }}>
          <i aria-hidden="true">{o.id === value ? '✓' : ''}</i>{o.icon ? <Icon name={o.icon} /> : null}{o.label}
        </button>))}</span> : null}
    </span>
  );
}
