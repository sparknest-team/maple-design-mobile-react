const positions = ["start", "end"] as const;

export default function BadgeInline() {
  return (
    <MpSpace direction="column" size={16}>
      <MpSpace wrap>
        <MpBadge content={1000} />
        <MpBadge content={1000} dot />
      </MpSpace>
      {positions.map((position) => (
        <MpSpace key={position} wrap>
          <MpBadge
            mode="inline"
            inlinePosition={position}
            content={9}
            description="Messages"
          />
          <MpBadge
            mode="inline"
            inlinePosition={position}
            dot
            content={9}
            description="Messages"
          />
        </MpSpace>
      ))}
    </MpSpace>
  );
}
