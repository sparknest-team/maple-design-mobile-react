# Input

[React API 参考](./api.zh-CN.md)

[按章节阅读示例](./examples.zh-CN.md)

- [异步提交审批](../example/commit-approval.zh-CN.tsx)
- [原生输入属性](../example/native-attributes.zh-CN.tsx)
- [自定义清空图标](../example/custom-clear-icon.zh-CN.tsx)

`emptyValues` 指定输入框视为空的模型值，会覆盖 Form.Item 和 Form 的空值配置。直接输入和弹层确认都按这份列表执行必填校验。`emptyValue` 指定清空时写入的模型值。[必填与自定义空值示例](../example/required-empty.zh-CN.tsx)

[异步校验反馈](../example/form-feedback.zh-CN.tsx)

[默认值与重新挂载](../example/default-value.zh-CN.tsx)

[清空值与键盘删除](../example/empty-value.zh-CN.tsx)

弹窗模式下，字段显示当前值和向右箭头。点击字段，或聚焦后按 Enter 或 F2，即可打开编辑器。

`onClick` 在输入框外层触发。通过 `event.target` 获取实际点击的元素，通过输入框 ref 访问原生控件。点击纯文本前缀会聚焦输入框。清除按钮触发 `onClear` 并将焦点还给输入框。禁用时不触发 `onClick`。

可用 `onValueChange(value)` 更新受控值。直接输入时，它先于 `onChange` 触发；使用弹层编辑时，只有确认后的值才会传给父组件。

父组件传入 `value` 后，移除该属性或将其设为 `undefined`，输入框会从空值开始非受控编辑。切换本身不会触发 `onChange`。

从包根入口或 `/input` 可导入属性定义 `inputProps`, `inputPasswordProps`, `inputGroupProps`。在应用入口调用 `Input.setPropsDefaults({ maxLength: 40 })` 设置默认值。字段显式传值可覆盖该设置，用 `undefined` 恢复原默认值。

普通输入框使用 `autocomplete="off"`。

在弹层编辑时，用 Enter 选择输入法候选词不会提交表单字段。若父组件在组词期间替换 `value`，输入框请求关闭弹层。如果父组件继续传入 `open={true}`，编辑器显示新的值，并丢弃上一次组词的后续输入事件。

如果输入框的后缀包含独立对话框，在其中组词后关闭对话框，仍可按 Enter 确认外层输入框的草稿。

React 直接输入模式。包括 Input、InputPassword、InputGroup、InputGroupLabel；沿用 Vue 的平台样式和主题 token。

```tsx
import { useState } from 'react'

export default function AccountFields() {
  const [value, setValue] = useState<string | null>('')
  return <>
    <MpInput aria-label="姓名" value={value} onChange={setValue} clearable placeholder="姓名" />
    <MpInputPassword aria-label="密码" />
  </>
}
```

加载期间仍可编辑输入框。默认指示器和底部加载线都会在加载时将原生输入框的 `aria-busy` 设为 true。加载结束后恢复传入的原生值，包括显式设置的 false。

只读展示和弹层入口也会显示加载图标。业务加载期间仍可进入弹层编辑；异步保存等待期间输入暂时禁用，保存被拒绝后可继续修改草稿。

## 清空与空字符串

点击清空会提交 null。用退格键删掉最后一个字会提交空字符串。

```tsx
import { useId, useState } from "react";

export default function EmptyKeyword() {
  const id = useId();
  const [keyword, setKeyword] = useState<string | null>("到店自取");
  return <section>
    <p>点击清空会提交 null。用退格键删掉最后一个字会提交空字符串。</p>
    <MpForm model={{ keyword }} layout="vertical">
      <MpForm.Item field="keyword" label="关键词" htmlFor={id}>
        <MpInput id={id} editMode="direct" value={keyword} onValueChange={setKeyword} clearable emptyValue={null} />
      </MpForm.Item>
    </MpForm>
    <MpInput aria-label="弹层编辑关键词" editMode="popup" value={keyword} onValueChange={setKeyword} clearable emptyValue={null} />
    <button type="button" onClick={() => setKeyword("到店自取")}>恢复初值</button>
    <p>当前模型 <output>{JSON.stringify(keyword)}</output></p>
  </section>;
}
```

## API 与行为

