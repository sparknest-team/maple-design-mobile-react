import { useState } from "react";
export default function DividerAppearance() {
  const [vertical, setVertical] = useState(false);
  const [text, setText] = useState(false);
  const [invisible, setInvisible] = useState(false);
  const [hairline, setHairline] = useState(false);
  return (
    <section>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
        <MpCheckbox
          checked={vertical}
          onValueChange={(value) => setVertical(Boolean(value))}
          style={{ display: "inline-flex", alignItems: "center", gap: 4 }}
          editMode="direct"
        >
          竖直分割线
        </MpCheckbox>
        <MpCheckbox
          checked={text}
          onValueChange={(value) => setText(Boolean(value))}
          style={{ display: "inline-flex", alignItems: "center", gap: 4 }}
          editMode="direct"
        >
          显示文字
        </MpCheckbox>
        <MpCheckbox
          checked={invisible}
          onValueChange={(value) => setInvisible(Boolean(value))}
          style={{ display: "inline-flex", alignItems: "center", gap: 4 }}
          editMode="direct"
        >
          透明
        </MpCheckbox>
        <MpCheckbox
          checked={hairline}
          onValueChange={(value) => setHairline(Boolean(value))}
          style={{ display: "inline-flex", alignItems: "center", gap: 4 }}
          editMode="direct"
        >
          细线
        </MpCheckbox>
      </div>
      <p role="status">
        方向：{vertical ? "竖直" : "水平"}，透明度： {invisible ? 0 : 1}
      </p>
      <div
        style={{
          display: "flex",
          flexDirection: vertical ? "row" : "column",
          alignItems: vertical ? "center" : undefined,
          minHeight: 160,
        }}
      >
        <span>之前</span>
        <MpDivider
          data-testid="live-divider"
          orientation={vertical ? "vertical" : "horizontal"}
          opacity={invisible ? 0 : 1}
          hairline={hairline}
          thickness={4}
          inset={[8, 16]}
          spacing={[12, 20]}
        >
          {text ? "分区" : null}
        </MpDivider>
        <span>之后</span>
      </div>
    </section>
  );
}
