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
          Vertical divider
        </MpCheckbox>
        <MpCheckbox
          checked={text}
          onValueChange={(value) => setText(Boolean(value))}
          style={{ display: "inline-flex", alignItems: "center", gap: 4 }}
          editMode="direct"
        >
          Divider text
        </MpCheckbox>
        <MpCheckbox
          checked={invisible}
          onValueChange={(value) => setInvisible(Boolean(value))}
          style={{ display: "inline-flex", alignItems: "center", gap: 4 }}
          editMode="direct"
        >
          Zero opacity
        </MpCheckbox>
        <MpCheckbox
          checked={hairline}
          onValueChange={(value) => setHairline(Boolean(value))}
          style={{ display: "inline-flex", alignItems: "center", gap: 4 }}
          editMode="direct"
        >
          Hairline divider
        </MpCheckbox>
      </div>
      <p role="status">
        Orientation: {vertical ? "vertical" : "horizontal"}; opacity:{" "}
        {invisible ? 0 : 1}
      </p>
      <div
        style={{
          display: "flex",
          flexDirection: vertical ? "row" : "column",
          alignItems: vertical ? "center" : undefined,
          minHeight: 160,
        }}
      >
        <span>Before</span>
        <MpDivider
          data-testid="live-divider"
          orientation={vertical ? "vertical" : "horizontal"}
          opacity={invisible ? 0 : 1}
          hairline={hairline}
          thickness={4}
          inset={[8, 16]}
          spacing={[12, 20]}
        >
          {text ? "Section" : null}
        </MpDivider>
        <span>After</span>
      </div>
    </section>
  );
}
