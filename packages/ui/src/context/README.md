# Context

Context 控制新涟漪的创建和下次打开浮层的层级。默认值为 enableRipple = true 和 zIndex = 2000。在应用启动时调整 zIndex 可让后续浮层显示在指定层之上。关闭涟漪后，已经开始的波纹会继续播放至结束。

```tsx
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
```
