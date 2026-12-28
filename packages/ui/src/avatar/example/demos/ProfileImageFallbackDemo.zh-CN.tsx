const labelStyle = {
  color: "var(--mp-sys-color-content-tertiary)",
  fontSize: "var(--mp-font-size-sm)",
};
export default function ProfileImageFallbackDemo() {
  return (
    <MpSpace align="flex-end" size={24} wrap>
      <MpSpace direction="column" align="center" size={8}>
        <MpAvatar
          lazy
          imageUrl="https://maple.show/vue/cat.jpg"
          loading="https://maple.show/vue/cat2.jpg"
          alt="懒加载与占位图"
          size={48}
        />
        <span style={labelStyle}>lazy + loading</span>
      </MpSpace>
      <MpSpace direction="column" align="center" size={8}>
        <MpAvatar
          imageUrl="data:image/png;base64,AA=="
          error="https://maple.show/vue/cat.jpg"
          alt="失败时回退到占位图"
          size={48}
        />
        <span style={labelStyle}>error 图片</span>
      </MpSpace>
      <MpSpace direction="column" align="center" size={8}>
        <MpAvatar
          imageUrl="data:image/png;base64,AA=="
          alt="失败插槽"
          size={48}
          errorContent={<>NA</>}
        />
        <span style={labelStyle}>error 插槽</span>
      </MpSpace>
    </MpSpace>
  );
}
