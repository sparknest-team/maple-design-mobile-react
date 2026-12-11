import { Activity, useState } from "react";
export default function ImageGroupLifecycle() {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState(1);
  const [active, setActive] = useState(true);
  const [loop, setLoop] = useState(true);
  const [images, setImages] = useState([
    "https://maple.show/vue/cat.jpg",
    "https://maple.show/vue/cat2.jpg",
  ]);
  return (
    <div>
      <MpButton onClick={() => setOpen(true)}>Open / Open</MpButton>
      <MpButton onClick={() => setActive(!active)}>
        Activate / Deactivate and reactivate
      </MpButton>
      <MpButton onClick={() => setLoop(!loop)}>Loop / Loop</MpButton>
      <MpButton
        onClick={() => setImages((previous) => [...previous].reverse())}
      >
        Replace images / Replace images
      </MpButton>
      <p>
        Current / Active: {current}. Navigate across the loop edge; deactivate,
        close or replace images. Old work must not replay.
      </p>
      <Activity mode={active ? "visible" : "hidden"}>
        <MpImagePreviewGroup
          open={open}
          onOpenChange={setOpen}
          value={current}
          onValueChange={setCurrent}
          images={images}
          loop={loop}
          previewedImgProps={{ alt: "Cat" }}
          actions={() => (
            <>
              {" "}
              <MpImagePreviewAction
                name="Replace images / Change image"
                onClick={() => setImages((previous) => [...previous].reverse())}
              >
                Change image
              </MpImagePreviewAction>
              <MpImagePreviewAction
                name="Deactivate / Deactivate"
                onClick={() => setActive(false)}
              >
                Deactivate
              </MpImagePreviewAction>{" "}
            </>
          )}
        />
      </Activity>
    </div>
  );
}
