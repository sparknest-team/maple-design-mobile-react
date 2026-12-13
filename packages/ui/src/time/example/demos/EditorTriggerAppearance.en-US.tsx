import { useState } from "react";

const sizes = ["xs", "sm", "md", "lg", "xl"] as const;

export default function EditorTriggerAppearance() {
  const [size, setSize] = useState<(typeof sizes)[number]>("md");
  const [loading, setLoading] = useState(false);

  return (
    <MpSpace direction="column" size={12} style={{ width: "100%" }}>
      <MpFormItem layout="vertical" size="sm" label="Field size">
        <MpRadioGroup
          value={size}
          onValueChange={next => {
            const matched = sizes.find(option => option === next);
            if (matched) setSize(matched);
          }}
          aria-label="Field size"
          options={sizes.map(option => ({ label: option.toUpperCase(), value: option }))}
          variant="enclosed"
          size="sm"
        />
      </MpFormItem>
      <MpCheckbox checked={loading} onValueChange={v => setLoading(v === true)}>Show loading feedback</MpCheckbox>
      <MpForm size={size}>
        <MpForm.Item label="Appointment date">
          <MpDate editMode="popup" defaultValue="2026-12-05" loading={loading} />
        </MpForm.Item>
        <MpForm.Item label="Appointment date range">
          <MpDateRange editMode="popup" defaultValue={["2026-12-05", "2026-12-06"]} loading={loading} />
        </MpForm.Item>
        <MpForm.Item label="Pickup time">
          <MpTime editMode="popup" defaultValue="09:00" loading={loading} format="HH:mm" />
        </MpForm.Item>
        <MpForm.Item label="Pickup window">
          <MpTimeRange editMode="popup" defaultValue={["09:00", "18:00"]} loading={loading} format="HH:mm" />
        </MpForm.Item>
      </MpForm>
    </MpSpace>
  );
}
