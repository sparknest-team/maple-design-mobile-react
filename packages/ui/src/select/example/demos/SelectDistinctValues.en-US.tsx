import { useState } from "react";

const devices = [
  { value: 1, label: "Device" },
  { value: 2, label: "Device" },
  { value: 3, label: "Spare device" },
];

const sections = [
  { key: "inline", label: "inline", editMode: "direct" },
  { key: "dialog", label: "popup", editMode: "popup" },
  { key: "popup", label: "popup", editMode: "popup" },
] as const;

export default function SelectDistinctValues() {
  const [ids, setIds] = useState({ inline: [1, 2], dialog: [1, 2], popup: [1, 2] });
  return (
    <MpSpace direction="column" size={16}>
      {sections.map(({ key, label, editMode }) => (
        <section key={key} style={{ width: "100%" }}>
          <MpSelect
            aria-label={label}
            placeholder={label}
            editMode={editMode}
            variant="outline"
            multiple
            showTags
            clearable
            options={devices}
            value={ids[key]}
            onValueChange={next => {
              const values = Array.isArray(next) ? next.filter((id): id is number => typeof id === "number") : [];
              setIds(previous => ({ ...previous, [key]: values }));
            }}
          />
          <p>{label} · ID: {ids[key].join(", ") || "—"}</p>
        </section>
      ))}
    </MpSpace>
  );
}
