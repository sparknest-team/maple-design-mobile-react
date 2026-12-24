# 配送备注

使用 `onClickCapture` 和 `onClick` 监听字段及其前后缀的点击。清除按钮的点击会经过捕获阶段，随后停止冒泡。通过 textarea ref 访问原生文本框，通过 `event.target` 获取实际点击的元素。 前后缀通过 Portal 挂载到字段外时，在浮层操作按钮上绑定自己的点击回调。字段回调只接收其 DOM 内的点击。

在弹窗底部点击清空会将草稿恢复为 `defaultValue`。确认后才保存，取消会保留原值。直接编辑模式默认清空为一个空字符串。两种模式都可以用 `emptyValue` 指定清空结果。

可用 `onValueChange(value)` 更新受控值。直接输入时，它先于 `onChange` 触发；使用弹层编辑时，只有确认后的值才会传给父组件。

父组件传入 `value` 后，移除该属性或将其设为 `undefined`，输入框会从空值开始非受控编辑。切换本身不会触发 `onChange`。

设置 `modelModifiers={{ trim: true }}` 后，`onChange` 接收去掉首尾空格的文本。非受控输入框在提交前保留编辑中的空格。使用输入法时，候选词确认后才应用长度限制并去除首尾空格。

从包根入口或 `/textarea` 可导入属性定义 `textareaProps`。在应用入口调用 `Textarea.setPropsDefaults({ rows: 4 })` 设置默认值。字段显式传值可覆盖该设置，用 `undefined` 恢复原默认值。

按 Enter 可换行。直接编辑时，离开文本域会提交更改。通过 ref 可以聚焦、失焦或选中原生文本域中的文字。

通过 `name` 和 `wrap` 指定原生表单字段名和换行方式。事件处理函数直接传给 Textarea，原生文本域使用 `autocomplete="off"`。

弹层编辑时，点击清空只更新草稿。取消后再次打开会恢复原文，确认后才会通过 `onChange` 提交 `emptyValue`。若使用自定义空值字符串，可将它加入 `emptyValues`，让输入框在下次打开时显示为空。

```tsx
import { useState } from "react";

export default function DeliveryInstructions() {
  const [notes, setNotes] = useState<string | null>("");
  const [submitted, setSubmitted] = useState("");
  return (
    <MpForm model={{ deliveryNotes: notes }} onSubmit={() => setSubmitted(notes ?? "")}>
      <MpTextarea aria-label="配送备注" placeholder="请输入配送时间或门禁说明" hint={false}
        name="deliveryNotes" wrap="soft"
        value={notes} onValueChange={setNotes} autoSize={{ minRows: 2, maxRows: 5 }}
        maxLength={120} showWordLimit clearable
        wordLength={text => Array.from(text).length}
        wordSlice={(text, limit) => Array.from(text).slice(0, limit).join("")}
        renderClearIcon={({ clear, buttonProps }) => (
          <MIconError
            role="button"
            tabIndex={0}
            aria-label="清空配送备注"
            onMouseDown={event => buttonProps.onMouseDown?.(event as unknown as React.MouseEvent<HTMLButtonElement>)}
            onClick={event => clear(event as unknown as React.MouseEvent<HTMLButtonElement>)}
          />
        )} />
      <MpButton htmlType="submit">提交配送备注</MpButton>
      <output aria-live="polite" style={{ whiteSpace: "pre-line" }}>{submitted}</output>
    </MpForm>
  );
}
```

## 多行包裹编号

每行输入一个包裹编号，仅保留数字和换行。在第二行中间输入字母，再输入数字，可以从原位继续编辑。

```tsx
import { useState } from "react";

export default function ParcelNumbers() {
  const [numbers, setNumbers] = useState("1234\n5678");
  return <MpTextarea aria-label="多行包裹编号" value={numbers} rows={3}
    onChange={text => setNumbers((text ?? "").replace(/[^0-9\n]/g, ""))} />;
}
```

## 编辑交接记录

Enter 换行，点确认保存。Escape 放弃本次编辑。

```tsx
import { useRef, useState } from "react";
import { type TextareaHandle } from "@maple-design/ui-react/textarea";

export default function HandoverNotes() {
  const editor = useRef<TextareaHandle>(null);
  const [notes, setNotes] = useState<string | null>("检查货架");
  return <>
    <p>Enter 换行。点击底部清空可恢复交接模板，确认后保存，Escape 保留原记录。</p>
    <MpButton onClick={() => editor.current?.select()}>选中交接记录</MpButton>
    <MpTextarea instanceRef={editor} aria-label="交接记录" editMode="popup" value={notes} onChange={setNotes}
      clearable defaultValue="核对交接清单" maxLength={80} showWordLimit />
    <output aria-live="polite" style={{ whiteSpace: "pre-line" }}>{notes ?? "暂无交接记录"}</output>
  </>;
}
```

直接编辑时，选词期间点击清空按钮会保留输入法草稿。选词结束后点击清空，字段先调用 `onClear`，再调用 `emptyValue` 函数。如果函数返回当前值，字段仍会调用 `onChange`，并跳过 `onCommit`。

可用 `TextareaEmits` 标注输入回调，用 `TextareaSlots` 标注前后缀、清空图标和阅读内容。直接编辑时，`TextareaExpose` 类型的 `ref` 指向原生多行输入框。

直接编辑时，若设置 `modelModifiers={{ trim: true }}` 且清空值为 `" reset "`，`onValueChange` 收到 `"reset"`，`onCommit` 收到清空操作的原值 `" reset "`。父组件接受新值后，再失焦不会重复提交。

[API 参考](api.zh-CN.md)
