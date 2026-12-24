import { useState } from "react";

export default function SizeComparison() {
  const [widthOpen, setWidthOpen] = useState(false);
  const [simpleOpen, setSimpleOpen] = useState(false);
  const [draggableOpen, setDraggableOpen] = useState(false);
  const [fullscreenOpen, setFullscreenOpen] = useState(false);
  const [longContentOpen, setLongContentOpen] = useState(false);

  return (
    <div style={{ display: "grid", gap: 24, minWidth: 0, maxWidth: "100%" }}>
      <section data-comparison-scene="layout">
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>layout</h4>
        <MpButton status="warning" block style={{ marginBottom: 11 }} onClick={() => setWidthOpen(true)}>自定义宽度</MpButton>
        <MpDialog open={widthOpen} onOpenChange={setWidthOpen} width={320} title="兰亭序" message="兰亭临帖 行书如行云流水" />
        <MpButton status="warning" block style={{ marginBottom: 11 }} onClick={() => setSimpleOpen(true)}>简洁对话框</MpButton>
        <MpDialog open={simpleOpen} onOpenChange={setSimpleOpen} simple title="兰亭序" message="兰亭临帖 行书如行云流水" />
        <MpButton status="warning" block style={{ marginBottom: 11 }} onClick={() => setDraggableOpen(true)}>可拖动对话框</MpButton>
        <MpDialog open={draggableOpen} onOpenChange={setDraggableOpen} draggable title="兰亭序" message="兰亭临帖 行书如行云流水" />
        <MpButton status="warning" block style={{ marginBottom: 11 }} onClick={() => setFullscreenOpen(true)}>全屏对话框</MpButton>
        <MpDialog open={fullscreenOpen} onOpenChange={setFullscreenOpen} fullscreen title="兰亭序" message="兰亭临帖 行书如行云流水" />
      </section>
      <section data-comparison-scene="long-content">
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>long content</h4>
        <MpButton status="warning" block style={{ marginBottom: 11 }} onClick={() => setLongContentOpen(true)}>长内容</MpButton>
        <MpDialog open={longContentOpen} onOpenChange={setLongContentOpen} title="长内容" bodyStyle={{ maxHeight: "50vh", overflowY: "auto" }}>
          {Array.from({ length: 12 }, (_, index) => (
            <p key={index}>{index + 1}. 长内容保持可滚动，标题和操作按钮保持可见。</p>
          ))}
        </MpDialog>
      </section>
    </div>
  );
}
