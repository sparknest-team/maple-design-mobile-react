const inbox = (
  <span style={{ display: "inline-block", padding: 12, border: "1px solid currentColor", borderRadius: 4 }}>Inbox</span>
);

export default function BadgeCustom() {
  return (
    <MpSpace wrap size={24}>
      <MpBadge content="NEW">
        {inbox}
      </MpBadge>
      <MpBadge content="HOT" mode="inline" inlinePosition="start">
        {inbox}
      </MpBadge>
      <MpBadge content="HOT" mode="inline" inlinePosition="end">
        {inbox}
      </MpBadge>
    </MpSpace>
  );
}
