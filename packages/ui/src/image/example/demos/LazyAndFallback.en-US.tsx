export default function LazyAndFallback() {
  return (
    <MpSpace size={16} wrap>
      <MpImage
        width="160"
        height="120"
        objectFit="cover"
        lazy
        src="https://maple.show/vue/cat.jpg"
        previewDisabled
        alt="Cat"
      />
      <MpImage
        width="160"
        height="120"
        objectFit="cover"
        src="data:image/png;base64,AA=="
        fallbackSrc="https://maple.show/vue/cat2.jpg"
        previewDisabled
      />
    </MpSpace>
  );
}
