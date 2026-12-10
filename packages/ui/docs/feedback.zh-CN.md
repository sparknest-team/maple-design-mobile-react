# 通知偏好

```tsx
import { zhCN } from "@maple-design/ui-react/locale";
import { useState } from "react";

export default function NotificationSettings() {
  const [enabled, setEnabled] = useState(true);
  return (
    <MpLocaleProvider locale="zh-CN" messages={{ "zh-CN": zhCN }}>
      <MpTag checkable value={enabled} onChange={setEnabled} status="info">通知</MpTag>
      <MpAlert variant={enabled ? "default" : "text"} title="偏好设置" status={enabled ? "success" : "info"} closable>
        {enabled ? "已开启通知。" : "已关闭通知。"}
      </MpAlert>
    </MpLocaleProvider>
  );
}
```

## Alert API

使用 `status`（info、success、warning、danger、default）选择颜色与状态图标。default 使用信息图标，可通过 `showIcon={false}` 隐藏，或通过 `icon` 自定义。通过 `variant` 选择外观。默认值 `standard` 使用浅色背景和描边，`default` 为实色填充，`text` 为状态色文字，`outline` 为描边，`tonal` 为浅色填充。`banner` 移除边框和圆角，`center` 使内容居中，`color` 覆盖背景色，`elevation` 设置阴影。

用 `title` 设置标题，正文优先使用 `children`，其次使用 `message`。`action` 可放置额外操作。启用 `closable` 后，点击关闭控件或按 Enter、空格触发 `onClose`，节点移除后触发一次 `onClosed`。使用 `closeIcon` 自定义关闭图标。包根和组件子路径均导出 `alertProps`、`_AlertComponent`、`AlertProps`、`AlertInstance`、`AlertVariant` 和 `AlertStatus`。使用 `Alert.setPropsDefaults` 配置默认值。

## Tag

通过 `show` 和 `onShowChange` 控制显隐。首次渲染直接显示，之后切换时渐入或渐出。渐出中重新显示会保留原节点。可选标签支持回车和空格切换；加载时暂停选择并隐藏关闭按钮。

```tsx
import { useState } from "react";

export default function DeliveryTag() {
  const [visible, setVisible] = useState(true);
  return (
    <section>
      <button type="button" onClick={() => setVisible(shown => !shown)}>显示或隐藏标签</button>
      <MpTag show={visible} onShowChange={setVisible} closable checkable defaultValue={false}>
        加急配送
      </MpTag>
    </section>
  );
}
```
