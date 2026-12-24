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
        选择一个对比维度；其他配置和内容保持一致。输入类示例共享同一个值，便于比较外观。
      </p>
      <MpRadioGroup
        value={compareAxis}
        aria-label="对比配置"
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
                onClick={() => Message.info("发布成功")}
                onSelect={(_value, option) => Message.info(String(option.label))}
                content={
                  <>
                    <MpMenuOption label="保存草稿" value="draft" />
                    <MpMenuOption label="保存并发布" value="publish" />
                    <MpMenuOption label="暂无权限" value="restricted" disabled />
                  </>
                }
              >
                发布
              </MpSplitButton>
            </section>
          );
        })}
      </div>
    </MpSpace>
  );
}
