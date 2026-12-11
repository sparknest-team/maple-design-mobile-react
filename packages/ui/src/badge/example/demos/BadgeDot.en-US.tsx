export default function BadgeDot() {
  return (
    <MpSpace wrap size={24}>
      <MpBadge dot content={1}>
        <span
          style={{
            display: "inline-block",
            padding: "12px",
            border: "1px solid currentColor",
            borderRadius: "4px",
          }}
        >
          Inbox
        </span>
      </MpBadge>
      <MpBadge dot content={1} offsetX={6} offsetY={-2}>
        <MpLink href="#" onClick={(event) => event.preventDefault()}>
          Messages
        </MpLink>
      </MpBadge>
    </MpSpace>
  );
}
