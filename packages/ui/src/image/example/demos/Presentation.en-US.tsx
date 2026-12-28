export default function Presentation() {
  return (
    <MpSpace size={16} wrap>
      <MpSpace direction="column" align="center" size={8}>
        <MpImage
          width="160"
          height="100"
          objectFit="cover"
          objectPosition="left top"
          previewDisabled
          src="https://maple.show/vue/cat.jpg"
          alt="Cat"
        />
        <span style={{ color: "var(--mp-sys-color-content-tertiary)", fontSize: 12 }}>
          160×100 · left top
        </span>
      </MpSpace>
      <MpSpace direction="column" align="center" size={8}>
        <MpImage
          width="100"
          height="100"
          objectFit="cover"
          radius={12}
          previewDisabled
          src="https://maple.show/vue/cat.jpg"
          alt="Cat"
        />
        <span style={{ color: "var(--mp-sys-color-content-tertiary)", fontSize: 12 }}>
          radius 12
        </span>
      </MpSpace>
      <MpSpace direction="column" align="center" size={8}>
        <MpImage
          width="100"
          height="100"
          objectFit="cover"
          radius="50%"
          previewDisabled
          src="https://maple.show/vue/cat.jpg"
          alt="Cat"
        />
        <span style={{ color: "var(--mp-sys-color-content-tertiary)", fontSize: 12 }}>
          radius 50%
        </span>
      </MpSpace>
    </MpSpace>
  );
}
