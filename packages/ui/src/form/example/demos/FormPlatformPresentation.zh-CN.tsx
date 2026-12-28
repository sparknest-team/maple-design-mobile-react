import { useState } from "react";

type DateOrTimeValue = string | number | Date | (string | number | Date | null | undefined)[] | null | undefined;

type PlatformModel = {
  title: string;
  department: string;
  date: DateOrTimeValue;
  time: string | number | Date | null | undefined;
};

const initialModel = (): PlatformModel => ({
  title: "设备巡检",
  department: "design",
  date: undefined,
  time: undefined,
});

const departments = [
  { value: "dev", label: "研发部" },
  { value: "design", label: "设计部" },
  { value: "ops", label: "运营部" },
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
      <p style={{ margin: 0 }}>选择“研发部”：先关闭（取消），再重选并确认，观察已提交模型。</p>
      <MpForm model={model} layout="vertical">
        <MpFormItem label="任务名称" field="title">
          <MpInput
            value={model.title}
            editMode="direct"
            placeholder="输入任务名称"
            onValueChange={(v) => setModel((prev) => ({ ...prev, title: v ?? "" }))}
          />
        </MpFormItem>
        <MpFormItem label="负责部门" field="department">
          <MpSelect
            value={model.department}
            options={departments}
            editMode="popup"
            placeholder="选择部门"
            onValueChange={(v) =>
              setModel((prev) => ({ ...prev, department: typeof v === "string" ? v : "" }))
            }
          />
        </MpFormItem>
        <MpFormItem label="执行日期" field="date">
          <MpDate
            value={model.date}
            valueFormat="YYYY-MM-DD"
            editMode="popup"
            placeholder="选择日期"
            onValueChange={(v) => setModel((prev) => ({ ...prev, date: v }))}
          />
        </MpFormItem>
        <MpFormItem label="执行时间" field="time">
          <MpTime
            value={model.time}
            format="HH:mm"
            editMode="popup"
            placeholder="选择时间"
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
        <strong>已提交模型</strong>
        <output
          aria-label="已提交模型"
          role="status"
          style={{ display: "block", marginTop: 8, overflowWrap: "anywhere", fontSize: 12 }}
        >
          {committed}
        </output>
      </div>
      <MpButton onClick={() => setModel(initialModel())}>重置本例</MpButton>
    </MpSpace>
  );
}
