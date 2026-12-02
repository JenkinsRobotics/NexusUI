// Tabs over panes: the conversation with its composer, and beside it a stage with a floating bar and an activity list.
import { useState } from 'react';
import { Icon } from '../../../app_shell/AppShell';
import { Composer, ComposerIcon } from '../../Composer';
import { FloatBar, FloatButton, FloatPop } from '../../FloatBar';
import { Panes } from '../../Panes';
import { Tabs, type Tab } from '../../Tabs';
import { CHATS, REPLY } from '../data';

type Message = { mine: boolean; text: string };
export type Views = { stage: boolean; activity: boolean };

export function ChatPage({ views, onViews }: { views: Views; onViews: (v: Views) => void }) {
  const [tabs, setTabs] = useState<Tab[]>(CHATS.slice(0, 2)), [current, setCurrent] = useState(CHATS[0].id);
  const [logs, setLogs] = useState<Record<string, Message[]>>({ c1: [{ mine: true, text: 'hi' }, { mine: false, text: 'Hello! How can I help you today?' }] });
  const [draft, setDraft] = useState(''), [voice, setVoice] = useState(false), [pop, setPop] = useState(false), [count, setCount] = useState(tabs.length);
  const send = () => { setLogs({ ...logs, [current]: [...(logs[current] ?? []), { mine: true, text: draft.trim() }, { mine: false, text: REPLY }] }); setDraft(''); };
  const close = (id: string) => { const left = tabs.filter(t => t.id !== id); setTabs(left); if (id === current) setCurrent(left[Math.max(0, tabs.findIndex(t => t.id === id) - 1)].id); };
  const add = () => { const tab = { id: `n${count + 1}`, title: 'New chat' }; setCount(count + 1); setTabs([...tabs, tab]); setCurrent(tab.id); };
  const messages = logs[current] ?? [];
  return (
    <div className="demo-chat">
      <Tabs tabs={tabs} current={current} onSelect={setCurrent} onClose={close} onNew={add} label="Open chats" newLabel="New chat" />
      <Panes id="demo-chat" panes={[
        { id: 'chat', title: 'Conversation', content: (
          <div className="demo-conversation">
            <div className="demo-messages" aria-label="Messages">
              {messages.length ? messages.map((m, i) => <p key={i} className={m.mine ? 'mine' : undefined}>{m.text}</p>) : <p className="nk-dim">Your robot, ready when you are.</p>}
            </div>
            <Composer value={draft} onChange={setDraft} onSend={send} placeholder="Message Jaeger…"
              left={<><ComposerIcon icon="plus" label="Add to the message" /><button type="button" className="nk-composer-text" data-strong="">Full access</button></>}
              right={<><button type="button" className="nk-composer-text">sample-model</button><ComposerIcon icon="audio" label="Speak replies" pressed /><ComposerIcon icon="mic" label="Dictate" /></>}
              idle={<button type="button" className="nk-composer-round" aria-label="Voice mode" aria-pressed={voice} onClick={() => setVoice(!voice)}><Icon name="waveform" /></button>} />
          </div>) },
        ...(views.stage ? [{ id: 'stage', title: 'Stage', content: (
          <div className="demo-stage"><Icon name="face" />
            <FloatBar label="Stage controls">
              <FloatButton icon="window" label="Pop out" />
              <FloatButton icon="frame" label="Framing" expanded={pop} onClick={() => setPop(!pop)} />
              <FloatButton icon="settings" label="Settings" />
              <FloatButton icon="close" label="Close the stage" onClick={() => onViews({ ...views, stage: false })} />
              {pop ? <FloatPop label="Framing"><div className="nk-chips">{['Front', 'Three-quarter', 'Side', 'Back'].map(n => <button type="button" key={n}>{n}</button>)}</div></FloatPop> : null}
            </FloatBar>
          </div>) }] : []),
        ...(views.activity ? [{ id: 'activity', title: 'Activity', content: (
          <div className="demo-activity"><h3>Activity</h3><ul>{messages.filter(m => m.mine).map((m, i) => <li key={i}>{m.text}<br /><small className="nk-dim">Finished</small></li>)}</ul></div>) }] : []),
      ]} />
    </div>
  );
}
