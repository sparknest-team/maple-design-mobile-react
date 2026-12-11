# Ripple

Ripple 为现有 HTML 元素添加涟漪。将子函数收到的 ref 绑定到实际的交互元素，也可以调用 useRippleRef 并传入相同的 color 和 disabled 选项。关闭装饰后，宿主仍保留原生点击和键盘行为。Context.enableRipple 控制新波纹的创建，修改颜色会影响下次创建的波纹。

```tsx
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
        关闭此处涟漪
      </label>
      <MpRipple color="#4278cc" disabled={disabled}>
        {(ref) => (
          <button
            type="button"
            ref={ref}
            onClick={() => setCount((value) => value + 1)}
          >
            确认配送
          </button>
        )}
      </MpRipple>
      <output>确认次数 {count}</output>
      <button
        ref={slowRef}
        type="button"
        style={slowMotion}
        onClick={() => setCount((value) => value + 1)}
      >
        用慢速涟漪确认配送
      </button>
    </div>
  );
}
```

## CSS 变量

| CSS | 默认值 |
| --- | --- |
| `--mp-ripple-color` | `currentColor` |
| `--mp-ripple-cubic-bezier` | `cubic-bezier(0.68, 0.01, 0.62, 0.6)` |
| `--mp-ripple-expand-duration` | `200ms` |
| `--mp-ripple-fade-duration` | `140ms` |
