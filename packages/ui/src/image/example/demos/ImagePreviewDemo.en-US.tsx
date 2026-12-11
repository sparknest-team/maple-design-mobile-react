import { useState } from "react";
export default function ImagePreviewDemo() {
  const [open, setOpen] = useState(false);
  return (
    <MpSpace direction="column" size={16}>
      <MpButton status="primary" size="sm" onClick={() => setOpen(true)}>
        Open single image
      </MpButton>
      <MpImagePreview
        open={open}
        onOpenChange={setOpen}
        src="https://maple.show/vue/cat.jpg"
        previewedImgProps={{ alt: "Cat" }}
      />
    </MpSpace>
  );
}
