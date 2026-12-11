import { useState } from "react";

export default function PreviewEntry() {
  const [previewOpen, setPreviewOpen] = useState(false);
  return (
    <MpSpace direction="column" size={16}>
      <MpImage
        width="160"
        height="120"
        objectFit="cover"
        src="https://maple.show/vue/cat.jpg"
        previewSrc="https://maple.show/vue/cat2.jpg"
        alt="Cat"
      />
      <MpButton status="primary" size="sm" onClick={() => setPreviewOpen(true)}>
        Open
      </MpButton>
      <MpImage
        open={previewOpen}
        onOpenChange={setPreviewOpen}
        width="160"
        height="120"
        objectFit="cover"
        src="https://maple.show/vue/cat.jpg"
        previewProps={{ scaleStep: 1 }}
        alt="Cat"
      />
    </MpSpace>
  );
}
