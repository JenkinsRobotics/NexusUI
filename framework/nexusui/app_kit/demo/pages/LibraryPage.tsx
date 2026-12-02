// A collection with pictures: gallery by default, a sortable list, kind chips, a filter and a details panel.
import { useState } from 'react';
import { BarMenu } from '../../BarMenu';
import { BarButton, Collection, CollectionBar, CollectionGallery, CollectionList, DetailsPanel, Facts, NameCell, type Column, type Sort } from '../../Collection';
import { useStored } from '../../stored';
import { PACKS, type Pack } from '../data';

type Kind = 'all' | Pack['kind'];
type By = 'name' | 'version' | 'looks' | 'kind' | 'author';
const tile = (p: Pack) => <span className="demo-tile" style={{ background: p.tint }}>{p.name[0]}</span>;
const COLUMNS: Column<Pack, By>[] = [
  { id: 'name', label: 'Name', sortable: true, render: p => <NameCell art={tile(p)} title={p.name} sub={p.id} /> },
  { id: 'version', label: 'Version', width: '90px', sortable: true, render: p => p.version },
  { id: 'looks', label: 'Looks', width: '70px', sortable: true, render: p => p.looks },
  { id: 'kind', label: 'Kind', width: '18%', render: p => p.kind },
  { id: 'author', label: 'Author', width: '24%', render: p => p.author },
];

export function LibraryPage() {
  const [kind, setKind] = useState<Kind>('all'), [find, setFind] = useState(''), [chosen, setChosen] = useState(''), [worn, setWorn] = useState('mochi');
  const [sort, setSort] = useState<Sort<By>>({ by: 'name', down: false });
  const [view, setView] = useStored('demo-library-view', ['gallery', 'list'] as const, 'gallery');
  const [details, setDetails] = useStored('demo-library-details', ['1', '0'] as const, '1');
  const rows = PACKS.filter(p => (kind === 'all' || p.kind === kind) && p.name.toLowerCase().includes(find.trim().toLowerCase()))
    .sort((a, b) => String(a[sort.by]).localeCompare(String(b[sort.by]), undefined, { numeric: true }) * (sort.down ? -1 : 1));
  const open = PACKS.find(p => p.id === chosen);
  return (
    <Collection
      bar={<CollectionBar chips={(['all', '3D', '2D', 'LED'] as Kind[]).map(k => ({ id: k, label: k === 'all' ? 'All' : k }))} chip={kind} onChip={setKind} chipsLabel="Kind of look"
        filter={find} onFilter={setFind} filterLabel="Filter by name" count={`${rows.length} of ${PACKS.length} packs`}>
        <BarMenu label="Sort" icon="layers" text="Sort" value={sort.by} onChoose={by => setSort({ by, down: false })} options={[{ id: 'name', label: 'Name' }, { id: 'version', label: 'Version' }, { id: 'looks', label: 'Looks' }]} />
        <BarMenu label="View" icon={view === 'list' ? 'list' : 'dashboard'} value={view} onChoose={setView} options={[{ id: 'gallery', label: 'Gallery view', icon: 'dashboard' }, { id: 'list', label: 'List view', icon: 'list' }]} />
        <BarButton icon="sidebar-right" pressed={details === '1'} onClick={() => setDetails(details === '1' ? '0' : '1')}>Details</BarButton>
      </CollectionBar>}
      details={details === '1' ? <DetailsPanel empty="Select a pack to see its details." emptyIcon="character">{open ? <>
        <span className="nk-art">{tile(open)}</span>
        <h3>{open.name}</h3><p>{open.about}</p>
        <Facts rows={[['Version', open.version], ['Pack', open.id], ['Author', open.author], ['Looks', open.looks]]} />
        <h4>Actions</h4>
        <button type="button" className="nk-button" disabled={worn === open.id} onClick={() => setWorn(open.id)}>{worn === open.id ? 'Wearing' : 'Wear'}</button>
      </> : undefined}</DetailsPanel> : null}>
      {view === 'gallery'
        ? <CollectionGallery items={rows} itemId={p => p.id} chosen={chosen} onChoose={setChosen} art={tile} title={p => p.name} sub={p => `v${p.version} · ${p.looks} ${p.looks === 1 ? 'look' : 'looks'}`} badge={p => (p.id === worn ? 'Wearing' : undefined)} />
        : <CollectionList columns={COLUMNS} rows={rows} rowId={p => p.id} chosen={chosen} onChoose={setChosen} sort={sort} onSort={setSort} />}
      {rows.length ? null : <p className="nk-dim">No pack matches.</p>}
    </Collection>
  );
}
