import { useState } from "react";
import "@maple-design/ui-react/style";

const sizes = ["xs", "sm", "md", "lg"] as const;

export default function FontScale() {
  const [size, setSize] = useState<(typeof sizes)[number]>("md");
  return (
    <section aria-label="移动端排版">
      <MpSpace direction="column" size={12}>
        <MpForm layout="vertical" size="sm">
          <MpFormItem label="字号">
            <MpRadioGroup
              aria-label="字号"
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
        <p className="mp-text-1" style={{ margin: 0, fontSize: `var(--mp-font-size-${size})` }}>正文字号</p>
        <p className="mp-text-3" style={{ margin: 0, fontSize: "var(--mp-font-size-sm)" }}>主要文字保持清晰，辅助文字可以使用较小字号。</p>
      </MpSpace>
    </section>
  );
}
