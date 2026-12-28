import { useState } from "react";

type DateOrTimeValue = string | number | Date | (string | number | Date | null | undefined)[] | null | undefined;

type PlatformModel = {
  title: string;
  department: string;
  date: DateOrTimeValue;
  time: string | number | Date | null | undefined;
};

const initialModel = (): PlatformModel => ({
  title: "Equipment inspection",
  department: "design",
  date: undefined,
  time: undefined,
});

const departments = [
  { value: "dev", label: "Engineering" },
  { value: "design", label: "Design" },
  { value: "ops", label: "Operations department" },
];

export default function FormPlatformPresentation() {
  const [model, setModel] = useState<PlatformModel>(initialModel);

  const committed = JSON.stringify({
    title: model.title,
    department: model.department,
    date: model.date ?? null,
    time: model.time ?? null,
  });

  return (
    <MpSpace direction="column" align="stretch" style={{ width: "100%", minWidth: 0 }}>
      <p style={{ margin: 0 }}>Select Engineering, cancel, then select it again and confirm. Observe the submitted model.</p>
      <MpForm model={model} layout="vertical">
        <MpFormItem label="Task name" field="title">
          <MpInput
            value={model.title}
            editMode="direct"
            placeholder="Enter task name"
            onValueChange={(v) => setModel((prev) => ({ ...prev, title: v ?? "" }))}
          />
        </MpFormItem>
        <MpFormItem label="Responsible department" field="department">
          <MpSelect
            value={model.department}
            options={departments}
            editMode="popup"
            placeholder="Select department"
            onValueChange={(v) =>
              setModel((prev) => ({ ...prev, department: typeof v === "string" ? v : "" }))
            }
          />
        </MpFormItem>
        <MpFormItem label="Execution date" field="date">
          <MpDate
            value={model.date}
            valueFormat="YYYY-MM-DD"
            editMode="popup"
            placeholder="Select date"
            onValueChange={(v) => setModel((prev) => ({ ...prev, date: v }))}
          />
        </MpFormItem>
        <MpFormItem label="Execution time" field="time">
          <MpTime
            value={model.time}
            format="HH:mm"
            editMode="popup"
            placeholder="Select time"
            onValueChange={(v) => setModel((prev) => ({ ...prev, time: v }))}
          />
        </MpFormItem>
      </MpForm>
      <div
        style={{
          boxSizing: "border-box",
          width: "100%",
          padding: 12,
          borderRadius: 8,
          background: "var(--mp-sys-color-surface-muted)",
          color: "var(--mp-sys-color-content-primary)",
        }}
      >
        <strong>Submitted model</strong>
        <output
          aria-label="Submitted model"
          role="status"
          style={{ display: "block", marginTop: 8, overflowWrap: "anywhere", fontSize: 12 }}
        >
          {committed}
        </output>
      </div>
      <MpButton onClick={() => setModel(initialModel())}>Reset this example</MpButton>
    </MpSpace>
  );
}
