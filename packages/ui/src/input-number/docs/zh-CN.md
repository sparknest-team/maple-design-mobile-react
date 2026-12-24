# 订购数量

受控用法可通过 `onValueChange(value)` 接收数值。直接编辑默认在提交时更新，设置 `modelEvent="input"` 后，有效数字可在输入时更新。弹层草稿在确认后更新。若同时提供 `onChange(value, event)`，值回调先触发。

输入法组合期间保留原生输入文本，组合结束后才解析。若编辑在组合期间变为只读或禁用，未完成的文本会被丢弃，迟到的组合事件不会更新数值。

输入数量后按 Enter 提交。长按增减按钮可连续步进。清空后数量为 null。


弹层会保留单独的草稿。确认后更新已保存数量，取消后保留原值。 取消也会停止本次长按步进，并丢弃已排队但尚未处理的输入。受控弹层保持打开时，可以继续编辑。

通过 `instanceRef` 可以打开弹层并选中文字。普通 `ref` 指向已挂载的原生输入框。

```tsx
import { useRef, useState } from "react";
import { type InputNumberHandle, type InputNumberValue } from "@maple-design/ui-react/input-number";

export default function OrderQuantity() {
  const editor = useRef<InputNumberHandle>(null);
  const [quantity, setQuantity] = useState<InputNumberValue>(2);
  return (
    <>
    <MpInputNumber name="quantity" required inputMode="numeric" aria-label="订购数量" mode="button" min={0} max={20}
      value={quantity} onValueChange={setQuantity} clearable emptyValue={null}
      renderClearIcon={({ clear }) => (
        <MpButton htmlType="button" aria-label="清空数量" onMouseDown={event => event.preventDefault()} onClick={clear}>
          <span aria-hidden="true">×</span>
        </MpButton>
      )} />
    <MpButton onClick={() => editor.current?.select()}>选中已保存数量</MpButton>
    <MpInputNumber name="editedQuantity" inputMode="numeric" instanceRef={editor} aria-label="编辑订购数量" editMode="popup" mode="input"
      min={0} max={20} value={quantity} onValueChange={setQuantity} />
    <MpInputNumber readPretty value={quantity}
      renderRead={(_,text) => <output>已保存数量：{text || "未填写"}</output>} />
    </>
  );
}
```

默认的 `mode="embed"` 在输入框内提供上下箭头。`mode="button"` 将减号和加号分列两侧，`mode="input"` 隐藏步进按钮。默认在按 Enter 或离开输入框时提交手输的数值；设置 `modelEvent="input"` 后，输入有效数值就会触发 `onChange`。

按住步进按钮 800 毫秒后开始连续调整，每隔 150 毫秒步进一步。按方向键或切换至另一个步进按钮时，之前的长按立即结束。设置 `press={false}` 可关闭长按重复。

使用 `parser` 移除输入中的单位或分隔符，再用 `formatter` 设置显示文本。例如，`parser={text => text.replace(/,/g, "")}` 可接受带千分位逗号的粘贴内容。若在 `beforeCommit` 等待期间修改 `emptyValues` 的内容，组件会取消本次提交并重新显示当前值。

可用 `InputNumberEmits` 标注 `onInput`、`onStep` 等回调，用 `InputNumberSlots` 标注加减按钮图标等内容。`instanceRef` 使用 `InputNumberExpose` 类型，其中的 `inputRef` 在输入框挂载后指向原生元素。

可在[受控编辑事件示例](../example/demos/ControlledEvents.zh-CN.tsx)中对照父组件接受更新和保持固定值时的事件顺序。

[数值边界示例](../example/demos/NumberBoundaries.zh-CN.tsx)演示极小步长、负数上限、边界精度和金额格式化。

直接编辑时，若 `beforeCommit` 抛出异常或返回拒绝的 Promise，输入框恢复已保存的值，并通过 `onCommitError` 传出原始错误。使用 `editMode="popup"` 时，面板显示错误并保留草稿，用户可再次确认以重试。

延迟编辑开启 `clearable` 后，面板底部的清空操作会将草稿重置为 `emptyValue`，省略时回到 `defaultValue`。确认后才更新已保存的值，取消则保留原值。

[API 参考](api.zh-CN.md)
