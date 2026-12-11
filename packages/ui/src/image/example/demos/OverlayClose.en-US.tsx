export default function OverlayClose() {
  return (
    <MpSpace size={16} wrap>
      <MpImage
        width="120"
        height="120"
        objectFit="cover"
        src="https://maple.show/vue/cat.jpg"
        previewProps={{ overlayClosable: true }}
        alt="Cat"
      />
      <MpImage
        width="120"
        height="120"
        objectFit="cover"
        src="https://maple.show/vue/cat2.jpg"
        previewProps={{ overlayClosable: false }}
        alt="Cat"
      />
    </MpSpace>
  );
}
