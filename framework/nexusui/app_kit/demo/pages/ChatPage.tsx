// The chat window: tabs over panes. The conversation with its composer; beside it, as asked for from the header's
// + menu, the avatar on its stage, the workspace's files and the activity.
import { useState } from 'react';
import { Icon } from '../../../app_shell/AppShell';
import { Composer, ComposerIcon } from '../../Composer';
import { Message, Messages, MessageSteps } from '../../Messages';
import { Panes } from '../../Panes';
import { Pill } from '../../Stats';
import { Tabs, type Tab } from '../../Tabs';
import { FILES, REPLY, TASKS, type Chat } from '../data';
import { Stage, type Pose } from '../stage/Stage';

type Said = { mine: boolean; text: string; rich?: 'table' };
export type Views = { stage: boolean; workspace: boolean; activity: boolean };
const START: Record<string, Said[]> = {
  c1: [{ mine: true, text: 'hi' }, { mine: false, text: 'Hello! How can I help you today?' }, { mine: true, text: 'How did the calibration go?' }, { mine: false, text: 'Both axes are within 1% of nominal:', rich: 'table' }],
  c2: [{ mine: true, text: 'Start a packing list for Friday.' }, { mine: false, text: 'I queued that for Helper 2. It is in Tasks.' }],
};

export function ChatPage({ chats, tabs, current, onSelect, onClose, onNew, views, onViews, pose, onPose }: {
  chats: Chat[]; tabs: string[]; current: string; onSelect: (id: string) => void; onClose: (id: string) => void; onNew: () => void;
  views: Views; onViews: (v: Views) => void; pose: Pose; onPose: (p: Pose) => void;
}) {
  const [logs, setLogs] = useState(START), [draft, setDraft] = useState(''), [voice, setVoice] = useState(false), [access, setAccess] = useState(true);
  const said = logs[current] ?? [];
  const send = () => { setLogs({ ...logs, [current]: [...said, { mine: true, text: draft.trim() }, { mine: false, text: REPLY }] }); setDraft(''); };
  const open: Tab[] = tabs.map(id => ({ id, title: chats.find(c => c.id === id)?.title ?? 'New chat' }));
  return (
    <div className="demo-chat">
      <Tabs tabs={open} current={current} onSelect={onSelect} onClose={onClose} onNew={onNew} label="Open chats" newLabel="New chat" />
      <Panes id="demo-chat" panes={[
        { id: 'chat', title: 'Conversation', content: (
          <div className="demo-conversation">
            <Messages empty={<><h2>Your robot, ready when you are.</h2><p>Ask something, or open the avatar from the + in the header.</p></>}>
              {said.map((m, i) => (
                <Message key={i} mine={m.mine} note={m.mine ? undefined : 'sample-model'}
                  actions={m.mine ? [{ icon: 'copy', label: 'Copy' }, { icon: 'edit', label: 'Edit' }] : [{ icon: 'copy', label: 'Copy' }, { icon: 'audio', label: 'Read', onClick: () => onPose({ ...pose, speaking: !pose.speaking }) }]}>
                  {m.rich ? <MessageSteps summary="Activity · 2 steps" steps={['Read calibration-summary.md', 'Compared with the nominal values']} /> : null}
                  <p>{m.text}</p>
                  {m.rich ? <table><thead><tr><th>Axis</th><th>Centre</th><th>Off nominal</th></tr></thead><tbody><tr><td>Pan</td><td>1502 µs</td><td>0.1%</td></tr><tr><td>Tilt</td><td>1488 µs</td><td>0.8%</td></tr></tbody></table> : null}
                </Message>))}
            </Messages>
            <Composer value={draft} onChange={setDraft} onSend={send} placeholder="Message Jaeger…"
              left={<><ComposerIcon icon="plus" label="Add to the message" /><button type="button" className="nk-composer-text" data-strong={access ? '' : undefined} onClick={() => setAccess(!access)}>{access ? 'Full access' : 'Read only'}</button></>}
              right={<><button type="button" className="nk-composer-text">sample-model-4b</button><ComposerIcon icon="audio" label="Speak replies" pressed /><ComposerIcon icon="mic" label="Dictate" /></>}
              idle={<button type="button" className="nk-composer-round" aria-label="Voice mode" aria-pressed={voice} onClick={() => setVoice(!voice)}><Icon name="waveform" /></button>} />
          </div>) },
        ...(views.stage ? [{ id: 'stage', title: 'Avatar', content: <Stage pose={pose} onPose={onPose} onClose={() => onViews({ ...views, stage: false })} /> }] : []),
        ...(views.workspace ? [{ id: 'workspace', title: 'Workspace', content: (
          <div className="demo-side"><h3 className="nk-section-title">Workspace files</h3>
            <table className="demo-table"><tbody>{FILES.map(f => <tr key={f.id}><td><Icon name="file" /> {f.name}</td><td>{f.size}</td><td>{f.changed}</td></tr>)}</tbody></table>
          </div>) }] : []),
        ...(views.activity ? [{ id: 'activity', title: 'Activity', content: (
          <div className="demo-side"><h3 className="nk-section-title">Activity</h3>
            <ul className="demo-activity">{TASKS.map(t => <li key={t.id}><span>{t.name}</span><Pill tone={t.status === 'Done' ? 'ok' : t.status === 'Failed' ? 'error' : t.status === 'Running' ? 'busy' : undefined}>{t.status}</Pill></li>)}</ul>
          </div>) }] : []),
      ]} />
    </div>
  );
}
