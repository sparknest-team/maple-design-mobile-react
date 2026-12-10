import { useState } from "react";

export default function WatermarkText() {
  const [shown, setShown] = useState(true);
  const [dark, setDark] = useState(false);
  const [content, setContent] = useState("LOCAL DEMO 200");
  const [clicks, setClicks] = useState(0);
  return (
    <section>
      <MpCheckbox
        checked={dark}
        onValueChange={(next) => setDark(next === true)}
        editMode="direct"
      >
        Dark surface / 深色底
      </MpCheckbox>
      <MpCheckbox
        checked={shown}
        onValueChange={(next) => setShown(next === true)}
        editMode="direct"
      >
        Show watermark / 显示水印
      </MpCheckbox>
      <label>
        Watermark text / 水印文字
        <MpInput
          value={content}
          onValueChange={(next) => setContent(next ?? "")}
          editMode="direct"
        />
      </label>
      {shown && (
        <MpWatermark
          content={content}
          font={{ color: dark ? "rgba(255,255,255,0.4)" : "rgba(0,0,0,0.25)" }}
          style={{
            background: dark ? "#1f2937" : "#ffffff",
            color: dark ? "#ffffff" : "#111827",
          }}
        >
          <div
            style={{
              minHeight: 240,
              display: "grid",
              placeContent: "center",
              gap: 12,
            }}
          >
            <p>Local synthetic content / 本地合成内容</p>
            <MpButton htmlType="button" onClick={() => setClicks((n) => n + 1)}>
              Click through / 点击内容
            </MpButton>
          </div>
        </MpWatermark>
      )}
      <p role="status">
        Visible: {String(shown)} · Dark: {String(dark)} · Clicks: {clicks}
      </p>
    </section>
  );
}
