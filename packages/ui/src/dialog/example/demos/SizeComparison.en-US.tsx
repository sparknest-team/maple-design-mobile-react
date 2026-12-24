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
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>Layout</h4>
        <MpButton status="warning" block style={{ marginBottom: 11 }} onClick={() => setWidthOpen(true)}>Custom width</MpButton>
        <MpDialog open={widthOpen} onOpenChange={setWidthOpen} width={320} title="Orchid Pavilion Preface" message="Calligraphy practice Flowing brushwork" />
        <MpButton status="warning" block style={{ marginBottom: 11 }} onClick={() => setSimpleOpen(true)}>Simple dialog</MpButton>
        <MpDialog open={simpleOpen} onOpenChange={setSimpleOpen} simple title="Orchid Pavilion Preface" message="Calligraphy practice Flowing brushwork" />
        <MpButton status="warning" block style={{ marginBottom: 11 }} onClick={() => setDraggableOpen(true)}>Draggable dialog</MpButton>
        <MpDialog open={draggableOpen} onOpenChange={setDraggableOpen} draggable title="Orchid Pavilion Preface" message="Calligraphy practice Flowing brushwork" />
        <MpButton status="warning" block style={{ marginBottom: 11 }} onClick={() => setFullscreenOpen(true)}>Full-screen dialog</MpButton>
        <MpDialog open={fullscreenOpen} onOpenChange={setFullscreenOpen} fullscreen title="Orchid Pavilion Preface" message="Calligraphy practice Flowing brushwork" />
      </section>
      <section data-comparison-scene="long-content">
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>Long Content</h4>
        <MpButton status="warning" block style={{ marginBottom: 11 }} onClick={() => setLongContentOpen(true)}>Long content</MpButton>
        <MpDialog open={longContentOpen} onOpenChange={setLongContentOpen} title="Long content" bodyStyle={{ maxHeight: "50vh", overflowY: "auto" }}>
          {Array.from({ length: 12 }, (_, index) => (
            <p key={index}>{index + 1}. Long content scrolls while the title and actions stay visible.</p>
          ))}
        </MpDialog>
      </section>
    </div>
  );
}
