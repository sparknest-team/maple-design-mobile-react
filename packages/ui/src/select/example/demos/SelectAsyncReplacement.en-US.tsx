import { useCallback, useState, useSyncExternalStore } from "react";
import type { SelectOptionsLoader } from "@maple-design/ui-react/select";
import { enUS } from "@maple-design/ui-react/locale";

interface Request {
  name: string;
  signal: AbortSignal;
  complete: () => void;
}

function RequestStatus({ signal }: { signal: AbortSignal }) {
  const subscribe = useCallback((notify: () => void) => {
    signal.addEventListener("abort", notify);
    return () => signal.removeEventListener("abort", notify);
  }, [signal]);
  const cancelled = useSyncExternalStore(subscribe, () => signal.aborted, () => false);
  return cancelled ? "Cancelled" : "Pending";
}

const empty = [] as const;

export default function SelectAsyncReplacement() {
  const [source, setSource] = useState<"north" | "south" | "empty">("north");
  const [requests, setRequests] = useState<Request[]>([]);
  const north = useCallback<SelectOptionsLoader>((_, { signal }) => new Promise(resolve => {
    setRequests(current => [...current.filter(item => item.name !== "North catalog"), { name: "North catalog", signal, complete: () => resolve([{ value: "north", label: "North relay" }]) }]);
  }), []);
  const south = useCallback<SelectOptionsLoader>((_, { signal }) => new Promise(resolve => {
    setRequests(current => [...current.filter(item => item.name !== "South catalog"), { name: "South catalog", signal, complete: () => resolve([{ value: "south", label: "South relay" }]) }]);
  }), []);

  return <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
    <div style={{ display: "grid", gap: 8, maxWidth: 420 }}>
      <MpRadio.Group
        variant="enclosed"
        size="sm"
        aria-label="Option source"
        value={source}
        options={[
          { label: "North catalog", value: "north" },
          { label: "South catalog", value: "south" },
          { label: "Empty array", value: "empty" },
        ]}
        onValueChange={next => {
          if (next === "north" || next === "south" || next === "empty") setSource(next);
        }}
      />
      <MpSelect editMode="direct" aria-label="Replace option source" placeholder="Choose a relay"
        options={source === "north" ? north : source === "south" ? south : empty} />
      <div>
        {requests.map(request => <p key={request.name}>
          {request.name} · <RequestStatus signal={request.signal} />{" "}
          <MpButton size="xs" onClick={() => {
            request.complete();
            setRequests(current => current.filter(item => item !== request));
          }}>{"Resolve" + " " + request.name}</MpButton>
        </p>)}
      </div>
    </div>
  </MpLocaleProvider>;
}
