import { useState, type MouseEvent } from "react";

export default function DemoCustomClearIcon() {
  const [customClearValue, setCustomClearValue] = useState("Clear me");
  return (
    <MpInput
      value={customClearValue}
      onValueChange={(next) => setCustomClearValue(next ?? "")}
      clearable
      placeholder="Clearable text"
      renderClearIcon={({ clear, buttonProps }) => (
        <MIconError
          role="button"
          tabIndex={0}
          aria-label={buttonProps["aria-label"]}
          style={{ cursor: "pointer" }}
          onMouseDown={(event) =>
            buttonProps.onMouseDown?.(
              event as unknown as MouseEvent<HTMLButtonElement>,
            )
          }
          onClick={(event) =>
            clear(event as unknown as MouseEvent<HTMLButtonElement>)
          }
        />
      )}
    />
  );
}
