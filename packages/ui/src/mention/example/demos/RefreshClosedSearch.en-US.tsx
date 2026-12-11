import { useCallback, useRef, useState } from "react";
import type { MentionInstance } from "@maple-design/ui-react/mention";

const teammates = ["Alice", "Ben"];

export default function RefreshClosedSearch() {
  const field = useRef<MentionInstance>(null);
  const [request, setRequest] = useState({ query: "", count: 0 });
  const search = useCallback((query: string) => {
    setRequest(previous => ({ query, count: previous.count + 1 }));
    return teammates.filter(teammate => teammate.toLowerCase().includes(query.toLowerCase()));
  }, []);

  return (
    <MpSpace direction="column" size={12}>
      <MpMention ref={field} editMode="direct" aria-label="Find a teammate" placeholder="Type @al"
        options={search} minSearchLength={1} />
      <MpButton variant="outline" onClick={() => void field.current?.refresh()}>Retry search</MpButton>
      <p role="status" style={{ margin: 0 }}>{request.query || "No search yet"} · Requests {request.count}</p>
    </MpSpace>
  );
}
