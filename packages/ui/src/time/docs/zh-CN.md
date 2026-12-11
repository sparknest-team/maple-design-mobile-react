# Time

[时间文本输入](../example/demos/TimeTextEntry.zh-CN.tsx)

`emptyValues` 指定哪些模型值视为空，`emptyValue` 指定清空时提交的值。字段的空值列表会覆盖 Form.Item 与 Form 的配置，必填校验也使用这份列表。[必填时间与自定义空值](../example/demos/RequiredTime.zh-CN.tsx)

[时间上下限](../example/demos/TimeBounds.zh-CN.tsx)

[选择与提交事件](../example/demos/SelectionEvents.zh-CN.tsx)

受控弹层在确认后保持打开时，同一份草稿只提交一次。重新选择时间后可以再次确认。[查看示例](../example/demos/RejectedClose.zh-CN.tsx)。

从只读切回编辑时，“此刻”会立即按当前本地时间和禁用规则更新。选择后需要确认才会提交。

[字段示例](../example/demos/TimeExample.zh-CN.tsx)

启用 `clearable` 后，`emptyValue` 可以传入函数。每次点击清空时才调用它。弹窗中点击取消会保留原值，点击确认才提交清空后的值。

受控字段和独立面板都可以用 `onValueChange(value)` 接收提交值。需要本地日期对象时可用 `onChange`。同时提供两个回调时，值更新先触发；取消弹层草稿不会提交。

用 format="HH:mm" 显示时分，min 和 max 限定可选时段，step 设置分钟间隔。将 onChange 返回的值写回 value 可以维护受控的取件时间。

在直接编辑模式下，`openTriggerTarget="icon"` 将鼠标打开面板的区域限定为触发图标。键盘用户仍可在输入框中按向下方向键打开面板。默认的 `"field"` 模式也支持选中文字进行复制。 [完整打开区域示例](../example/demos/OpenTriggerTarget.zh-CN.tsx)

输入框使用默认的面板选值方式时，可按回车或按下再松开空格打开面板。面板打开时，Tab 和 Shift+Tab 关闭面板并继续原生焦点导航。启用 `inputEditable` 后，空格用于输入文本，回车可提交已编辑的时间。

滚轮字段按传入顺序显示。请传入非空列表，每个字段名只写一次。例如，`timeFields={["minute", "hour"]}` 会将分钟列排在小时列前面。模型格式包含秒时，编辑这两列会保留当前选值中的秒。

独立面板的 `defaultValue` 用于首次选择。随后传入 `value` 再清空时，确认按钮会禁用，直到重新选好有效时间。

可从 `@maple-design/ui-react/time` 导入 `TimeInstance` 和 `TimePickerInstance`。字段 ref 提供 `focus()` 和 `blur()`，独立面板的 ref 指向根 `div`。

通过 `timePickerProps` 定制面板的 `className`、`style` 和原生属性。在字段上设置 `format`、`min`、`max` 与回调。字段的 `popupContainer` 优先于 `popupProps.popupContainer`。

```tsx
import { useState } from "react";
import type { TimeModelValue } from "@maple-design/ui-react/time";

export default function PickupTime() {
  const [value, setValue] = useState<TimeModelValue>("09:30");
  return <div>
    <label htmlFor="pickup-time">取件时间</label>
    <MpTime name="pickupTime" required editMode="direct" id="pickup-time" value={value} onValueChange={setValue} format="HH:mm"
      renderSuffixIcon={({popupOpen}) => <span aria-hidden="true">{popupOpen ? "▴" : "▾"}</span>}
      min="09:00" max="17:30" step={{minute: 15}} showNowButton={false}/>
    <MpTime aria-label="预约送达时间" defaultValue="14:00" format="HH:mm"
      min="13:00" max="18:00" step={{minute: 30}} showNowButton={false}/>
    <output>{typeof value === "string" ? value : ""}</output>
  </div>;
}
```

可以用 `TimeEmits` 声明打开、清空等字段事件回调，用 `TimeSlots` 声明自定义字段内容。独立面板对应的类型为 `TimePickerEmits` 和 `TimePickerSlots`。

## TimePicker

[面板配置与交互示例](../example/demos/TimePickerOptions.zh-CN.tsx)

可在独立面板中选择草稿、用外部值替换草稿，再切换为选择后立即提交。 [完整确认示例](../example/demos/TimePanelDemo.zh-CN.tsx)

[动态步长与受控确认示例](../example/demos/DynamicTimeSteps.zh-CN.tsx)

[默认值和受控面板](../example/demos/TimeFieldDefaultState.zh-CN.tsx)
