const labelStyle = {
  color: "var(--mp-color-text-3)",
  fontSize: "var(--mp-font-size-sm)",
};
export default function AvatarImageSources() {
  return (
    <MpSpace align="center" size={16} wrap>
      <MpSpace direction="column" align="center" size={8}>
        <MpAvatar imageUrl="https://maple.show/vue/cat.jpg" alt="A cat" />
        <span style={labelStyle}>image-url</span>
      </MpSpace>
      <MpSpace direction="column" align="center" size={8}>
        <MpAvatar
          imageUrl="https://maple.show/vue/cat2.jpg"
          alt="A cat"
          size={48}
          shape="square"
        />
        <span style={labelStyle}>Square image</span>
      </MpSpace>
      <MpSpace direction="column" align="center" size={8}>
        <MpAvatar size={48}>
          <img src="https://maple.show/vue/cat.jpg" alt="Default slot image" />
        </MpAvatar>
        <span style={labelStyle}>Custom content img</span>
      </MpSpace>
    </MpSpace>
  );
}
