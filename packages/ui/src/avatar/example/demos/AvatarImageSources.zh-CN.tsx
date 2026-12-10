const labelStyle = {
  color: "var(--mp-color-text-3)",
  fontSize: "var(--mp-font-size-sm)",
};
export default function AvatarImageSources() {
  return (
    <MpSpace align="center" size={16} wrap>
      <MpSpace direction="column" align="center" size={8}>
        <MpAvatar imageUrl="https://maple.show/vue/cat.jpg" alt="一只猫" />
        <span style={labelStyle}>image-url</span>
      </MpSpace>
      <MpSpace direction="column" align="center" size={8}>
        <MpAvatar
          imageUrl="https://maple.show/vue/cat2.jpg"
          alt="一只猫"
          size={48}
          shape="square"
        />
        <span style={labelStyle}>方形图片</span>
      </MpSpace>
      <MpSpace direction="column" align="center" size={8}>
        <MpAvatar size={48}>
          <img src="https://maple.show/vue/cat.jpg" alt="默认插槽中的图片" />
        </MpAvatar>
        <span style={labelStyle}>默认插槽 img</span>
      </MpSpace>
    </MpSpace>
  );
}
