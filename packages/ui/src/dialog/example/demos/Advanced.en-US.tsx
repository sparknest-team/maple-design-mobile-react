import { useState } from "react";

export default function Advanced() {
  const [hideFooterOpen, setHideFooterOpen] = useState(false);
  const [hideTitleOpen, setHideTitleOpen] = useState(false);
  const [customBodyOpen, setCustomBodyOpen] = useState(false);
  const [unmountOpen, setUnmountOpen] = useState(false);

  return (
    <>
      <MpButton status="warning" block style={{ marginBottom: 11 }} onClick={() => setHideFooterOpen(true)}>Hidden Footer</MpButton>
      <MpDialog open={hideFooterOpen} onOpenChange={setHideFooterOpen} status="info" footer={false} title="Orchid Pavilion Preface" message="Calligraphy practice Flowing brushwork" />
      <MpButton status="warning" block style={{ marginBottom: 11 }} onClick={() => setHideTitleOpen(true)}>Hide title</MpButton>
      <MpDialog open={hideTitleOpen} onOpenChange={setHideTitleOpen} status="warning" hideTitle aria-label="Orchid Pavilion Preface" message="Calligraphy practice Flowing brushwork" />
      <MpButton status="warning" block style={{ marginBottom: 11 }} onClick={() => setCustomBodyOpen(true)}>Custom body</MpButton>
      <MpDialog open={customBodyOpen} onOpenChange={setCustomBodyOpen} status="info" title="Orchid Pavilion Preface" messageAlign="center"
        bodyStyle={{ padding: 0, background: "rgba(41, 121, 255, 0.08)", borderRadius: 8, fontWeight: 500 }}>
        <div style={{ padding: "16px 20px" }}>Calligraphy practice Flowing brushwork</div>
      </MpDialog>
      <MpButton status="warning" block style={{ marginBottom: 11 }} onClick={() => setUnmountOpen(true)}>Unmount on close</MpButton>
      <MpDialog open={unmountOpen} onOpenChange={setUnmountOpen} unmountOnClose title="Orchid Pavilion Preface" message="Calligraphy practice Flowing brushwork" />
    </>
  );
}
