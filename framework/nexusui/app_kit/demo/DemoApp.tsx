// The demo: the app shell with sections as Jaeger Agent has them, and a page for every part of the kit.
// With ?window=<key> in the address it is an extra window instead: the avatar alone, filling it.
import { useState } from 'react';
import { AppShell, Row, type ShellSection } from '../../app_shell/AppShell';
import '../controls.css';
import { GroupedList } from '../GroupedList';
import { Progress } from '../Stats';
import { Switch } from '../Switch';
import { windowKey } from '../nativeWindows';
import { CHATS, TASKS, type Chat } from './data';
import { ChatPage, type Views } from './pages/ChatPage';
import { LibraryPage } from './pages/LibraryPage';
import { OutputsPage } from './pages/OutputsPage';
import { PackDemoPage } from './pages/PackDemoPage';
import { RobotPage } from './pages/RobotPage';
import { AboutSettings, GeneralSettings, ModelSettings, ShortcutSettings, VoiceSettings } from './pages/SettingsPages';
import { FilesPage, TasksPage } from './pages/WorkPages';
import { REST, Stage, type Pose } from './stage/Stage';

const item = (id: string, label: string, icon: string, group?: string) => ({ id, label, icon, group });
const PAGES = ['chat', 'tasks', 'files', 'library', 'packdemo', 'robot', 'outputs', 'general', 'models', 'voice', 'keyboard', 'about'];

