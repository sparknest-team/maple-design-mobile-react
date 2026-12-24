# Hover

将 Hover 子函数收到的 ref 绑定到 HTML 元素。value 可传入 CSS 属性对象，或接收进入与离开状态的回调。device 可指定 desktop 或 mobile。将 Hover.Overlay 放在已定位的宿主中，分别传入 hovering 和 focusing，即可单独控制悬停与焦点反馈。

```tsx
import { useState } from "react";
import { useHoverOverlay } from "@maple-design/ui-react/hover";

export default function DeliveryHover() {
  const { hovering, handleHovering } = useHoverOverlay();
  const [focused, setFocused] = useState(false);
  const [open, setOpen] = useState(false);
  return (
    <div>
      <MpHover value={handleHovering}>
        {(ref) => (
          <MpPaper
            ref={ref}
            role="button"
            tabIndex={0}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
            style={{ position: "relative", padding: "8px 12px", cursor: "pointer" }}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
          >
            配送详情
            <MpHover.Overlay hovering={hovering} focusing={focused} />
          </MpPaper>
        )}
      </MpHover>
      {open && <p>配送需要两个工作日。</p>}
      <MpHover
        device="desktop"
        value={{ color: "teal", textDecoration: "underline" }}
      >
        {(ref) => <span ref={ref}>配送范围</span>}
      </MpHover>
    </div>
  );
}
```

鼠标离开、切换设备条件或卸载宿主时，Hover 恢复原有行内值和优先级。悬停与键盘焦点可分别控制。设备条件根据宿主文档的用户代理判断。 HoverOverlay.setPropsDefaults 可设置 hovering 和 focusing 默认值，实例上显式传入的值优先。

## CSS 变量

| CSS | 默认值 |
| --- | --- |
| `--mp-hover-overlay-opacity` | `0.04` |
| `--mp-hover-overlay-focusing-opacity` | `0.12` |
| `--mp-hover-transition-duration` | `var(--mp-sys-motion-duration-fast)` |
