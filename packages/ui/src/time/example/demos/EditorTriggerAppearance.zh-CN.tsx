import { useState } from "react";

const sizes = ["xs", "sm", "md", "lg", "xl"] as const;

export default function EditorTriggerAppearance() {
  const [size, setSize] = useState<(typeof sizes)[number]>("md");
  const [loading, setLoading] = useState(false);

  return (
    <MpSpace direction="column" size={12} style={{ width: "100%" }}>
      <MpFormItem layout="vertical" size="sm" label="字段尺寸">
        <MpRadioGroup
          value={size}
          onValueChange={next => {
            const matched = sizes.find(option => option === next);
            if (matched) setSize(matched);
          }}
          aria-label="字段尺寸"
          options={sizes.map(option => ({ label: option.toUpperCase(), value: option }))}
          variant="enclosed"
          size="sm"
        />
      </MpFormItem>
      <MpCheckbox checked={loading} onValueChange={v => setLoading(v === true)}>显示加载反馈</MpCheckbox>
      <MpForm size={size}>
        <MpForm.Item label="预约日期">
          <MpDate editMode="popup" defaultValue="2026-12-05" loading={loading} />
        </MpForm.Item>
        <MpForm.Item label="预约日期范围">
          <MpDateRange editMode="popup" defaultValue={["2026-12-05", "2026-12-06"]} loading={loading} />
        </MpForm.Item>
        <MpForm.Item label="取件时间">
          <MpTime editMode="popup" defaultValue="09:00" loading={loading} format="HH:mm" />
        </MpForm.Item>
        <MpForm.Item label="取件时段">
          <MpTimeRange editMode="popup" defaultValue={["09:00", "18:00"]} loading={loading} format="HH:mm" />
        </MpForm.Item>
      </MpForm>
    </MpSpace>
  );
}
