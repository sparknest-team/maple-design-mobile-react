import { useState } from "react";
const images = [
  "https://maple.show/vue/cat.jpg",
  "https://maple.show/vue/cat2.jpg",
];
export default function CustomPreview() {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState(1);
  return (
    <MpSpace direction="column" size={16}>
      <MpButton status="primary" size="sm" onClick={() => setOpen(true)}>
        Open custom preview
      </MpButton>
      <MpImagePreviewGroup
        open={open}
        onOpenChange={setOpen}
        value={current}
        onValueChange={setCurrent}
        images={images}
        loop={false}
        previewedImgProps={{ alt: "Cat" }}
        closeIcon={<span style={{ fontSize: 24, color: "#fff" }}>×</span>}
        indicator={({ imageNumber, length }) => (
          <span
            style={{
              position: "absolute",
              top: 16,
              left: "50%",
              padding: "4px 12px",
              color: "#fff",
              fontSize: 12,
              background: "rgb(0 0 0 / 45%)",
              borderRadius: 12,
              transform: "translateX(-50%)",
            }}
          >
            {imageNumber} / {length}
          </span>
        )}
        actions={() => (
          <>
            {" "}
            <MpImagePreviewAction
              name="Toggle"
              onClick={() => setCurrent(current === 1 ? 2 : 1)}
            >
              +
            </MpImagePreviewAction>{" "}
          </>
        )}
      />
    </MpSpace>
  );
}
