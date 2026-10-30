# Input

React 直接输入模式。包括 Input、InputPassword、InputGroup、InputGroupLabel；沿用 Vue 的平台样式和主题 token。

```tsx
import { Input, InputPassword } from '@maple-design/react'
import '@maple-design/react/input/style.css'

<Input value={value} onChange={setValue} clearable placeholder="姓名" />
<InputPassword defaultValue="secret" />
```

## API 与行为

- `value: string | null` 为受控值；undefined 为非受控，defaultValue 仅初始化时读取。空字符串和 null 不回退到默认值。
- `onChange(value, event)` 在有效编辑或清空时调用；它接收值，不是原生 React ChangeEvent。原生输入事件可使用 onInput。
- `onCommit(value, event)` 在失焦或 Enter 后值变化时调用。`modelModifiers={{ trim: true }}` 仅在提交时 trim。
- `clearable` 开启清空；emptyValue 支持字符串、null 或工厂，默认空字符串；emptyValues 仅控制空值识别。清空后保留焦点。
- 输入法组合期间保留草稿，不进行数字归一化或长度截断；组合结束发布一次。
- `type="number"` 使用 text + inputMode=decimal，保留负号和一个小数点。
- maxLength 为数字时截断；`{ length, errorOnly: true }` 仅标记错误。wordLength/wordSlice 支持自定义 Unicode 计数与截断，默认 UTF-16 计数但不切断代理对。
- variant 为 outline（默认）、filled、standard；size 为 xs/sm/md/lg/xl；hint 默认 true，line 默认 true。
- disabled、readOnly、error、loading、loadingMode、textColor、focusColor、blurColor；加载指示不会自动禁用输入。
- prefix/suffix 为 ReactNode，className/style 作用于容器；原生属性、aria-* 与 data-* 作用于 input。inputAttrs 可以设置额外原生静态属性，组件控制 value/type/disabled/readOnly 等受管属性。
- ref 指向原生 HTMLInputElement，支持 focus/blur/select/setSelectionRange。
- InputGroup 默认 filled，可继承 size/variant/disabled/readOnly/hint；子项显式 false 可以覆盖组禁用或只读，支持嵌套组。
- InputPassword 支持 visibility/defaultVisibility/visibilityToggle/onVisibilityChange。
- 非受控原生 form reset 恢复初始化值，不触发 onChange/onCommit；受控输入仍由 value 决定。

## 范围

本批未迁移 Form/FormItem 上下文、异步校验、readPretty、beforeCommit 和弹窗编辑。对应属性不包含在本批 React 类型中。FieldDecorator 为内部渲染基础，未作为完整公共组件导出。
