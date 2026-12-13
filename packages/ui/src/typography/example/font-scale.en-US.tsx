import { useState } from "react";
import "@maple-design/ui-react/style";

const sizes = ["xs", "sm", "md", "lg"] as const;

export default function FontScale() {
  const [size, setSize] = useState<(typeof sizes)[number]>("md");
  return (
    <section aria-label="Mobile typography">
      <MpSpace direction="column" size={12}>
        <MpForm layout="vertical" size="sm">
          <MpFormItem label="Font size">
            <MpRadioGroup
              aria-label="Font size"
              variant="enclosed"
              size="sm"
              options={[...sizes]}
              value={size}
              onValueChange={next => {
                const value = sizes.find(option => option === next);
                if (value) setSize(value);
              }}
            />
          </MpFormItem>
        </MpForm>
        <p className="mp-text-1" style={{ margin: 0, fontSize: `var(--mp-font-size-${size})` }}>Sample text</p>
        <p className="mp-text-3" style={{ margin: 0, fontSize: "var(--mp-font-size-sm)" }}>Keep primary text readable and use smaller sizes for supporting text.</p>
      </MpSpace>
    </section>
  );
}
