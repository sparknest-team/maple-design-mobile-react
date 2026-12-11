import { useState } from "react";

export default function SectionLine() {
  const [expanded, setExpanded] = useState(false);

  return (
    <MpSection
      title="Release history"
      extra={
        <MpButton aria-expanded={expanded} onClick={() => setExpanded(value => !value)}>
          {expanded ? "Show latest" : "Show all"}
        </MpButton>
      }
    >
      <ul>
        <li>v1.2 · Added project export</li>
        {expanded && <li>v1.1 · Added member management</li>}
      </ul>
    </MpSection>
  );
}