export function DemoApp() {
  const [page, setPage] = useState(() => (PAGES.includes(location.hash.slice(1)) ? location.hash.slice(1) : 'chat'));
  const [views, setViews] = useState<Views>({ stage: true, workspace: false, activity: false }), [tray, setTray] = useState(false), [speak, setSpeak] = useState(true);
  const [pose, setPose] = useState<Pose>(REST);
  const [chats, setChats] = useState<Chat[]>(CHATS), [tabs, setTabs] = useState(['c1', 'c2']), [current, setCurrent] = useState('c1');
  if (windowKey()) return <div className="demo-window"><Stage pose={pose} onPose={setPose} /></div>;

  const go = (id: string) => { setPage(id); location.hash = id; };
  const openChat = (id: string) => { if (!tabs.includes(id)) setTabs([...tabs, id]); setCurrent(id); go('chat'); };
  const newChat = () => { const chat = { id: `n${chats.length + 1}`, title: 'New chat', when: 'Now' }; setChats([chat, ...chats]); setTabs([...tabs, chat.id]); setCurrent(chat.id); go('chat'); };
  const closeTab = (id: string) => { const left = tabs.filter(t => t !== id); setTabs(left); if (id === current) setCurrent(left[Math.max(0, tabs.indexOf(id) - 1)]); };
  const removeChat = (id: string) => { if (chats.length < 2) return; const left = chats.filter(c => c.id !== id), open = tabs.filter(t => t !== id); setChats(left); setTabs(open.length ? open : [left[0].id]); if (id === current) setCurrent(open[0] ?? left[0].id); };
  const toggle = (view: keyof Views) => { go('chat'); setViews({ ...views, [view]: !views[view] }); };
  const running = TASKS.filter(t => t.status === 'Running');

  const sections: ShellSection[] = [
    { id: 'chat', title: 'Chat', icon: 'comment', items: [{ ...item('chat', 'Conversation', 'comment'), hidden: true }],
      panel: close => <>
        <Row item={{ id: 'new-chat', label: 'New chat', icon: 'edit', onSelect: () => { close(); newChat(); } }} />
        <GroupedList current={current} onSelect={id => { close(); openChat(id); }} onRemove={removeChat} removeLabel="Delete the chat"
          groups={[{ title: 'Pinned', rows: chats.filter(c => c.pinned).map(c => ({ id: c.id, title: c.title, trail: c.when })) }, { title: 'Recent', rows: chats.filter(c => !c.pinned).map(c => ({ id: c.id, title: c.title, trail: c.when })) }]} /></> },
    { id: 'space', title: 'Agent space', icon: 'folder', items: [item('tasks', 'Tasks', 'tasks'), item('files', 'Workspace', 'folder')] },
    { id: 'avatar', title: 'Avatar', icon: 'character', divider: true, items: [item('library', 'Avatar library', 'library'), item('packdemo', 'Pack demo', 'play')] },
    { id: 'robot', title: 'Robot', icon: 'hardware', items: [item('robot', 'This robot', 'hardware'), item('outputs', 'Outputs', 'display')] },
    { id: 'settings', title: 'Settings', icon: 'settings', bottom: true, searchable: true, items: [
      item('general', 'General', 'settings', 'App'), item('keyboard', 'Keyboard', 'window', 'App'), item('about', 'About', 'info', 'App'),
      item('models', 'Models', 'cpu', 'Agent'), item('voice', 'Voice', 'mic', 'Robot')] },
  ];
  return (
    <AppShell id="nexus-kit-demo" brand={{ name: 'Jaeger', suffix: 'Agent', mark: <b className="demo-mark">J</b> }} sections={sections} current={page} onSelect={go}
      menus={[
        { id: 'context', label: 'Context', icon: 'gauge', content: () => <>
          <div className="nx-pop-head">Context window</div>
          <div className="nx-pop-line"><span>12% of 8k used</span><Progress value={0.12} label="Context used" /></div>
          <div className="nx-pop-head">Helpers</div>
          {running.map(t => <div className="nx-pop-line" key={t.id}><span>{t.owner}</span><span>{Math.round(t.progress * 100)}%</span></div>)}</> },
        { id: 'agent', label: 'Jaeger', icon: 'character', dot: 'connected', content: () => <>
          <div className="nx-pop-head">Jaeger · sample-model-4b · ready</div>
          <div className="nx-pop-line"><span>Speak replies</span><Switch checked={speak} onChange={setSpeak} label="Speak replies" /></div>
          <div className="nx-pop-line"><span>Avatar speaking</span><Switch checked={pose.speaking} onChange={speaking => setPose({ ...pose, speaking })} label="Avatar speaking" /></div></> },
      ]}
      header={{ newLabel: 'New',
        newMenu: close => <>
          <Row item={{ id: 'new-chat-menu', label: 'New chat', icon: 'edit', onSelect: () => { newChat(); close(); } }} />
          <Row item={{ id: 'view-stage', label: 'Avatar', icon: 'character', pressed: views.stage, onSelect: () => toggle('stage') }} />
          <Row item={{ id: 'view-workspace', label: 'Workspace', icon: 'folder', pressed: views.workspace, onSelect: () => toggle('workspace') }} />
          <Row item={{ id: 'view-activity', label: 'Activity', icon: 'tasks', pressed: views.activity, onSelect: () => toggle('activity') }} /></>,
        bottom: { open: tray, onToggle: () => setTray(!tray), label: 'Bottom tray' },
        right: page === 'chat' ? { open: views.activity, onToggle: () => setViews({ ...views, activity: !views.activity }), label: 'Activity' } : undefined }}
      tray={tray ? <div className="demo-tray">The bottom tray: a pane under the page for whatever an app needs there (a log, a timeline, a terminal).</div> : undefined}>
      <h1 className="nk-sr">{page}</h1>
      <div className="nk-page">
        {page === 'chat' ? <ChatPage chats={chats} tabs={tabs} current={current} onSelect={setCurrent} onClose={closeTab} onNew={newChat} views={views} onViews={setViews} pose={pose} onPose={setPose} />
          : page === 'tasks' ? <TasksPage /> : page === 'files' ? <FilesPage /> : page === 'library' ? <LibraryPage /> : page === 'packdemo' ? <PackDemoPage pose={pose} onPose={setPose} />
          : page === 'robot' ? <RobotPage /> : page === 'outputs' ? <OutputsPage /> : page === 'general' ? <GeneralSettings /> : page === 'models' ? <ModelSettings />
          : page === 'voice' ? <VoiceSettings /> : page === 'keyboard' ? <ShortcutSettings /> : <AboutSettings />}
      </div>
    </AppShell>
  );
}
