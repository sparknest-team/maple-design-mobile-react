import { useState } from "react";

export default function Dividers() {
  const [open, setOpen] = useState(false);
  const [top, setTop] = useState(false);
  const [bottom, setBottom] = useState(false);
  return (
    <>
      <MpButton onClick={() => setOpen(true)}>Dividers</MpButton>
      <MpDialog open={open} onOpenChange={setOpen} title="Dividers" topDivider={top} bottomDivider={bottom}>
        <MpSpace direction="column">
          <MpCheckbox checked={top} onChange={value => setTop(value === true)}>top-divider</MpCheckbox>
          <MpCheckbox checked={bottom} onChange={value => setBottom(value === true)}>bottom-divider</MpCheckbox>
          <p>Dividers are off by default and can be enabled independently.</p>
        </MpSpace>
      </MpDialog>
    </>
  );
}
