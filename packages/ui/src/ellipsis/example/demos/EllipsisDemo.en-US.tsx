export default function EllipsisDemo() {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        gap: 12,
      }}
    >
      <MpEllipsis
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
      <p style={{ margin: 0 }}>
        Click the text, or focus it and press Enter / Space.
      </p>
    </div>
  );
}
