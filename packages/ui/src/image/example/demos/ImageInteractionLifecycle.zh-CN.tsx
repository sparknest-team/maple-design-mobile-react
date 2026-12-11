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
      <MpButton onClick={() => setOpen(true)}>Open / 打开预览</MpButton>
      <MpButton onClick={() => setActive(!active)}>
        Activate / 停用与激活
      </MpButton>
      <p>
        Long presses / 长按通知: {presses}. Cancel or deactivate; old input must
        not replay.
      </p>
      <Activity mode={active ? "visible" : "hidden"}>
        <MpImagePreview
          open={open}
          onOpenChange={setOpen}
          src={source}
          interaction="touch"
          keyboard={true}
          onLongPress={() => setPresses((previous) => previous + 1)}
          previewedImgProps={{ alt: "猫" }}
          actions={
            <>
              {" "}
              <MpImagePreviewAction
                name="Switch source / 换图"
                onClick={() =>
                  setSource((previous) =>
                    previous === images[0] ? images[1] : images[0],
                  )
                }
              >
                换图
              </MpImagePreviewAction>
              <MpImagePreviewAction
                name="Deactivate / 停用"
                onClick={() => setActive(false)}
              >
                停用
              </MpImagePreviewAction>{" "}
            </>
          }
        />
      </Activity>
    </div>
  );
}
