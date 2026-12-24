import { useState } from "react";
import Message from "@maple-design/ui-react/message";

type Status = "default" | "primary" | "secondary" | "tertiary" | "info" | "success" | "warning" | "danger";
type Size = "xs" | "sm" | "md" | "lg" | "xl";

const statuses: readonly Status[] = ["default", "primary", "secondary", "tertiary", "info", "success", "warning", "danger"];
const sizes: readonly Size[] = ["xs", "sm", "md", "lg", "xl"];
const compareFields = [
  { name: "status", values: statuses },
  { name: "size", values: sizes },
] as const;

export default function SplitButtonAppearance() {
  const [status, setStatus] = useState<Status>("default");
  const [size, setSize] = useState<Size>("md");
  const [compareAxis, setCompareAxis] = useState<"status" | "size">("status");

  const samples = compareFields.find(field => field.name === compareAxis)?.values ?? [];

  return (
    <MpSpace direction="column" align="flex-start" size={16}>
      <MpForm layout="vertical" model={{ status, size }}>
        <MpFormItem layout="vertical" size="sm" label="status">
          <MpSelect
            value={status}
            clearable={false}
            options={statuses.map(item => ({ label: item, value: item }))}
            aria-label="status"
            onValueChange={next => setStatus((next ?? "default") as Status)}
          />
        </MpFormItem>
        <MpFormItem layout="vertical" size="sm" label="size">
          <MpRadioGroup
            value={size}
            aria-label="size"
            options={sizes.map(item => ({ label: item, value: item }))}
            variant="enclosed"
            size="sm"
            onValueChange={next => setSize((next ?? "md") as Size)}
          />
        </MpFormItem>
      </MpForm>
      <p style={{ margin: 0 }}>
        Compare one dimension while keeping the other settings and content identical. Input specimens share the same
        value.
      </p>
      <MpRadioGroup
        value={compareAxis}
        aria-label="Compare configuration"
        options={compareFields.map(field => ({ label: field.name, value: field.name }))}
        onValueChange={next => setCompareAxis(next === "size" ? "size" : "status")}
      />
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 220px), 1fr))",
          gap: 20,
          minWidth: 0,
          maxWidth: "100%",
          width: "100%",
        }}
      >
        {samples.map(sample => {
          const currentStatus = compareAxis === "status" ? (sample as Status) : status;
          const currentSize = compareAxis === "size" ? (sample as Size) : size;
          return (
            <section key={sample} style={{ minWidth: 0 }}>
              <p style={{ margin: "0 0 8px" }}>
                <code>{compareAxis}={sample}</code>
              </p>
              <MpSplitButton
                placement="bottom-end"
                status={currentStatus}
                size={currentSize}
                onClick={() => Message.info("Published")}
                onSelect={(_value, option) => Message.info(String(option.label))}
                content={
                  <>
                    <MpMenuOption label="Save draft" value="draft" />
                    <MpMenuOption label="Save and publish" value="publish" />
                    <MpMenuOption label="Unavailable" value="restricted" disabled />
                  </>
                }
              >
                Publish
              </MpSplitButton>
            </section>
          );
        })}
      </div>
    </MpSpace>
  );
}
