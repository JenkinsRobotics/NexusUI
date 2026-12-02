// A list in named groups for a side panel (saved chats: Pinned, Recent). A row is its name and a quiet word at the
// end; the chosen one is filled. With `onRemove` a row shows a small button on hover.
import { Icon } from '../app_shell/AppShell';
import './grouped-list.css';

export type ListRow = { id: string; title: string; trail?: string };
export function GroupedList({ groups, current, onSelect, onRemove, removeLabel = 'Remove' }: {
  groups: { title: string; rows: ListRow[] }[]; current?: string; onSelect: (id: string) => void; onRemove?: (id: string) => void; removeLabel?: string;
}) {
  return (
    <div className="nk-grouped">{groups.filter(g => g.rows.length).map(g => (
      <section key={g.title} aria-label={g.title}><h4>{g.title}</h4>
        {g.rows.map(r => (
          <div key={r.id} className="nk-grouped-row" data-current={r.id === current ? '' : undefined}>
            <button type="button" aria-current={r.id === current ? 'true' : undefined} onClick={() => onSelect(r.id)}><span>{r.title}</span>{r.trail ? <small>{r.trail}</small> : null}</button>
            {onRemove ? <button type="button" className="nk-grouped-more" aria-label={`${removeLabel} ${r.title}`} title={removeLabel} onClick={() => onRemove(r.id)}><Icon name="close" /></button> : null}
          </div>))}
      </section>))}
    </div>
  );
}
