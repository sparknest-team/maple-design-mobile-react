export default function RippleInline() {
  return (
    <MpSpace size={16} wrap>
      <MpImage
        width="120"
        height="120"
        objectFit="cover"
        ripple
        previewDisabled
        src="https://maple.show/vue/cat.jpg"
        alt="Cat"
      />
      <MpImage
        block={false}
        width="120"
        height="120"
        objectFit="cover"
        previewDisabled
        src="https://maple.show/vue/cat.jpg"
        alt="Cat"
      />
      <MpImage
        block={false}
        width="120"
        height="120"
        objectFit="cover"
        previewDisabled
        src="https://maple.show/vue/cat2.jpg"
        alt="Cat"
      />
    </MpSpace>
  );
}
