// Tabs as an editor has them: a strip in the panel shade, the open tab in the page's own colour with rounded top
// corners. Closing a tab is the app's to decide (keep the document, or not); the last tab cannot be closed.
import { Icon } from '../app_shell/AppShell';
import './tabs.css';

export type Tab = { id: string; title: string };
type Props = {
  tabs: Tab[]; current?: string; onSelect: (id: string) => void; onClose?: (id: string) => void; onNew?: () => void;
  /** While true only the open tab can be used: the app is in the middle of something that belongs to it. */
  busy?: boolean; label?: string; newLabel?: string;
};

export function Tabs({ tabs, current, onSelect, onClose, onNew, busy = false, label = 'Open tabs', newLabel = 'New tab' }: Props) {
  const closable = (id: string) => onClose && tabs.length > 1 && !(busy && id === current);
  return (
    <div className="nk-tabs" role="tablist" aria-label={label}>
      {tabs.map((tab, index) => (
        <div key={tab.id} className="nk-tab" data-current={tab.id === current ? '' : undefined}
          onAuxClick={e => { if (e.button === 1 && closable(tab.id)) { e.preventDefault(); onClose!(tab.id); } }}>
          <button type="button" role="tab" tabIndex={tab.id === current ? 0 : -1} aria-selected={tab.id === current} disabled={busy && tab.id !== current} title={tab.title}
            onClick={() => onSelect(tab.id)}
            onKeyDown={e => {
              if (busy || !['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) return;
              e.preventDefault();
              const next = e.key === 'Home' ? 0 : e.key === 'End' ? tabs.length - 1 : (index + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
              e.currentTarget.closest('[role="tablist"]')?.querySelectorAll<HTMLButtonElement>('[role="tab"]')[next]?.focus();
              onSelect(tabs[next].id);
            }}>{tab.title}</button>
          {onClose && tabs.length > 1 ? <button type="button" className="nk-tab-close" aria-label={`Close the tab ${tab.title}`} disabled={!closable(tab.id)} onClick={() => onClose(tab.id)}><Icon name="close" /></button> : null}
        </div>))}
      {onNew ? <button type="button" className="nk-tab-new" aria-label={newLabel} title={busy ? `${newLabel}: wait until the app is ready` : newLabel} disabled={busy} onClick={onNew}><Icon name="plus" /></button> : null}
    </div>
  );
}
