import { useState } from "react";
export default function ImagePreviewDemo() {
  const [open, setOpen] = useState(false);
  return (
    <MpSpace direction="column" size={16}>
      <MpButton status="primary" size="sm" onClick={() => setOpen(true)}>
        打开单图预览
      </MpButton>
      <MpImagePreview
        open={open}
        onOpenChange={setOpen}
        src="https://maple.show/vue/cat.jpg"
        previewedImgProps={{ alt: "猫" }}
      />
    </MpSpace>
  );
}
