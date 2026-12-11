# 开关

[API 参考](./api.zh-CN.md)

```tsx
import { useState } from "react";

export default function DeliveryUpdates() {
  const [enabled, setEnabled] = useState(false);
  return (
    <label>
      配送通知
      <MpSwitch value={enabled} onValueChange={next => setEnabled(next === true)}
        aria-label="配送通知" checkedText="已开启" uncheckedText="已关闭" />
    </label>
  );
}
```

## 确认后保存

```tsx
import { useState } from "react";
import { type SwitchValue } from "@maple-design/ui-react/switch";

export default function DeliveryEditor() {
  const [setting, setSetting] = useState<SwitchValue | null>(null);
  return (
    <section>
      <MpSwitch aria-label="配送通知" editMode="popup" clearable emptyValue={null}
        emptyText="未设置" checkedValue="已开启" uncheckedValue="已关闭"
        value={setting} onValueChange={setSetting} />
      <p>当前设置</p>
      <MpSwitch readPretty aria-label="当前设置" emptyText="未设置" value={setting} />
    </section>
  );
}
```

从包根入口或 `/switch` 子路径导入 `switchProps`。可用 `Switch.setPropsDefaults({ variant: "round" })` 设置默认造型，单个开关仍可通过 `variant` 覆盖。

造型支持 `circle`（默认）、`round`、`line` 和 `tonal`，尺寸支持 `sm`、`md` 和 `lg`。小尺寸或线形开关会隐藏 `checkedText` 和 `uncheckedText`。可为开关提供“配送通知”这样的可访问名称，使其在开启和关闭时保持一致。

## 等待中的切换

在 `beforeChange` 等待期间传入或移除受控值，即使开关显示的状态相同，也会取消这次切换并令 `signal.aborted` 变为 `true`。仅替换守卫函数时，当前检查继续运行。通过后会调用最新的 `onChange`，下次操作使用新守卫。

## 自定义必填空值

在必填字段上配置组件的 `emptyValues`，可以将未勾选的 `false` 或未分配的 `0` 视为空。表单仍保留原始模型值。

[查看完整示例](../example/demos/ChoiceRequiredValues.zh-CN.tsx)
