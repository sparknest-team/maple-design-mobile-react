import { useState } from "react";
const images = [
  "https://maple.show/vue/cat.jpg",
  "https://maple.show/vue/cat2.jpg",
];
export default function ImageGalleryDemo() {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState(2);
  return (
    <MpSpace direction="column" size={16}>
      <p>
        Defaults to body Open full screen. Cached images appear immediately when
        switching.
      </p>
      <MpButton status="primary" size="sm" onClick={() => setOpen(true)}>
        Open preview group
      </MpButton>
      <MpImagePreviewGroup
        open={open}
        onOpenChange={setOpen}
        value={current}
        onValueChange={setCurrent}
        images={images}
        loop={false}
        previewedImgProps={{ alt: "Cat" }}
      />
    </MpSpace>
  );
}
