import { useState } from "react";

export default function TriggerFocusMove() {
  const [first, setFirst] = useState<HTMLDivElement | null>(null);
  const [second, setSecond] = useState<HTMLDivElement | null>(null);
  const [moved, setMoved] = useState(false);

  return (
    <MpSpace direction="column" size={12}>
      <MpSpace wrap size={8}>
        <MpTrigger trigger="focus" popupContainer={(moved ? second : first) ?? false}
          popupStyle={{ background: "var(--mp-sys-color-surface-overlay)", color: "var(--mp-sys-color-content-primary)", border: "1px solid var(--mp-sys-color-border-default)", padding: 6 }}
          content={<MpInput editMode="direct" aria-label="草稿备注" defaultValue="第一版备注" onKeyDown={event => {
            if (event.altKey && event.key === "ArrowDown") {
              event.preventDefault();
              setMoved(value => !value);
            }
          }} />}>
          <MpButton>编辑备注</MpButton>
        </MpTrigger>
        <MpButton variant="outline">离开编辑区</MpButton>
      </MpSpace>
      <p role="status" style={{ margin: 0 }}>{moved ? "弹层容器二" : "弹层容器一"}</p>
      <div ref={setFirst} data-popup-destination="first" />
      <div ref={setSecond} data-popup-destination="second" />
    </MpSpace>
  );
}
