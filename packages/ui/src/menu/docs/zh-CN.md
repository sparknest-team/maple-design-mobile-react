# 菜单

[API 参考](./api.zh-CN.md)

子菜单跟随触发项的阅读方向。RTL 下按左键进入子菜单，按右键返回触发项。菜单打开期间切换方向，弹出位置和方向键随之更新。焦点位于菜单内的文本框时，Home 和 End 保留原生光标移动行为。

在选项数据上设置 `ripple: false` 可关闭该项的按压水波。选项变为禁用时，正在显示的水波会清除。

```tsx
import { useState } from "react";

export default function ExportMenu() {
  const [format, setFormat] = useState("CSV");
  return <section>
    <MpMenu modelValue={format} options={[
      {label:"CSV", value:"CSV"}, {label:"PDF", value:"PDF"}
    ]} onSelect={value => setFormat(String(value))}>
      <button type="button">导出格式</button>
    </MpMenu>
    <output>已选格式 {format}</output>
  </section>;
}
```

`popupMaxHeight` 控制根菜单和各级子菜单的高度。Escape 请求关闭根菜单时触发 `onKeyEscape`。当子菜单在最上层时，Escape 先关闭该子菜单。
