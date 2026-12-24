import { useState } from "react";

const poem = "素胚勾勒出青花笔锋浓转淡, 瓶身描绘的牡丹一如你初妆, 冉冉檀香透过窗心事我了然, 宣纸上走笔至此搁一半。";

export default function Placement() {
  const [center, setCenter] = useState(false);
  const [bottom, setBottom] = useState(false);
  const [top, setTop] = useState(false);
  const [left, setLeft] = useState(false);
  const [right, setRight] = useState(false);

  return (
    <>
      <MpSpace direction="column" size={["3vmin", "4vmin"]}>
        <MpButton status="primary" block onClick={() => setCenter(true)}>居中弹出</MpButton>
        <MpButton status="primary" block onClick={() => setBottom(true)}>下方弹出</MpButton>
        <MpButton status="primary" block onClick={() => setTop(true)}>上方弹出</MpButton>
        <MpButton status="primary" block onClick={() => setLeft(true)}>左侧弹出</MpButton>
        <MpButton status="primary" block onClick={() => setRight(true)}>右侧弹出</MpButton>
      </MpSpace>
      <MpPopup open={center} onOpenChange={setCenter} aria-label="居中弹出">
        <div style={{ width: 280, padding: 24 }}>{poem}</div>
      </MpPopup>
      <MpPopup open={bottom} onOpenChange={setBottom} placement="bottom" aria-label="下方弹出">
        <div style={{ width: 280, padding: 24 }}>{poem}</div>
      </MpPopup>
      <MpPopup open={top} onOpenChange={setTop} placement="top" aria-label="上方弹出">
        <div style={{ width: 280, padding: 24 }}>{poem}</div>
      </MpPopup>
      <MpPopup open={left} onOpenChange={setLeft} placement="left" aria-label="左侧弹出">
        <div style={{ width: 280, padding: 24 }}>{poem}</div>
      </MpPopup>
      <MpPopup open={right} onOpenChange={setRight} placement="right" aria-label="右侧弹出">
        <div style={{ width: 280, padding: 24 }}>{poem}</div>
      </MpPopup>
    </>
  );
}
