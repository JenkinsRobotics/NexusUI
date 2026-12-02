// A conversation: what the person said as bubbles on the right, what the app answered as plain text on the left,
// each with a quiet row of actions under it. The list scrolls at its container's edge and keeps its messages in a
// middle column. `children` of a Message can be anything: text, a table, a picture.
import { useEffect, useRef, type ReactNode } from 'react';
import { Icon } from '../app_shell/AppShell';
import './messages.css';

export function Messages({ label = 'Messages', empty, children }: { label?: string; empty?: ReactNode; children?: ReactNode }) {
  const list = useRef<HTMLDivElement>(null);
  useEffect(() => { list.current?.scrollTo({ top: list.current.scrollHeight }); });   // the newest message is in view
  const none = !children || (Array.isArray(children) && children.length === 0);
  return <div className="nk-messages" ref={list} aria-label={label}>{none ? <div className="nk-messages-empty">{empty}</div> : children}</div>;
}

export type MessageAction = { icon: string; label: string; onClick?: () => void };
export function Message({ mine, actions, note, children }: { mine?: boolean; actions?: MessageAction[]; note?: string; children: ReactNode }) {
  return (
    <div className={mine ? 'nk-message mine' : 'nk-message'}>
      <div className="nk-message-body">{children}</div>
      {actions?.length || note ? <div className="nk-message-actions">
        {actions?.map(a => <button type="button" key={a.label} onClick={a.onClick}><Icon name={a.icon} />{a.label}</button>)}
        {note ? <small>{note}</small> : null}
      </div> : null}
    </div>
  );
}

/** Steps the app took for an answer, folded away above it. */
export function MessageSteps({ summary, steps }: { summary: string; steps: string[] }) {
  return <details className="nk-message-steps"><summary>{summary}</summary><ol>{steps.map(s => <li key={s}>{s}</li>)}</ol></details>;
}
