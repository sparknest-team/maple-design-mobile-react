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
      <MpButton status="warning" block style={{ marginBottom: 11 }} onClick={() => show("footer")}>隐藏 Footer</MpButton>
      <MpButton status="warning" block style={{ marginBottom: 11 }} onClick={() => show("title")}>隐藏标题</MpButton>
      <MpButton status="warning" block style={{ marginBottom: 11 }} onClick={() => show("body")}>自定义 body</MpButton>
      <MpButton status="warning" block style={{ marginBottom: 11 }} onClick={() => show("unmount")}>关闭后卸载</MpButton>
      <MpDialog open={open} onOpenChange={setOpen} title="兰亭序" aria-label="兰亭序"
        status={mode === "title" ? "warning" : mode === "unmount" ? undefined : "info"}
        footer={mode !== "footer"} hideTitle={mode === "title"} unmountOnClose={mode === "unmount"}
        message={mode === "body" ? undefined : "兰亭临帖 行书如行云流水"}
        messageAlign={mode === "body" ? "center" : undefined}
        bodyStyle={mode === "body" ? { padding: 0, background: "rgba(41, 121, 255, 0.08)", borderRadius: 8, fontWeight: 500 } : undefined}>
        {mode === "body" ? <div style={{ padding: "16px 20px" }}>兰亭临帖 行书如行云流水</div> : undefined}
      </MpDialog>
    </>
  );
}
