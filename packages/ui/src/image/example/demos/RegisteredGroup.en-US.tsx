export default function RegisteredGroup() {
  return (
    <MpImagePreviewGroup loop>
      <MpSpace size={16} wrap>
        <MpImage
          src="https://maple.show/vue/cat.jpg"
          width="120"
          height="120"
          objectFit="cover"
          alt="Cat"
        />
        <MpImage
          src="https://maple.show/vue/cat2.jpg"
          width="120"
          height="120"
          objectFit="cover"
          alt="Cat"
        />
      </MpSpace>
    </MpImagePreviewGroup>
  );
}
