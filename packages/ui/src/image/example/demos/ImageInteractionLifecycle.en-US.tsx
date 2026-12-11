import { Activity, useState } from "react";
const images = [
  "https://maple.show/vue/cat.jpg",
  "https://maple.show/vue/cat2.jpg",
];
export default function ImageInteractionLifecycle() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(true);
  const [source, setSource] = useState(images[0]);
  const [presses, setPresses] = useState(0);
  return (
    <div>
      <MpButton onClick={() => setOpen(true)}>Open / Open</MpButton>
      <MpButton onClick={() => setActive(!active)}>
        Activate / Deactivate and reactivate
      </MpButton>
      <p>
        Long presses / Long-press notification: {presses}. Cancel or deactivate;
        old input must not replay.
      </p>
      <Activity mode={active ? "visible" : "hidden"}>
        <MpImagePreview
          open={open}
          onOpenChange={setOpen}
          src={source}
          interaction="touch"
          keyboard={true}
          onLongPress={() => setPresses((previous) => previous + 1)}
          previewedImgProps={{ alt: "Cat" }}
          actions={
            <>
              {" "}
              <MpImagePreviewAction
                name="Switch source / Change image"
                onClick={() =>
                  setSource((previous) =>
                    previous === images[0] ? images[1] : images[0],
                  )
                }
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
          }
        />
      </Activity>
    </div>
  );
}
