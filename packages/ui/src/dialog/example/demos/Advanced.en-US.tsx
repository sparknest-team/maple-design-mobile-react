import { useState } from "react";

export default function Advanced() {
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<"footer" | "title" | "body" | "unmount">("footer");
  function show(next: typeof mode) {
    setMode(next);
    setOpen(true);
  }
  return (
    <>
      <MpButton status="warning" block style={{ marginBottom: 11 }} onClick={() => show("footer")}>Hidden Footer</MpButton>
      <MpButton status="warning" block style={{ marginBottom: 11 }} onClick={() => show("title")}>Hide title</MpButton>
      <MpButton status="warning" block style={{ marginBottom: 11 }} onClick={() => show("body")}>Custom body</MpButton>
      <MpButton status="warning" block style={{ marginBottom: 11 }} onClick={() => show("unmount")}>Unmount on close</MpButton>
      <MpDialog open={open} onOpenChange={setOpen} title="Orchid Pavilion Preface" aria-label="Orchid Pavilion Preface"
        status={mode === "title" ? "warning" : mode === "unmount" ? undefined : "info"}
        footer={mode !== "footer"} hideTitle={mode === "title"} unmountOnClose={mode === "unmount"}
        message={mode === "body" ? undefined : "Calligraphy practice Flowing brushwork"}
        messageAlign={mode === "body" ? "center" : undefined}
        bodyStyle={mode === "body" ? { padding: 0, background: "rgba(41, 121, 255, 0.08)", borderRadius: 8, fontWeight: 500 } : undefined}>
        {mode === "body" ? <div style={{ padding: "16px 20px" }}>Calligraphy practice Flowing brushwork</div> : undefined}
      </MpDialog>
    </>
  );
}
