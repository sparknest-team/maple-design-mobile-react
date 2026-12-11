import { useState } from "react";
export default function EllipsisControlled() {
  const [expanded, setExpanded] = useState(false);
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        gap: 12,
      }}
    >
      <MpButton onClick={() => setExpanded((current) => !current)}>
        Toggle externally: {String(expanded)}
      </MpButton>
      <MpEllipsis
        expand={expanded}
        onExpandChange={setExpanded}
        style={{ width: 240, maxWidth: "100%" }}
        lineClamp={2}
        expandTrigger="click"
        tooltip={false}
      >
        This is a long description demonstrating text truncation inside a
        constrained container. Activate the text with a pointer or keyboard to
        expand it, and activate it again to collapse. Text follows the available
        container width.
      </MpEllipsis>
    </div>
  );
}
