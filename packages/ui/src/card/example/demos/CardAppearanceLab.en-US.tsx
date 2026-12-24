import { useState } from "react";
import type { CardSize, CardVariant } from "@maple-design/ui-react/card";

const compareFields = [
  { name: "variant", values: ["default", "outline", "tonal"] as const },
  { name: "size", values: ["xs", "sm", "md", "lg", "xl"] as const },
  { name: "elevation", values: [0, 2, 6] as const },
] as const;

type CompareAxis = (typeof compareFields)[number]["name"];

export default function CardAppearanceLab() {
  const [appearance, setAppearance] = useState<{
    variant: CardVariant;
    size: CardSize;
    elevation: number;
  }>({
    variant: "default",
    size: "md",
    elevation: 2,
  });
  const [compareAxis, setCompareAxis] = useState<CompareAxis>("variant");
  const comparedOptions =
    compareFields.find((field) => field.name === compareAxis)?.values ?? [];

  return (
    <MpSpace direction="column" size={16}>
      <MpForm layout="vertical">
        <MpFormItem layout="vertical" size="sm" label="variant">
          <MpRadioGroup
            value={appearance.variant}
            aria-label="variant"
            options={[
              { label: "default", value: "default" },
              { label: "outline", value: "outline" },
              { label: "tonal", value: "tonal" },
            ]}
            variant="enclosed"
            size="sm"
            onValueChange={(next) => {
              if (next === "default" || next === "outline" || next === "tonal") {
                setAppearance((prev) => ({ ...prev, variant: next }));
              }
            }}
          />
        </MpFormItem>
        <MpFormItem layout="vertical" size="sm" label="size">
          <MpRadioGroup
            value={appearance.size}
            aria-label="size"
            options={[
              { label: "xs", value: "xs" },
              { label: "sm", value: "sm" },
              { label: "md", value: "md" },
              { label: "lg", value: "lg" },
              { label: "xl", value: "xl" },
            ]}
            variant="enclosed"
            size="sm"
            onValueChange={(next) => {
              if (next === "xs" || next === "sm" || next === "md" || next === "lg" || next === "xl") {
                setAppearance((prev) => ({ ...prev, size: next }));
              }
            }}
          />
        </MpFormItem>
        <MpFormItem label="elevation">
          <MpRadioGroup
            value={appearance.elevation}
            aria-label="elevation"
            options={[
              { label: "0", value: 0 },
              { label: "2", value: 2 },
              { label: "6", value: 6 },
            ]}
            onValueChange={(next) => {
              if (typeof next === "number") {
                setAppearance((prev) => ({ ...prev, elevation: next }));
              }
            }}
          />
        </MpFormItem>
      </MpForm>
      <p style={{ margin: 0 }}>
        Compare one dimension while keeping the other settings and content identical. Input specimens share the same value.
      </p>
      <MpRadioGroup
        value={compareAxis}
        aria-label="Compare configuration"
        options={compareFields.map((field) => ({ label: field.name, value: field.name }))}
        onValueChange={(next) => {
          if (next === "variant" || next === "size" || next === "elevation") {
            setCompareAxis(next);
          }
        }}
      />
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 220px), 1fr))",
          gap: 20,
          minWidth: 0,
          maxWidth: "100%",
        }}
      >
        {comparedOptions.map((sample) => (
          <section key={String(sample)} style={{ minWidth: 0 }}>
            <p style={{ margin: "0 0 8px" }}>
              <code>
                {compareAxis}={String(sample)}
              </code>
            </p>
            <MpCard
              title="Project overview"
              description="Keep the team informed."
              {...appearance}
              {...({ [compareAxis]: sample } as Partial<typeof appearance>)}
            />
          </section>
        ))}
      </div>
    </MpSpace>
  );
}
