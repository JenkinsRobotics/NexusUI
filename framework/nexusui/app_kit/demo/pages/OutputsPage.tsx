// A collection of things that switch on and off: a list by default, with a switch in each row and in the details.
// Switching a virtual display on opens it as a window of its own (a native one in the desktop app).
import { useState } from 'react';
import { Icon } from '../../../app_shell/AppShell';
import { BarMenu } from '../../BarMenu';
import { BarButton, Collection, CollectionBar, CollectionGallery, CollectionList, DetailsPanel, Facts, NameCell, type Column } from '../../Collection';
import { Switch } from '../../Switch';
import { closeWindow, openWindow } from '../../nativeWindows';
import { useStored } from '../../stored';
import { OUTPUTS, type Output } from '../data';

type Kind = 'all' | Output['kind'];

export function OutputsPage() {
  const [outputs, setOutputs] = useState(OUTPUTS), [kind, setKind] = useState<Kind>('all'), [find, setFind] = useState(''), [chosen, setChosen] = useState('');
  const [view, setView] = useStored('demo-outputs-view', ['list', 'grid'] as const, 'list');
  const [details, setDetails] = useStored('demo-outputs-details', ['1', '0'] as const, '1');
  const flip = (o: Output, on: boolean) => {
    if (o.what === 'Virtual display') void (on ? openWindow(o.id, o.name) : closeWindow(o.id));   // a window of its own, showing the avatar
    setOutputs(outputs.map(r => (r.id === o.id ? { ...r, on } : r)));
  };
  const toggle = (o: Output) => (o.on === null ? <span aria-hidden="true">—</span> : <Switch checked={o.on} onChange={on => flip(o, on)} label={`${o.name} on`} />);
  const create = () => { const id = `d${outputs.length}`; setOutputs([...outputs, { id, name: `Display ${outputs.filter(o => o.what === 'Virtual display').length + 1}`, kind: 'display', what: 'Virtual display', detail: '512 × 512', icon: 'window', on: false }]); setChosen(id); };
  const rows = outputs.filter(o => (kind === 'all' || o.kind === kind) && `${o.name} ${o.what}`.toLowerCase().includes(find.trim().toLowerCase()));
  const open = outputs.find(o => o.id === chosen);
  const columns: Column<Output, string>[] = [
    { id: 'name', label: 'Name', render: o => <NameCell art={<Icon name={o.icon} />} title={o.name} sub={o.kind === 'display' ? 'Display' : 'Sound'} /> },
    { id: 'type', label: 'Type', width: '22%', render: o => o.what },
    { id: 'detail', label: 'Details', width: '22%', render: o => o.detail },
    { id: 'on', label: 'On', width: '70px', render: toggle },
  ];
  return (
    <Collection
      bar={<CollectionBar chips={[{ id: 'all', label: 'All' }, { id: 'display', label: 'Displays' }, { id: 'sound', label: 'Sound' }] as { id: Kind; label: string }[]} chip={kind} onChip={setKind} chipsLabel="Kind of output"
        filter={find} onFilter={setFind} filterLabel="Filter outputs">
        <BarButton icon="plus" onClick={create}>New display</BarButton>
        <BarMenu label="View" icon={view === 'list' ? 'list' : 'dashboard'} value={view} onChoose={setView} options={[{ id: 'list', label: 'List view', icon: 'list' }, { id: 'grid', label: 'Grid view', icon: 'dashboard' }]} />
        <BarButton icon="sidebar-right" pressed={details === '1'} onClick={() => setDetails(details === '1' ? '0' : '1')}>Details</BarButton>
      </CollectionBar>}
      details={details === '1' ? <DetailsPanel empty="Select an output to see its details." emptyIcon="display">{open ? <>
        <span className="nk-art"><Icon name={open.icon} /></span>
        <h3>{open.name}</h3><p>{open.what}</p>
        {open.on !== null ? <label className="nk-field"><span>On</span><Switch checked={open.on} onChange={on => flip(open, on)} label={`${open.name} on`} /></label> : null}
        <label className="nk-field"><span>Name</span><input value={open.name} onChange={e => setOutputs(outputs.map(r => (r.id === open.id ? { ...r, name: e.target.value } : r)))} /></label>
        <Facts rows={[['Type', open.what], ['Details', open.detail]]} />
        {open.what === 'Virtual display' ? <><h4>Actions</h4><button type="button" className="nk-button" onClick={() => { setOutputs(outputs.filter(r => r.id !== open.id)); setChosen(''); }}>Remove display</button></> : null}
      </> : undefined}</DetailsPanel> : null}>
      {view === 'list'
        ? <CollectionList columns={columns} rows={rows} rowId={o => o.id} chosen={chosen} onChoose={setChosen} />
        : <CollectionGallery items={rows} itemId={o => o.id} chosen={chosen} onChoose={setChosen} min={190} art={o => <Icon name={o.icon} />} title={o => o.name} sub={o => `${o.what} · ${o.detail}`} aside={toggle} />}
    </Collection>
  );
}
