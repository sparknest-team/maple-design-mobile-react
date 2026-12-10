# TimeRange

[时间文本输入](../../time/example/demos/TimeTextEntry.zh-CN.tsx)

在 `Form.Item` 中直接编辑时间范围时，条目标签会标注包含起止时间的分组。打开面板和自定义后缀按钮保留各自的操作。[自动标签与必填校验示例](../example/demos/TimeRangeForm.zh-CN.tsx)

[时间上下限](../example/demos/TimeBounds.zh-CN.tsx)

[选择与提交事件](../example/demos/SelectionEvents.zh-CN.tsx)

受控弹层在确认后保持打开时，同一份草稿只提交一次。重新选择时间后可以再次确认。[查看示例](../example/demos/RejectedClose.zh-CN.tsx)。

从只读切回编辑时，“此刻”会立即按当前本地时间和禁用规则更新。选择后需要确认才会提交。

[字段示例](../example/demos/TimeRangeExample.zh-CN.tsx)

通过 `separator` 设置开始和结束时间之间的文字。将字段放在 `Form.Item` 中可在保存前校验时间范围，也可以拦截清空后的无效草稿。[表单与自定义分隔符示例](../example/demos/DeliveryWindowForm.zh-CN.tsx)

双组滚轮上方的标题显示两端草稿。操作一侧滚轮后，「此刻」更新该端。

在 `rangeGrouping="endpoint"` 模式中，下划线标示正在编辑的一端。端点按钮显示时刻，空时刻显示「—」。无障碍描述区分开始和结束。

启用 `clearable` 后，`emptyValue` 可以传入函数。每次点击清空时才调用它。弹窗中点击取消会保留原值，点击确认才提交清空后的值。

受控字段和独立面板都可以用 `onValueChange(value)` 接收提交值。需要本地日期对象时可用 `onChange`。同时提供两个回调时，值更新先触发；取消弹层草稿不会提交。

设置 rangeGrouping="endpoint" 可分别编辑起点和终点，showNextDay 可标记跨午夜的时段。给表单字段设置 name 后，通过 FormData.getAll 依次取得两个端点。

在直接编辑模式下，`openTriggerTarget="icon"` 将鼠标打开面板的区域限定为触发图标。键盘用户仍可在输入框中按向下方向键打开面板。默认的 `"field"` 模式也支持选中文字进行复制。 [完整打开区域示例](../example/demos/OpenTriggerTarget.zh-CN.tsx)

输入框使用默认的面板选值方式时，可按回车或按下再松开空格打开面板。面板打开时，Tab 和 Shift+Tab 关闭面板并继续原生焦点导航。启用 `inputEditable` 后，空格用于输入文本，回车可提交已编辑的时间。

滚轮字段按传入顺序显示。请传入非空列表，每个字段名只写一次。例如，`timeFields={["minute", "hour"]}` 会将分钟列排在小时列前面。模型格式包含秒时，编辑这两列会保留当前选值中的秒。

“此刻”按钮的可访问名称包含当前端点。受控范围被清空后，可以用“此刻”先选一端。此时 onSelect 回调中的另一端时间和对应日期可能为空，选齐两端后才能确认。

独立面板的 `defaultValue` 用于首次选择。随后传入 `value` 再清空时，确认按钮会禁用，直到重新选好有效范围。

可从 `@maple-design/ui-react/time-range` 导入 `TimeRangeInstance` 和 `TimeRangePickerInstance`。字段 ref 提供 `focus()` 和 `blur()`，独立面板的 ref 指向根 `div`。

通过 `timeRangePickerProps` 定制面板的 `className`、`style` 和原生属性。在字段上设置 `format`、`min`、`max` 与回调。字段的 `popupContainer` 优先于 `popupProps.popupContainer`。

```tsx
import { useState } from "react";
import type { TimeRangeModelValue } from "@maple-design/ui-react/time-range";

export default function ServiceWindow() {
  const [window, setWindow] = useState<TimeRangeModelValue>(["22:00", "02:00"]);
  const [savedHours, setSavedHours] = useState("");
  return <div>
    <MpTimeRange aria-label="跨午夜服务时段" value={window} onValueChange={setWindow}
      clearable emptyValue={() => []} rangeGrouping="endpoint" format="HH:mm" step={{minute: 30}} showNextDay showNowButton={false}/>
    <form onSubmit={event => {
      event.preventDefault();
      const hours = new FormData(event.currentTarget).getAll("openingHours");
      setSavedHours(hours.join(" – "));
    }}>
      <MpTimeRange name="openingHours" required editMode="direct" rangeGrouping="endpoint" inputEditable format="HH:mm" defaultValue={["09:00", "17:30"]}
        renderSeparator={() => <span>至</span>}
        placeholder={["营业开始时间", "营业结束时间"]}/>
      <button type="submit">保存时段</button>
      <output>{savedHours}</output>
    </form>
    <output>{window?.join(" – ")}</output>
  </div>;
}
```

可以用 `TimeRangeEmits` 声明打开、清空等字段事件回调，用 `TimeRangeSlots` 声明自定义字段内容。独立面板对应的类型为 `TimeRangePickerEmits` 和 `TimeRangePickerSlots`。

## TimeRangePicker

[面板配置与交互示例](../example/demos/TimeRangePickerOptions.zh-CN.tsx)

[精确到秒的独立面板示例](../example/demos/TimeRangeSeconds.zh-CN.tsx)

直接编辑时，关闭面板后通过字段图标重新打开，默认编辑开始时间。从某个端点输入框打开时，会编辑对应端点。

[跨日提示与清空示例](../example/demos/OvernightRange.zh-CN.tsx)

## 聚焦起止时间

弹层中调用 `focus(1)` 聚焦结束时间轮，`focus(0)` 聚焦开始时间轮。确认才提交草稿，关闭后从普通字段重新打开会回到开始时间。[完整示例](../example/demos/TimeRangeEndpointFocus.zh-CN.tsx)
