import { useCallback, useRef, useState } from "react";
import type { AutoCompleteInstance } from "@maple-design/ui-react/auto-complete";

const teammates = ["Alice", "Ben"];

export default function RefreshPendingSearch() {
  const field = useRef<AutoCompleteInstance>(null);
  const [request, setRequest] = useState({query: "", count: 0});
  const search = useCallback((query: string) => {
    setRequest(previous => ({query, count: previous.count + 1}));
    return teammates.filter(teammate => teammate.toLowerCase().includes(query.toLowerCase()));
  }, []);

  return <div>
    <MpAutoComplete ref={field} editMode="direct" aria-label="Find a teammate" placeholder="Type al"
      options={search} searchDelay={3000} />
    <button type="button" onClick={() => void field.current?.refresh()}>Retry search</button>
    <p role="status">{request.query || "No search yet"} · Requests {request.count}</p>
  </div>;
}
