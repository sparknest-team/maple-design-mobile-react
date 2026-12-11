import { semanticStatuses } from "@maple-design/ui-react";

export default function ButtonExample() {
  return <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
    {semanticStatuses.map(status => <MpButton key={status} status={status}>{status}</MpButton>)}
  </div>;
}
