# 单选框

[API 参考](./api.zh-CN.md)

```tsx
import { useState } from "react";

export default function DeliverySpeed() {
  const [submitted, setSubmitted] = useState("");
  return <MpForm onSubmit={(_result, event) => {
    setSubmitted(String(new FormData(event.target as HTMLFormElement).get("delivery-speed") ?? ""));
  }}>
    <MpRadio.Group aria-label="配送速度" name="delivery-speed" defaultValue="standard">
      <MpRadio required value="standard">标准配送</MpRadio>
      <MpRadio value="express">加急配送</MpRadio>
    </MpRadio.Group>
    <MpButton htmlType="submit">保存配送方式</MpButton>
    <output>{submitted}</output>
  </MpForm>;
}
```

## 选择与键盘导航

在分组上传入 `value` 和 `onChange` 可控制选中项。使用 `defaultValue` 可以设置非受控分组的初始值。独立使用 Radio 时，`checked`（非受控为 `defaultChecked`）表示选中状态，`value` 标识该选项。选项值可以是字符串、有限数字或布尔值。为分组设置 `name` 后，选中的原生单选框会随表单提交。

按 Tab 进入分组时，焦点落在已选且可用的选项上。如果没有对应选项，焦点落在第一个可用选项。方向键按页面顺序移动，到达末尾后可回到开头。左右键跟随阅读方向，Home 和 End 跳到首尾可用选项。只读选项仍可获得焦点。选中状态由原生输入框表达。

设置 `variant="capsule"`、`variant="enclosed"` 或 `variant="outline"` 可使用分段或紧贴线框按钮外观。通过 `options` 传入选项，通过 `fieldNames` 映射业务字段。异步加载函数会收到查询文本和取消信号，更换数据源后旧请求不会覆盖当前选项。`readPretty` 显示选中项标签，`beforeCommit` 可在发布编辑结果前校验改动。

## 通过数据声明分组

```tsx
import { useState } from "react";

const pickupPoints = [
  { id: 0, title: "集市" },
  { id: 1, title: "车站" },
  { id: 2, title: "机场", closed: true },
];

export default function PickupOptions() {
  const [pickupId, setPickupId] = useState(0);

  return (
    <section>
      <p>配送时段</p>
      <MpRadio.Group aria-label="配送时段" defaultValue="上午" options={["上午", "下午"]} />
      <p>自提点</p>
      <MpRadio.Group
        aria-label="自提点"
        value={pickupId}
        onChange={value => { if (typeof value === "number") setPickupId(value); }}
        options={pickupPoints}
        fieldNames={{ value: "id", label: "title", disabled: "closed" }}
        renderLabel={({ data, checked }) => checked ? <strong>{String(data.label)}</strong> : String(data.label)}
      />
      <output>已选自提点编号: {pickupId}</output>
    </section>
  );
}
```

## 分组归属与表单状态

子项默认加入所在分组。分组可以显式设置 `disabled={false}`、`readOnly={false}` 或 `error={false}`，覆盖从表单继承的对应状态。分组启用某项限制后，子项无法单独关闭它。

需要子项独立取值并直接继承表单状态时，在首次渲染传入 `uninjectGroupContext`。这个选项在挂载时确定。如果需要在独立和分组模式之间切换，请更换子项的 React `key` 以重新挂载。

受控模式下，用 `onChange` 更新绑定值。它会在 `onChange` 之前收到本次操作提出的新值。

## 只读与异步选项

进入只读时取消选项请求，恢复编辑后重新加载。迟到的结果不会改写选项；新的结果仍按外部最新值回显。 [查看双语示例](#components/radio)
