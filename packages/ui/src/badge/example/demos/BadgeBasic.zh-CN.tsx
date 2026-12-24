const inbox = (
  <span style={{ display: "inline-block", padding: 12, border: "1px solid currentColor", borderRadius: 4 }}>收件箱</span>
);

export default function BadgeBasic() {
  return (
    <MpSpace wrap size={24}>
      <MpBadge content={9}>
        {inbox}
      </MpBadge>
      <MpBadge content={9} dot>
        {inbox}
      </MpBadge>
      <MpBadge badgeContent={<span aria-label="新动态">!</span>}>
        {inbox}
      </MpBadge>
    </MpSpace>
  );
}
