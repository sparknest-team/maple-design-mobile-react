import { useState } from "react";
const images = [
  "https://maple.show/vue/cat.jpg",
  "https://maple.show/vue/cat2.jpg",
];
export default function CustomPreview() {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState(0);
  return (
    <MpSpace direction="column" size={16}>
      <MpButton status="primary" size="sm" onClick={() => setOpen(true)}>
        Open custom preview
      </MpButton>
      <MpImagePreviewGroup
        open={open}
        onOpenChange={setOpen}
        value={current}
        onChange={setCurrent}
        images={images}
        loop={false}
        previewedImgProps={{ alt: "Cat" }}
        closeIcon={<span style={{ fontSize: 24, color: "#fff" }}>×</span>}
        indicator={({ index, length }) => (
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
            {index + 1} / {length}
          </span>
        )}
        actions={() => (
          <>
            {" "}
            <MpImagePreviewAction
              name="Toggle"
              onClick={() => setCurrent(current === 0 ? 1 : 0)}
            >
              +
            </MpImagePreviewAction>{" "}
          </>
        )}
      />
    </MpSpace>
  );
}
