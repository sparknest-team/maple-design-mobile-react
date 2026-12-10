import { useState } from "react";

type Mode = "width" | "simple" | "draggable" | "fullscreen" | "long";

export default function SizeComparison() {
  const [mode, setMode] = useState<Mode>("width");
  const [open, setOpen] = useState(false);
  function show(next: Mode) {
    setMode(next);
    setOpen(true);
  }
  return (
    <div style={{ display: "grid", gap: 24, minWidth: 0, maxWidth: "100%" }}>
      <section data-comparison-scene="layout">
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>Layout</h4>
        <MpButton status="warning" block style={{ marginBottom: 11 }} onClick={() => show("width")}>Custom width</MpButton>
        <MpButton status="warning" block style={{ marginBottom: 11 }} onClick={() => show("simple")}>Simple dialog</MpButton>
        <MpButton status="warning" block style={{ marginBottom: 11 }} onClick={() => show("draggable")}>Draggable dialog</MpButton>
        <MpButton status="warning" block style={{ marginBottom: 11 }} onClick={() => show("fullscreen")}>Full-screen dialog</MpButton>
      </section>
      <section data-comparison-scene="long-content">
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>Long Content</h4>
        <MpButton status="warning" block style={{ marginBottom: 11 }} onClick={() => show("long")}>Long content</MpButton>
      </section>
      <MpDialog open={open} onOpenChange={setOpen} title={mode === "long" ? "Long content" : "Orchid Pavilion Preface"}
        message={mode === "long" ? undefined : "Calligraphy practice Flowing brushwork"} width={mode === "width" ? 320 : undefined}
        simple={mode === "simple"} draggable={mode === "draggable"} fullscreen={mode === "fullscreen"}
        bodyStyle={mode === "long" ? { maxHeight: "50vh", overflowY: "auto" } : undefined}>
        {mode === "long" ? Array.from({ length: 12 }, (_, index) => <p key={index}>{index + 1}. Long content scrolls while the title and actions stay visible.</p>) : undefined}
      </MpDialog>
    </div>
  );
}
