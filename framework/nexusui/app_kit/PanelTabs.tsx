// Small tabs inside a panel (Animate / Assets / Looks): a row of quiet buttons, one chosen.
import './panel-tabs.css';

export function PanelTabs<T extends string>({ tabs, current, onSelect, label }: { tabs: readonly T[]; current: T; onSelect: (tab: T) => void; label: string }) {
  return <div className="nk-panel-tabs" role="tablist" aria-label={label}>{tabs.map(t => <button type="button" key={t} role="tab" aria-selected={t === current} onClick={() => onSelect(t)}>{t}</button>)}</div>;
}
