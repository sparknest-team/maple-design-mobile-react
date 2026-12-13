import { useState } from "react";
const sizes = ["xs", "sm", "md", "lg", "xl"] as const;
const modes = ["default", "fill", "line"] as const;
const types = ["circle", "wave", "cube", "rect", "disappear"] as const;
export default function ButtonLoadingGallery() {
  const [size, setSize] = useState<(typeof sizes)[number]>("md");
  const [mode, setMode] = useState<(typeof modes)[number]>("default");
  const [stacked, setStacked] = useState(false);

  return (
    <MpSpace direction="column" size={16}>
      <MpForm layout="vertical" size="sm">
        <MpFormItem label="Layout" field="mode">
          <MpRadioGroup
            value={mode}
            options={[...modes]}
            variant="enclosed"
            aria-label="Loading mode"
            onValueChange={(next) => {
              const selected = modes.find((item) => item === next);
              if (selected) setMode(selected);
            }}
          />
        </MpFormItem>
        <MpFormItem label="Size" field="size">
          <MpRadioGroup
            disabled={mode === "line"}
            value={size}
            options={[...sizes]}
            variant="enclosed"
            aria-label="Loading size"
            onValueChange={(next) => {
              const selected = sizes.find((item) => item === next);
              if (selected) setSize(selected);
            }}
          />
        </MpFormItem>
      </MpForm>
      <MpCheckbox
        checked={stacked}
        onValueChange={(next) => setStacked(next === true)}
      >
        Stack image and text (stacked)
      </MpCheckbox>
      {mode === "line" && (
        <p>
          Line mode shows a bottom progress line. Use loading-color to set its
          color. The loading-type and loading-size settings do not apply.
        </p>
      )}
      <MpSpace wrap>
        {(mode === "line" ? (["line"] as const) : types).map((type) => (
          <MpButton
            key={type}
            loading
            stacked={stacked}
            loadingType={type === "line" ? "circle" : type}
            loadingMode={mode}
            loadingSize={size}
            icon={
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                aria-hidden="true"
              >
                <path d="M8 1v14M1 8h14" stroke="currentColor" />
              </svg>
            }
          >
            {type}
          </MpButton>
        ))}
      </MpSpace>
    </MpSpace>
  );
}
