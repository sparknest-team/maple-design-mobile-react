import { useState } from "react";

const devices = [
  { value: 1, label: "设备" },
  { value: 2, label: "设备" },
  { value: 3, label: "备用设备" },
];

export default function SelectDistinctValues() {
  const [ids, setIds] = useState({ inline: [1, 2], popup: [1, 2] });
  return (
    <MpSpace direction="column" size={16}>
      {(["inline", "popup", "popup"] as const).map((mode, index) => (
        <section key={index} style={{ width: "100%" }}>
          <MpSelect
            aria-label={mode}
            placeholder={mode}
            editMode="popup"
            variant="outline"
            multiple
            showTags
            clearable
            options={devices}
            value={ids[mode]}
            onValueChange={next => {
              const values = Array.isArray(next) ? next.filter(id => typeof id === "number") : [];
              setIds(previous => ({ ...previous, [mode]: values }));
            }}
          />
          <p>{mode} · ID：{ids[mode].join(", ") || "—"}</p>
        </section>
      ))}
    </MpSpace>
  );
}
