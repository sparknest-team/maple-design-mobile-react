import { useState, type CSSProperties } from "react";
import { useRippleRef } from "@maple-design/ui-react/ripple";

const slowMotion = {
  "--mp-ripple-expand-duration": "600ms",
  "--mp-ripple-fade-duration": "800ms",
} as CSSProperties;

export default function RippleCounter() {
  const [count, setCount] = useState(0);
  const [disabled, setDisabled] = useState(false);
  const slowRef = useRippleRef<HTMLButtonElement>({ disabled });
  return (
    <div>
      <label>
        <input
          type="checkbox"
          checked={disabled}
          onChange={(event) => setDisabled(event.target.checked)}
        />
        Disable this ripple
      </label>
      <MpRipple color="#4278cc" disabled={disabled}>
        {(ref) => (
          <button
            type="button"
            ref={ref}
            onClick={() => setCount((value) => value + 1)}
          >
            Confirm delivery
          </button>
        )}
      </MpRipple>
      <output>Confirmations {count}</output>
      <button
        ref={slowRef}
        type="button"
        style={slowMotion}
        onClick={() => setCount((value) => value + 1)}
      >
        Confirm with a slower ripple
      </button>
    </div>
  );
}
