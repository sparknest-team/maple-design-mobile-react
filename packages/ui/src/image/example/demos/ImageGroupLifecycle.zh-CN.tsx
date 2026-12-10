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
      <MpButton onClick={() => setOpen(true)}>Open / 打开</MpButton>
      <MpButton onClick={() => setActive(!active)}>
        Activate / 停用与激活
      </MpButton>
      <MpButton onClick={() => setLoop(!loop)}>Loop / 循环</MpButton>
      <MpButton
        onClick={() => setImages((previous) => [...previous].reverse())}
      >
        Replace images / 等长换图
      </MpButton>
      <p>
        Current / 当前: {current}. Navigate across the loop edge; deactivate,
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
          previewedImgProps={{ alt: "猫" }}
          actions={() => (
            <>
              {" "}
              <MpImagePreviewAction
                name="Replace images / 换图"
                onClick={() => setImages((previous) => [...previous].reverse())}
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
          )}
        />
      </Activity>
    </div>
  );
}
