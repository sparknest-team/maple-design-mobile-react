const fits = ["fill", "contain", "cover", "none", "scale-down"] as const;
const labelStyle = {
  color: "var(--mp-sys-color-content-tertiary)",
  fontSize: "var(--mp-font-size-sm)",
};
export default function AvatarObjectFit() {
  return (
    <MpSpace align="flex-end" size={24} wrap>
      {fits.map((fit) => (
        <MpSpace key={fit} direction="column" align="center" size={8}>
          <MpAvatar
            imageUrl="https://maple.show/vue/cat.jpg"
            alt={fit}
            objectFit={fit}
            size={56}
          />
          <span style={labelStyle}>{fit}</span>
        </MpSpace>
      ))}
    </MpSpace>
  );
}
