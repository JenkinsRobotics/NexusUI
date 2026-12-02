// Tables: tasks with a status and progress, and files with a preview in the details panel.
import { useState } from 'react';
import { Icon } from '../../../app_shell/AppShell';
import { BarButton, Collection, CollectionBar, CollectionList, DetailsPanel, Facts, NameCell, type Column, type Sort } from '../../Collection';
import { Pill, Progress, StatTiles } from '../../Stats';
import { useStored } from '../../stored';
import { FILES, TASKS, type FileRow, type Task } from '../data';

const TONE = { Running: 'busy', Queued: undefined, Done: 'ok', Failed: 'error' } as const;
type TaskBy = 'name' | 'owner' | 'status' | 'progress' | 'started';
const TASK_COLUMNS: Column<Task, TaskBy>[] = [
  { id: 'name', label: 'Task', sortable: true, render: t => <NameCell art={<Icon name="tasks" />} title={t.name} sub={t.id} /> },
  { id: 'owner', label: 'Owner', width: '14%', sortable: true, render: t => t.owner },
  { id: 'status', label: 'Status', width: '14%', sortable: true, render: t => <Pill tone={TONE[t.status]}>{t.status}</Pill> },
  { id: 'progress', label: 'Progress', width: '18%', render: t => <Progress value={t.progress} label={`${t.name} progress`} /> },
  { id: 'started', label: 'Started', width: '10%', render: t => t.started },
];

export function TasksPage() {
  const [status, setStatus] = useState<'all' | Task['status']>('all'), [find, setFind] = useState(''), [chosen, setChosen] = useState('');
  const [sort, setSort] = useState<Sort<TaskBy>>({ by: 'started', down: true });
  const rows = TASKS.filter(t => (status === 'all' || t.status === status) && t.name.toLowerCase().includes(find.trim().toLowerCase()))
    .sort((a, b) => String(a[sort.by]).localeCompare(String(b[sort.by]), undefined, { numeric: true }) * (sort.down ? -1 : 1));
  const open = TASKS.find(t => t.id === chosen), count = (s: Task['status']) => TASKS.filter(t => t.status === s).length;
  return (
    <Collection
      bar={<CollectionBar chips={(['all', 'Running', 'Queued', 'Done', 'Failed'] as const).map(s => ({ id: s, label: s === 'all' ? 'All' : s }))} chip={status} onChip={setStatus} chipsLabel="Status"
        filter={find} onFilter={setFind} filterLabel="Filter tasks" count={`${rows.length} of ${TASKS.length} tasks`}><BarButton icon="plus" onClick={() => undefined}>New task</BarButton></CollectionBar>}
      note={<div className="demo-stats"><StatTiles stats={[
        { label: 'Running', value: String(count('Running')), hint: 'Helper 1 is at work' }, { label: 'Queued', value: String(count('Queued')) },
        { label: 'Done today', value: String(count('Done')), tone: 'ok', meter: count('Done') / TASKS.length }, { label: 'Failed', value: String(count('Failed')), tone: 'error', meter: count('Failed') / TASKS.length }]} /></div>}
      details={<DetailsPanel empty="Select a task to see its details." emptyIcon="tasks">{open ? <>
        <h3>{open.name}</h3><p><Pill tone={TONE[open.status]}>{open.status}</Pill></p>
        <Facts rows={[['Owner', open.owner], ['Started', open.started], ['Progress', `${Math.round(open.progress * 100)}%`]]} />
        <h4>Actions</h4><button type="button" className="nk-button">{open.status === 'Running' ? 'Stop' : 'Run again'}</button>
      </> : undefined}</DetailsPanel>}>
      <CollectionList columns={TASK_COLUMNS} rows={rows} rowId={t => t.id} chosen={chosen} onChoose={setChosen} sort={sort} onSort={setSort} />
      {rows.length ? null : <p className="nk-dim">No task matches.</p>}
    </Collection>
  );
}

const FILE_COLUMNS: Column<FileRow, string>[] = [
  { id: 'name', label: 'Name', render: f => <NameCell art={<Icon name="file" />} title={f.name} sub="Workspace" /> },
  { id: 'kind', label: 'Type', width: '18%', render: f => f.kind }, { id: 'size', label: 'Size', width: '12%', render: f => f.size }, { id: 'changed', label: 'Changed', width: '20%', render: f => f.changed },
];

export function FilesPage() {
  const [find, setFind] = useState(''), [chosen, setChosen] = useState('f1');
  const [details, setDetails] = useStored('demo-files-details', ['1', '0'] as const, '1');
  const rows = FILES.filter(f => f.name.toLowerCase().includes(find.trim().toLowerCase())), open = FILES.find(f => f.id === chosen);
  return (
    <Collection
      bar={<CollectionBar filter={find} onFilter={setFind} filterLabel="Filter files" count={`${rows.length} files`}><BarButton icon="sidebar-right" pressed={details === '1'} onClick={() => setDetails(details === '1' ? '0' : '1')}>Details</BarButton></CollectionBar>}
      details={details === '1' ? <DetailsPanel empty="Select a file to read it." emptyIcon="file">{open ? <>
        <h3>{open.name}</h3><Facts rows={[['Type', open.kind], ['Size', open.size], ['Changed', open.changed]]} />
        <h4>Contents</h4><pre className="demo-pre">{open.text}</pre>
      </> : undefined}</DetailsPanel> : null}>
      <CollectionList columns={FILE_COLUMNS} rows={rows} rowId={f => f.id} chosen={chosen} onChoose={setChosen} />
    </Collection>
  );
}
