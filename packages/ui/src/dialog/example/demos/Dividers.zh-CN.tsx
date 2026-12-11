import { useState } from "react";

export default function Dividers() {
  const [open, setOpen] = useState(false);
  const [top, setTop] = useState(false);
  const [bottom, setBottom] = useState(false);
  return (
    <>
      <MpButton onClick={() => setOpen(true)}>分割线</MpButton>
      <MpDialog open={open} onOpenChange={setOpen} title="分割线" topDivider={top} bottomDivider={bottom}>
        <MpSpace direction="column">
          <MpCheckbox checked={top} onChange={value => setTop(value === true)}>top-divider</MpCheckbox>
          <MpCheckbox checked={bottom} onChange={value => setBottom(value === true)}>bottom-divider</MpCheckbox>
          <p>分割线默认关闭，可分别开启。</p>
        </MpSpace>
      </MpDialog>
    </>
  );
}
