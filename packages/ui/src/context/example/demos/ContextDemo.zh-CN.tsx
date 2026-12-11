import { useEffect, useRef } from "react";
import Context, { useUIContext } from "@maple-design/ui-react/context";

export default function RipplePreference() {
  const { enableRipple: enabled } = useUIContext();
  const original = useRef<boolean | undefined>(undefined);
  useEffect(() => {
    return () => {
      if (original.current !== undefined)
        Context.enableRipple = original.current;
    };
  }, []);
  function change(enabled: boolean) {
    original.current ??= Context.enableRipple;
    Context.enableRipple = enabled;
  }
  return (
    <div>
      <label>
        <input
          type="checkbox"
          checked={enabled}
          onChange={(event) => change(event.target.checked)}
        />
        启用涟漪效果
      </label>
      <MpButton>预览涟漪</MpButton>
    </div>
  );
}
