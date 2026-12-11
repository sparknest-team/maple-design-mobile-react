import { useId, useState } from "react";
import { createPortal } from "react-dom";

export default function FormPortalSliderLabel() {
  const sliderId = useId();
  const [helpPanel, setHelpPanel] = useState<HTMLElement | null>(null);

  return (
    <section>
      <MpForm>
        <MpForm.Item htmlFor={sliderId} label={
          <>
            配送距离
            {helpPanel && createPortal(<span>配送距离四舍五入到整公里。</span>, helpPanel)}
          </>
        }>
          <MpSlider id={sliderId} defaultValue={3} max={10} />
        </MpForm.Item>
      </MpForm>
      <aside ref={setHelpPanel} />
    </section>
  );
}
