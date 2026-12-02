// The demo: the app shell with sections as Jaeger Agent has them, and a page for every part of the kit.
import { useState } from 'react';
import { AppShell, Row, type ShellSection } from '../../app_shell/AppShell';
import '../controls.css';
import { Switch } from '../Switch';
import { CHATS } from './data';
import { ChatPage, type Views } from './pages/ChatPage';
import { LibraryPage } from './pages/LibraryPage';
import { OutputsPage } from './pages/OutputsPage';
import { AboutSettings, GeneralSettings, VoiceSettings } from './pages/SettingsPages';

const item = (id: string, label: string, icon: string, group?: string) => ({ id, label, icon, group });
const PAGES = ['chat', 'library', 'outputs', 'general', 'voice', 'about'];

export function DemoApp() {
  const [page, setPage] = useState(() => (PAGES.includes(location.hash.slice(1)) ? location.hash.slice(1) : 'chat'));
  const [views, setViews] = useState<Views>({ stage: false, activity: false }), [tray, setTray] = useState(false), [speak, setSpeak] = useState(true);
  const go = (id: string) => { setPage(id); location.hash = id; };
  const sections: ShellSection[] = [
    { id: 'chat', title: 'Chat', icon: 'comment', items: [{ ...item('chat', 'Conversation', 'comment'), hidden: true }],
      panel: () => <div className="demo-history">{CHATS.map((c, i) => <button type="button" key={c.id} aria-current={i === 0 ? 'true' : undefined}>{c.title}<small>{c.when}</small></button>)}</div> },
    { id: 'avatar', title: 'Avatar', icon: 'character', items: [item('library', 'Avatar library', 'library')] },
    { id: 'robot', title: 'Robot', icon: 'hardware', divider: true, items: [item('outputs', 'Outputs', 'display')] },
    { id: 'settings', title: 'Settings', icon: 'settings', bottom: true, searchable: true, items: [item('general', 'General', 'settings', 'App'), item('about', 'About', 'info', 'App'), item('voice', 'Voice', 'mic', 'Robot')] },
  ];
  return (
    <AppShell id="nexus-kit-demo" brand={{ name: 'Jaeger', suffix: 'Agent', mark: <b className="demo-mark">J</b> }} sections={sections} current={page} onSelect={go}
      menus={[
        { id: 'context', label: 'Context', icon: 'gauge', content: () => <div className="nx-pop-head">Context window: 12% used</div> },
        { id: 'agent', label: 'Jaeger', icon: 'character', dot: 'connected', content: () => <>
          <div className="nx-pop-head">Jaeger · sample-model · ready</div>
          <div className="nx-pop-line"><span>Speak replies</span><Switch checked={speak} onChange={setSpeak} label="Speak replies" /></div></> },
      ]}
      header={{ newLabel: 'New',
        newMenu: close => <>
          <Row item={{ id: 'view-stage', label: 'Stage', icon: 'character', pressed: views.stage, onSelect: () => { go('chat'); setViews({ ...views, stage: !views.stage }); close(); } }} />
          <Row item={{ id: 'view-activity', label: 'Activity', icon: 'tasks', pressed: views.activity, onSelect: () => { go('chat'); setViews({ ...views, activity: !views.activity }); close(); } }} /></>,
        bottom: { open: tray, onToggle: () => setTray(!tray), label: 'Bottom tray' },
        right: page === 'chat' ? { open: views.activity, onToggle: () => setViews({ ...views, activity: !views.activity }), label: 'Activity' } : undefined }}
      tray={tray ? <div className="demo-tray">The bottom tray: a pane under the page for whatever an app needs there.</div> : undefined}>
      <h1 className="nk-sr">{page}</h1>
      <div className="nk-page">
        {page === 'chat' ? <ChatPage views={views} onViews={setViews} /> : page === 'library' ? <LibraryPage /> : page === 'outputs' ? <OutputsPage />
          : page === 'general' ? <GeneralSettings /> : page === 'voice' ? <VoiceSettings /> : <AboutSettings />}
      </div>
    </AppShell>
  );
}
