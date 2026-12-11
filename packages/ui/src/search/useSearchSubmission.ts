import { useRef, useState } from "react";
import { useLayoutEffect } from "../_utils/use-layout-effect";

interface SearchSession {
  events: Event[];
  scheduled: boolean;
}

export function useSearchSubmission(publish: ((event: Event) => void) | undefined) {
  const session = useRef<SearchSession | null>(null);
  const latest = useRef(publish);
  const [, commitRequest] = useState(0);
  const enabled = publish !== undefined;

  useLayoutEffect(() => {
    if (!enabled) return;
    session.current = {events: [], scheduled: false};
    return () => { session.current = null; };
  }, [enabled]);

  useLayoutEffect(() => {
    latest.current = publish;
    const current = session.current;
    if (!current?.events.length || current.scheduled) return;
    current.scheduled = true;
    // Wait until the commit and all layout effects have finished before calling consumers.
    queueMicrotask(() => {
      if (session.current !== current) return;
      current.scheduled = false;
      for (const event of current.events.splice(0)) {
        if (session.current !== current || !latest.current) break;
        latest.current(event);
      }
    });
  });

  return {
    submit(event: Event) {
      const current = session.current;
      if (!current) return;
      current.events.push(event);
      commitRequest(revision => revision + 1);
    },
    cancelPending() {
      if (session.current) session.current = { events: [], scheduled: false };
    },
  };
}
