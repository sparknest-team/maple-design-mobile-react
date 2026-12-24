import { useCallback, useEffect, useRef, useState } from "react";
import type { MentionOptions } from "@maple-design/ui-react/mention";

export default function MentionManualLoading() {
  const [loading, setLoading] = useState(true);
  const [pending, setPending] = useState(0);
  const [status, setStatus] = useState("Waiting for data");
  const requestsRef = useRef<Set<(failed?: boolean) => void>>(new Set());

  const settle = useCallback((failed = false) => {
    setStatus(failed ? "Failed; type to retry" : "Data received");
    [...requestsRef.current].forEach((finish) => finish(failed));
  }, []);

  useEffect(() => () => settle(), [settle]);

  const load: MentionOptions = useCallback(
    (query, { signal }) =>
      new Promise((resolve, reject) => {
        const finish = (failed = false) => {
          requestsRef.current.delete(finish);
          setPending(requestsRef.current.size);
          signal.removeEventListener("abort", cancel);
          if (failed) {
            reject(new Error("Candidate request failed"));
          } else {
            resolve(
              ["Alice", "Bob"].filter((name) =>
                name.toLowerCase().includes(query.toLowerCase()),
              ),
            );
          }
        };
        const cancel = () => finish();
        requestsRef.current.add(finish);
        setPending(requestsRef.current.size);
        signal.addEventListener("abort", cancel, { once: true });
      }),
    [],
  );

  return (
    <MpSpace direction="column" style={{ width: "100%" }} size={16}>
      <h4>Manual loading</h4>
      <MpSwitch
        value={loading}
        aria-label="Manual loading"
        onValueChange={(next) => setLoading(next === true)}
      />
      <MpMention
        editMode="direct"
        loading={loading}
        options={["Alice", "Bob"]}
        placeholder="Type @ to mention someone"
        aria-label="Type @ to mention someone"
      />
      <MpMention
        editMode="direct"
        type="textarea"
        loading={loading}
        options={["Alice", "Bob"]}
        placeholder="Type @ in this multiline field"
        aria-label="Type @ in this multiline field"
      />
      <p>
        loading controls the display. Both inputs remain editable. Loading does
        not disable editing or await notification handlers.
      </p>
      <h4>Remote candidates</h4>
      <MpMention
        editMode="direct"
        options={load}
        placeholder="Type @a to request candidates"
        aria-label="Type @a to request candidates"
        onLoadError={() => {}}
      />
      <MpSpace>
        <MpButton disabled={!pending} onClick={() => settle()}>
          Resolve
        </MpButton>
        <MpButton disabled={!pending} onClick={() => settle(true)}>
          Reject
        </MpButton>
      </MpSpace>
      <p role="status">
        {pending ? "Pending; editing remains available" : status}
      </p>
    </MpSpace>
  );
}
