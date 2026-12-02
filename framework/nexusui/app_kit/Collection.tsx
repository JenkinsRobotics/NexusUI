// A collection page: a toolbar across the top, then the items as a table or as cards, with a details panel beside
// them. The app owns the data, the filtering and the sorting; these parts only show it.
//
//   <Collection bar={<CollectionBar …>…tools…</CollectionBar>} details={open ? <DetailsPanel …>…</DetailsPanel> : null}>
//     {view === 'list' ? <CollectionList … /> : <CollectionGallery … />}
//   </Collection>
import type { ReactNode } from 'react';
import { Icon } from '../app_shell/AppShell';
import './collection.css';

export function Collection({ bar, details, note, children }: { bar: ReactNode; details?: ReactNode; note?: ReactNode; children: ReactNode }) {
  return (
    <div className="nk-collection">
      {bar}
      {note}
      <div className="nk-collection-body"><div className="nk-collection-main">{children}</div>{details}</div>
    </div>
  );
}

type Chip<K extends string> = { id: K; label: string };
/** Kinds on the left as chips, the filter in the middle, the app's tools (`children`) on the right. */
export function CollectionBar<K extends string>({ chips, chip, onChip, chipsLabel = 'Kind', filter, onFilter, filterLabel = 'Filter', count, children }: {
  chips?: Chip<K>[]; chip?: K; onChip?: (id: K) => void; chipsLabel?: string; filter: string; onFilter: (text: string) => void; filterLabel?: string; count?: string; children?: ReactNode;
}) {
  return (
    <div className="nk-bar">
      <div className="nk-chips" role="group" aria-label={chipsLabel}>{chips?.map(c => <button type="button" key={c.id} aria-pressed={chip === c.id} onClick={() => onChip?.(c.id)}>{c.label}</button>)}</div>
      <input type="search" placeholder={filterLabel} aria-label={filterLabel} value={filter} onChange={e => onFilter(e.target.value)} />
      <span className="nk-bar-tools">{count ? <span className="nk-bar-count">{count}</span> : null}{children}</span>
    </div>
  );
}

/** A plain toolbar button: an icon and a word. With `pressed` it is a toggle (Details). */
export function BarButton({ icon, children, pressed, onClick }: { icon: string; children: ReactNode; pressed?: boolean; onClick: () => void }) {
  return <button type="button" className="nk-bar-button" aria-pressed={pressed} onClick={onClick}><Icon name={icon} /><span>{children}</span></button>;
}

export type Sort<C extends string> = { by: C; down: boolean };
export type Column<T, C extends string> = { id: C; label: string; width?: string; sortable?: boolean; render: (row: T) => ReactNode };

/** One row an item. The first column is the item's name: give it a picture and two lines with <NameCell>. */
export function CollectionList<T, C extends string>({ columns, rows, rowId, chosen, onChoose, sort, onSort }: {
  columns: Column<T, C>[]; rows: T[]; rowId: (row: T) => string; chosen?: string; onChoose: (id: string) => void; sort?: Sort<C>; onSort?: (sort: Sort<C>) => void;
}) {
  return (
    <table className="nk-list">
      <thead><tr>{columns.map(c => (
        <th key={c.id} style={c.width ? { width: c.width } : undefined} aria-sort={sort?.by === c.id ? (sort.down ? 'descending' : 'ascending') : undefined}>
          {c.sortable && onSort ? <button type="button" onClick={() => onSort({ by: c.id, down: sort?.by === c.id && !sort.down })}>{c.label}{sort?.by === c.id ? (sort.down ? ' ↓' : ' ↑') : ''}</button> : c.label}
        </th>))}</tr></thead>
      <tbody>{rows.map(row => { const id = rowId(row); return (
        <tr key={id} aria-selected={chosen === id} tabIndex={0} onClick={() => onChoose(id)} onKeyDown={e => { if (e.key === 'Enter' && e.target === e.currentTarget) onChoose(id); }}>
          {columns.map(c => <td key={c.id}>{c.render(row)}</td>)}
        </tr>); })}</tbody>
    </table>
  );
}

export function NameCell({ art, title, sub }: { art?: ReactNode; title: string; sub?: string }) {
  return <span className="nk-name"><span className="nk-thumb">{art}</span><span><b>{title}</b>{sub ? <small>{sub}</small> : null}</span></span>;
}

/** One card an item: its picture first, then its name and a line about it. `aside` sits beside the name (a Switch). */
export function CollectionGallery<T>({ items, itemId, chosen, onChoose, art, title, sub, badge, aside, min = 150 }: {
  items: T[]; itemId: (item: T) => string; chosen?: string; onChoose: (id: string) => void; art: (item: T) => ReactNode; title: (item: T) => string; sub?: (item: T) => string;
  badge?: (item: T) => string | undefined; aside?: (item: T) => ReactNode; min?: number;
}) {
  return (
    <div className="nk-gallery" style={{ gridTemplateColumns: `repeat(auto-fill, minmax(${min}px, 1fr))` }}>{items.map(item => { const id = itemId(item), mark = badge?.(item); return (
      <div key={id} className="nk-card" role="button" tabIndex={0} aria-pressed={chosen === id} onClick={() => onChoose(id)} onKeyDown={e => { if (e.key === 'Enter' && e.target === e.currentTarget) onChoose(id); }}>
        <span className="nk-art">{art(item)}{mark ? <em>{mark}</em> : null}</span>
        <span className="nk-card-line"><b>{title(item)}</b>{aside?.(item)}</span>
        {sub ? <small>{sub(item)}</small> : null}
      </div>); })}
    </div>
  );
}

/** The panel beside the items. With no `children` it says what to do (`empty`). */
export function DetailsPanel({ label = 'Details', empty, emptyIcon = 'info', children }: { label?: string; empty: string; emptyIcon?: string; children?: ReactNode }) {
  return <aside className="nk-details" aria-label={label}>{children ?? <p className="nk-details-empty"><Icon name={emptyIcon} />{empty}</p>}</aside>;
}

/** Name and value pairs inside a details panel. */
export function Facts({ rows }: { rows: [string, ReactNode][] }) {
  return <dl className="nk-facts">{rows.map(([name, value]) => <div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}</dl>;
}
