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
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>layout</h4>
        <MpButton status="warning" block style={{ marginBottom: 11 }} onClick={() => show("width")}>自定义宽度</MpButton>
        <MpButton status="warning" block style={{ marginBottom: 11 }} onClick={() => show("simple")}>简洁对话框</MpButton>
        <MpButton status="warning" block style={{ marginBottom: 11 }} onClick={() => show("draggable")}>可拖动对话框</MpButton>
        <MpButton status="warning" block style={{ marginBottom: 11 }} onClick={() => show("fullscreen")}>全屏对话框</MpButton>
      </section>
      <section data-comparison-scene="long-content">
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>long content</h4>
        <MpButton status="warning" block style={{ marginBottom: 11 }} onClick={() => show("long")}>长内容</MpButton>
      </section>
      <MpDialog open={open} onOpenChange={setOpen} title={mode === "long" ? "长内容" : "兰亭序"}
        message={mode === "long" ? undefined : "兰亭临帖 行书如行云流水"} width={mode === "width" ? 320 : undefined}
        simple={mode === "simple"} draggable={mode === "draggable"} fullscreen={mode === "fullscreen"}
        bodyStyle={mode === "long" ? { maxHeight: "50vh", overflowY: "auto" } : undefined}>
        {mode === "long" ? Array.from({ length: 12 }, (_, index) => <p key={index}>{index + 1}. 长内容保持可滚动，标题和操作按钮保持可见。</p>) : undefined}
      </MpDialog>
    </div>
  );
}
