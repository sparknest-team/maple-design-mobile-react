export default function PopupContainer() {
  return (
    <div
      id="image-demo-preview-popup-container"
      style={{
        position: "relative",
        height: 220,
        padding: 16,
        overflow: "hidden",
        background: "var(--mp-sys-color-fill-subtle)",
      }}
    >
      <MpImage
        width="160"
        src="https://maple.show/vue/cat.jpg"
        previewProps={{
          popupContainer: "#image-demo-preview-popup-container",
          closable: false,
        }}
        alt="Cat"
      />
    </div>
  );
}
