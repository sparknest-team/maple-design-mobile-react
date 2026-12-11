import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

const variants = ["filled", "outline", "standard"] as const;
const sizes = ["xs", "sm", "md", "lg", "xl"] as const;

export default function DateRangeAppearanceComparison() {
  const [variant, setVariant] = useState<(typeof variants)[number]>("filled");
  const [size, setSize] = useState<(typeof sizes)[number]>("md");
  const [axis, setAxis] = useState<"variant" | "size">("variant");
  const [value, setValue] = useState<CalendarSelection>(["2026-10-23", "2026-10-25"]);
  const samples =
    axis === "variant"
      ? variants.map(sample => ({ label: sample, variant: sample, size }))
      : sizes.map(sample => ({ label: sample, variant, size: sample }));

  return (
    <MpSpace direction="column" size={16}>
      <MpForm layout="vertical">
        <MpFormItem layout="vertical" size="sm" label="variant">
          <MpRadioGroup
            aria-label="Variant"
            variant="button"
            size="sm"
            options={[...variants]}
            value={variant}
            onValueChange={next => {
              const found = variants.find(item => item === next);
              if (found) setVariant(found);
            }}
          />
        </MpFormItem>
        <MpFormItem layout="vertical" size="sm" label="size">
          <MpRadioGroup
            aria-label="Size"
            variant="button"
            size="sm"
            options={[...sizes]}
            value={size}
            onValueChange={next => {
              const found = sizes.find(item => item === next);
              if (found) setSize(found);
            }}
          />
        </MpFormItem>
      </MpForm>
      <p>Compare one dimension while keeping the other settings and content identical. Input specimens share the same value.</p>
      <MpRadioGroup
        aria-label="Compare configuration"
        options={[
          { label: "variant", value: "variant" },
          { label: "size", value: "size" },
        ]}
        value={axis}
        onValueChange={next => setAxis(next === "size" ? "size" : "variant")}
      />
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 260px), 1fr))",
          gap: 20,
          minWidth: 0,
          maxWidth: "100%",
        }}
      >
        {samples.map(sample => (
          <section key={`${axis}-${sample.label}`} aria-label={`${axis}=${sample.label}`} style={{ minWidth: 0 }}>
            <p style={{ margin: "0 0 8px" }}>
              <code>{`${axis}=${sample.label}`}</code>
            </p>
            <MpDateRange
              aria-label={`${axis}=${sample.label}`}
              editMode="popup"
              variant={sample.variant}
              size={sample.size}
              valueFormat="YYYY-MM-DD"
              value={value}
              onValueChange={setValue}
            />
          </section>
        ))}
      </div>
    </MpSpace>
  );
}
