const fits = ["fill", "contain", "cover", "none", "scale-down"] as const;

export default function Fit() {
  return (
    <MpSpace size={16} wrap>
      {fits.map((fit) => (
        <MpSpace key={fit} direction="column" align="center" size={8}>
          <MpImage
            width="120"
            height="120"
            objectFit={fit}
            previewDisabled
            src="https://maple.show/vue/cat.jpg"
            alt="Cat"
          />
          <span style={{ color: "var(--mp-sys-color-content-tertiary)", fontSize: 12 }}>
            {fit}
          </span>
        </MpSpace>
      ))}
    </MpSpace>
  );
}
