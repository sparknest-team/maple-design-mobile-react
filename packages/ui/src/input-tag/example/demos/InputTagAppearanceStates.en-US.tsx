import { useState } from "react";
import { enUS } from "@maple-design/ui-react/locale";

type TagInputSize = "xs" | "sm" | "md" | "lg" | "xl";

const sizes: readonly TagInputSize[] = ["xs", "sm", "md", "lg", "xl"];

export default function InputTagAppearanceStates() {
  const [size, setSize] = useState<TagInputSize>("md");
  const [suppress, setSuppress] = useState(false);

  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <div style={{ display: "grid", gap: 24, minWidth: 0, maxWidth: "100%" }}>
        <section style={{ minWidth: 0, maxWidth: "100%" }}>
          <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>size</h4>
          <MpSpace direction="column" size="lg">
            <MpRadioGroup
              value={size}
              variant="enclosed"
              aria-label="Tag input size"
              onValueChange={value => setSize((value ?? "md") as TagInputSize)}
            >
              {sizes.map(item => (
                <MpRadio key={item} value={item}>
                  {item}
                </MpRadio>
              ))}
            </MpRadioGroup>
            <MpInputTag
              aria-label="Size sample tags"
              defaultValue={["one"]}
              placeholder="Please enter something"
              size={size}
              clearable
            />
          </MpSpace>
        </section>

        <section style={{ minWidth: 0, maxWidth: "100%" }}>
          <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>status</h4>
          <MpSpace direction="column" size="lg">
            <MpInputTag aria-label="Disabled tags" defaultValue={["test"]} placeholder="Please Enter" disabled />
            <MpInputTag aria-label="Read-only tags" defaultValue={["test"]} placeholder="Please Enter" readOnly />
            <MpInputTag aria-label="Error tags" defaultValue={["test"]} placeholder="Please Enter" status="danger" />
            <MpCheckbox checked={suppress} onValueChange={checked => setSuppress(Boolean(checked))}>
              Override inherited error appearance
            </MpCheckbox>
            <MpForm.Item validateStatus="danger" help="Review the tags.">
              <MpInputTag
                aria-label="Tags for review"
                defaultValue={["Review"]}
                status={suppress ? "default" : undefined}
                aria-invalid="grammar"
              />
            </MpForm.Item>
          </MpSpace>
        </section>
      </div>
    </MpLocaleProvider>
  );
}
