"use client";
import { useRef, useState } from "react";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { notifyService } from "../_utils/notify-service";
import { Button } from "../button";
import { useI18n } from "../locale-provider/LocaleProvider";
import type { PeopleSelectOption, PeopleSelectProps } from "./props";

type PersonProps = Pick<PeopleSelectProps, "showAvatar" | "showPhone" | "showChat" | "call" | "chat" | "onActionError" | "renderActions" | "disabled">;
export function Person({ person, showAvatar, showPhone, showChat, call, chat, disabled, renderActions, onActionError }: PersonProps & { person: PeopleSelectOption }) {
  const { t } = useI18n();
  const active = useRef(new Set<string>());
  const [pending, setPending] = useState<ReadonlySet<string>>(() => new Set());
  const errorHandler = useRef(onActionError);
  useLayoutEffect(() => {
    errorHandler.current = onActionError;
    return () => { errorHandler.current = undefined; };
  }, [onActionError]);
  const blocked = !!(disabled || person.disabled || !person.value);
  const custom = renderActions?.({ person, disabled: blocked });
  async function run(name: "call" | "chat", owner: Document) {
    const action = name === "call" ? call : chat;
    if (!action || blocked || active.current.has(name)) return;
    active.current.add(name);
    setPending(new Set(active.current));
    try { await action(person); }
    catch (error) { notifyService(owner, errorHandler.current, error, name); }
    finally { active.current.delete(name); setPending(new Set(active.current)); }
  }
  return <span className="mp-people-select-person">
    {showAvatar && person.avatar && <img key={person.avatar} src={person.avatar} alt="" className="mp-people-select-person__avatar"
      onError={e => { e.currentTarget.hidden = true; }} />}
    <span className="mp-people-select-person__name">{person.label}</span>
    {(custom != null || showPhone || showChat) && <span className="mp-people-select-person__actions"
      onClick={e => e.stopPropagation()} onPointerDown={e => e.stopPropagation()}>
      {custom ?? (["call", "chat"] as const).map(name => (name === "call" ? showPhone : showChat) &&
        <Button key={name} size="xs" variant="text" disabled={blocked || !(name === "call" ? call : chat)}
          loading={pending.has(name)} aria-label={t(name === "call" ? "peopleSelect.call" : "peopleSelect.chat")} onClick={event => void run(name,event.currentTarget.ownerDocument)}>
          <svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor"
            strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true">
            {name === "call"
              ? <path d="M5 3h4l2 5-3 2a15 15 0 0 0 6 6l2-3 5 2v4a2 2 0 0 1-2 2C10 21 3 14 3 5a2 2 0 0 1 2-2Z" />
              : <><path d="M4 3h16v13H9l-5 5V3Z" /><path d="M8 8h8M8 12h5" /></>}
          </svg>
        </Button>)}
    </span>}
  </span>;
}
