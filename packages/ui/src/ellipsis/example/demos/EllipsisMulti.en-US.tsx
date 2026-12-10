export default function EllipsisMulti() {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        gap: 12,
      }}
    >
      <MpEllipsis style={{ width: 240, maxWidth: "100%" }} lineClamp={2}>
        This is a long description demonstrating text truncation inside a
        constrained container. Activate the text with a pointer or keyboard to
        expand it, and activate it again to collapse. Text follows the available
        container width.
      </MpEllipsis>
    </div>
  );
}