- `value: string | null` 为受控值；undefined 为非受控，defaultValue 仅初始化时读取。空字符串和 null 不回退到默认值。
- `onChange(value, event)` 在有效编辑或清空时调用；它接收值，不是原生 React ChangeEvent。原生输入事件可使用 onInput。
- `onCommit(value, event)` 在失焦或 Enter 后值变化时调用。`modelModifiers={{ trim: true }}` 会在输入时向 `onChange` 传入去掉首尾空格的值。非受控输入框保留编辑中的空格，提交时整理显示文本。
- 直接编辑时，若设置 `modelModifiers={{ trim: true }}` 且清空值为 `" reset "`，`onValueChange` 收到 `"reset"`，`onCommit` 收到清空操作的原值 `" reset "`。父组件接受新值后，再失焦不会重复提交。
- `clearable` 开启清空；emptyValue 支持字符串、null 或工厂，默认空字符串；emptyValues 仅控制空值识别。清空后保留焦点。
- 输入法组合期间保留草稿，不进行数字归一化或长度截断；组合结束发布一次。
- `type="number"` 使用 text + inputMode=decimal，保留负号和一个小数点。
- maxLength 为数字时截断；`{ length, errorOnly: true }` 仅标记错误。wordLength/wordSlice 支持自定义 Unicode 计数与截断，默认 UTF-16 计数但不切断代理对。
- variant 为 outline（默认）、filled、standard；size 为 xs/sm/md/lg/xl；hint 默认 true，line 默认 true。
- disabled、readOnly、error、loading、loadingMode、textColor、focusColor、blurColor；加载指示不会自动禁用输入。
- prefix/suffix 为 ReactNode，className/style 作用于容器；原生属性、aria-* 与 data-* 作用于 input。组件控制 value/type/disabled/readOnly 等受管属性。
- ref 指向原生 HTMLInputElement，支持 focus/blur/select/setSelectionRange。
- InputGroup 默认 filled，可继承 size/variant/disabled/readOnly/hint；子项显式 false 可以覆盖组禁用或只读，支持嵌套组。
- InputPassword 支持 visibility/defaultVisibility/visibilityToggle/onVisibilityChange/onVisibilityUpdate。显示或隐藏密码时会保留当前选区及其方向。使用受控的 `visibility` 时，可在 `onVisibilityChange` 中决定何时切换。
- 直接编辑时，可用同一个表单 ID 设置 Input 和 Button 的 `form` 属性，将表单外的控件关联到该表单。`htmlType="submit"` 的按钮参与原生校验，提交时可通过 `new FormData(form, event.submitter)` 读取被激活按钮的名称和值。
- 原生表单重置会将非受控 Input 恢复为挂载时的 `defaultValue`，受控 Input 显示当前 `value`。重置本身不会触发 `onChange` 或 `onCommit`。

## 自定义清空按钮

开启 `clearable` 后可通过 `renderClearIcon={({ buttonProps }) => ...}` 渲染自己的按钮。把 `buttonProps` 展开到按钮上即可保留本地化的可访问名称、焦点处理和清空行为。

## 编辑并确认

确认后保存草稿。取消后保留之前的姓名。

弹层底部的清空按钮会把草稿设为 `emptyValue`，并将焦点移回输入框。取消会保留原值，确认后才会触发值变更。

```tsx
import { zhCN } from "@maple-design/ui-react/locale";
import { useRef, useState } from "react";
import { type InputHandle } from "@maple-design/ui-react/input";

export default function EditName() {
  const editor = useRef<InputHandle>(null);
  const [name, setName] = useState<string | null>("小林");
  return (
    <MpLocaleProvider locale="zh-CN" messages={{ "zh-CN": zhCN }}>
      <button type="button" onClick={() => editor.current?.select()}>选中姓名</button>
      <MpForm>
        <MpForm.Item label="姓名">
          <MpInput instanceRef={editor} clearable emptyValue={null} editMode="popup" value={name} onChange={setName} />
        </MpForm.Item>
      </MpForm>
      <p>已保存的姓名：{name ?? "未填写"}</p>
    </MpLocaleProvider>
  );
}
```

## 受控输入格式化

在编号中间输入字母会保留原编号，接着输入数字会从同一位置继续。

```tsx
import { useState } from "react";

export default function ParcelNumber() {
  const [number, setNumber] = useState("1234");
  return <label>包裹编号
    <MpInput name="parcelNumber" data-field="parcel-number" inputMode="numeric"
      value={number} onChange={text => setNumber((text ?? "").replace(/[^0-9]/g, ""))} />
  </label>;
}
```

## 分组密码框

```tsx
import { useState } from "react";

export default function AccessPhrase() {
  const [reading, setReading] = useState(false);
  return <>
    <MpForm readPretty={reading}>
      <MpInput.Group>
        <MpInput.GroupLabel>访问口令</MpInput.GroupLabel>
        <MpInput.Password aria-label="访问口令" defaultValue="demo-pass" defaultVisibility />
      </MpInput.Group>
    </MpForm>
    <button type="button" onClick={() => setReading(!reading)}>{reading ? "返回编辑" : "查看只读结果"}</button>
  </>;
}
```

## 组合输入框的前后缀

网址示例使用 `aria-describedby` 将域名输入框与可见的 `https://` 和 `.com` 关联。每个示例实例通过 `useId()` 生成自己的 ID，同页渲染多个网址输入框时，各字段会读到各自的前后缀。[查看完整示例](../example/group.zh-CN.tsx)

直接编辑时，选词期间点击清空按钮会保留输入法草稿。选词结束后点击清空，字段先调用 `onClear`，再调用 `emptyValue` 函数。如果函数返回当前值，字段仍会调用 `onChange`，并跳过 `onCommit`。

从包根入口或 `/input` 导入 `InputEmits` 可为一组输入回调标注类型。`InputSlots` 描述前后缀、阅读内容和清空图标，`InputGroupSlots` 描述输入框组的子节点。密码输入框使用 `InputPasswordSlots` 和 `InputPasswordEmits`，后者还包含 `onVisibilityChange` 和 `onVisibilityUpdate`。直接编辑时，`InputExpose` 和 `InputPasswordExpose` 类型的 ref 指向原生输入框，可调用 `focus()`、`select()` 和 `blur()`。
