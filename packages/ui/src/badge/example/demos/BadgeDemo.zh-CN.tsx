const inbox = (
  <span style={{ display: "inline-block", padding: 12, border: "1px solid currentColor", borderRadius: 4 }}>Inbox</span>
);

export default function BadgeDemo() {
  return (
    <MpSpace wrap size={24}>
      <MpBadge content={0}>
        {inbox}
      </MpBadge>
      <MpBadge content={0} showZero>
        {inbox}
      </MpBadge>
      <MpBadge content={100} max={10}>
        {inbox}
      </MpBadge>
      <MpBadge content={100}>
        {inbox}
      </MpBadge>
      <MpBadge content={1000} max={999}>
        {inbox}
      </MpBadge>
    </MpSpace>
  );
}
