本指南从具体操作结果出发，说明 `@maple-design/ui-react` 组件的受控（Controlled）、非受控（Uncontrolled）与清空输出（`emptyValue`）约定。输入类示例显式设置 `editMode="direct"`，先聚焦值所有权本身，随后再展开移动端弹层（`editMode="popup"`）的草稿确认模型。

## 1. 先分清四个独立问题

| 问题 | 决定它的属性与机制 | 直观例子 |
| --- | --- | --- |
| 当前最终值听谁的？ | `value`（或 `open` / `checked`）是否不为 `undefined` | 父组件传 `"A"` 且拒绝更新为 `"B"`，最终仍显示 `"A"` |
| 只想给首次挂载的初始值吗？ | `defaultValue`（或 `defaultOpen` / `defaultChecked`） | 初始为 `"杭州"`，后续用户改成 `"苏州"` 由组件内部保存 |
| 点击清空按钮时提出什么候选值？ | `emptyValue` | 点击清空提出 `null`、`""` 或工厂返回值 |
| 一个值在界面和必填中是否算“空”？ | `emptyValues` 与组件格式化规则 | `Input` 的 `null` 显示空白；字符串 `"EMPTY"` 显示文字 `EMPTY` |

**受控的“控”代表父组件持有最终状态所有权**，不代表禁用、只读或没有事件。在 React 中，只要传入了已定义的 `value`（`value !== undefined`），最终渲染结果就严格以父组件下一次渲染传下来的 `value` 为准。

## 2. 非受控：只传 `defaultValue`，后续状态由组件自管

```tsx
import { useState } from "react";
import { Button } from "@maple-design/ui-react/button";
import { Input } from "@maple-design/ui-react/input";

export function UncontrolledInputDemo() {
  const [seed, setSeed] = useState("杭州");
  const [instanceKey, setInstanceKey] = useState(0);
  const [lastCandidate, setLastCandidate] = useState<string | null>();

  return (
    <div>
      <Input
        key={instanceKey}
        defaultValue={seed}
        editMode="direct"
        onValueChange={(next) => setLastCandidate(next)}
      />
      <p>初始值变量：{seed}</p>
      <p>最近一次更新通知：{JSON.stringify(lastCandidate)}</p>
      <Button onClick={() => setSeed("北京")}>只修改 defaultValue</Button>
      <Button onClick={() => setInstanceKey((k) => k + 1)}>更新 key 重新挂载</Button>
    </div>
  );
}
```

| 操作步骤 | 输入框显示文字 | 父组件 `seed` | 原因 |
| --- | --- | --- | --- |
| 首次挂载 | 杭州 | 杭州 | 组件读取首次 `defaultValue` 初始化内部 state |
| 用户全选改为“苏州” | 苏州 | 杭州 | 组件内部保存新值；`onValueChange` 只观察不回写 `value` |
| 点击“只修改 defaultValue” | **仍为苏州** | 北京 | `defaultValue` 仅用于初始化，后续变化不覆盖用户输入 |
| 点击“更新 key 重新挂载” | 北京 | 北京 | 全新实例重新读取当前 `defaultValue` |

只监听 `onValueChange`（或 `onChange`）而不传 `value` 属于“非受控 + 事件监听”。当业务需要随时由代码重置或改写当前值时，请使用受控模式。

## 3. 受控且接受更新：父组件保存并回传 `value`

```tsx
import { useState } from "react";
import { Button } from "@maple-design/ui-react/button";
import { Input } from "@maple-design/ui-react/input";

export function ControlledAcceptDemo() {
  const [text, setText] = useState<string | null>("A");

  return (
    <div>
      <Input value={text} editMode="direct" onValueChange={setText} clearable />
      <p>父组件状态：{JSON.stringify(text)}</p>
      <Button onClick={() => setText("C")}>父组件主动设为 C</Button>
    </div>
  );
}
```

数据流闭环：

```text
父组件 state text = "A" → 通过 value="A" 传给 Input
用户输入 "B" → Input 调用 onValueChange("B") 提出候选值
父组件调用 setText("B") 触发重渲染 → 传入 value="B" → Input 最终显示 "B"
```

注意与 React 原生 `<input>` 的重要区别：React 原生受控 `<input value={null}>` 会触发控制台警告，而 **Maple React 的 `<Input value={null}>` 原生合法支持 `null` 并将其渲染为空白文本**，便于与后端 JSON `null` 字段直接对接。

## 4. 受控但按条件拒绝或过滤更新

事件触发只代表“用户提出了候选值”，是否采纳完全由父组件决定：

```tsx
import { useState } from "react";
import { Checkbox } from "@maple-design/ui-react/checkbox";
import { Switch } from "@maple-design/ui-react/switch";

export function ConditionalSwitchDemo() {
  const [enabled, setEnabled] = useState(false);
  const [allowUpdate, setAllowUpdate] = useState(false);
  const [requested, setRequested] = useState<boolean>();

  return (
    <div>
      <Checkbox
        checked={allowUpdate}
        onCheckedChange={(next) => setAllowUpdate(Boolean(next))}
      >
        允许父组件采纳更新
      </Checkbox>
      <Switch
        value={enabled}
        onValueChange={(next) => {
          const boolNext = Boolean(next);
          setRequested(boolNext);
          if (allowUpdate) {
            setEnabled(boolNext);
          }
        }}
      />
      <p>
        父组件值：{String(enabled)} · 最近候选值：{String(requested)}
      </p>
    </div>
  );
}
```

未勾选复选框时点击 `Switch`，`onValueChange` 会收到 `true` 候选值，但父组件未调用 `setEnabled(true)`，本轮渲染后 `Switch` 依然保持关闭。提示：真正希望禁止用户交互时请使用 `disabled` 或 `readonly`（具备完整的无障碍与焦点约定），拒绝回写专门用于权限拦截、二次确认或格式过滤。

## 5. 受控判定规则与 `emptyValue` 的协作

对 `Input`、`InputNumber`、`Switch`、`Slider`、`Select` 等标准值控件，受控所有权遵循统一判定：

```ts
const isControlled = props.value !== undefined;
```

这意味着 `""`、`0`、`false` 和 `null` **全部是已定义的受控值**！只有当父组件把 `value` 设为 `undefined` 时，组件才会交回内部非受控状态。

| 清空候选值 | 父组件回写逻辑 | 下一帧传入的 `value` | 控制权结果 |
| --- | --- | --- | --- |
| `null` | `setValue(next)` | `null` | **保持受控**（界面清空） |
| `""` | `setValue(next)` | `""` | **保持受控**（界面清空） |
| `undefined` | `setValue(next)` 原样存入 | `undefined` | **退回非受控模式**（应避免在持续受控表单中发生） |
| `undefined` | `setValue(next ?? null)` 归一化 | `null` | **保持受控**（推荐做法！） |

### `emptyValue` 的四种写法区分

| JSX 写法 | 语义说明 |
| --- | --- |
| 不传 `emptyValue` | 使用组件既有的默认清空候选值（`Input` 为 `""`，`InputNumber` 为 `undefined`） |
| `emptyValue={undefined}` | 等同于未传，继续使用组件默认清空值 |
| `emptyValue={() => undefined}` | 在支持 `undefined` 输出的组件上，显式声明清空动作产出 `undefined` |
| `emptyValue={null}` | 显式声明点击清空按钮产出 `null` |

### 推荐范式：`InputNumber` 父组件归一化 `next ?? null`

`InputNumber` 点击清空按钮会走 `emptyValue`，但用户用键盘把数字全部删空后失焦提交时仍可能产出 `undefined`。在父组件回调中使用空值合并运算符 `next ?? null`，即可同时覆盖所有清空路径并始终保持受控：

```tsx
import { useState } from "react";
import { InputNumber } from "@maple-design/ui-react/input-number";

export function NormalizedNumberField() {
  const [quantity, setQuantity] = useState<number | null>(12);

  return (
    <InputNumber
      value={quantity}
      emptyValue={null}
      editMode="direct"
      clearable
      onValueChange={(next) => setQuantity(next ?? null)}
    />
  );
}
```

> **切勿写成 `next || null`**：`0 || null` 会把合法的有效数值 `0` 错误改写成 `null`；`next ?? null` 仅合并 `null` 与 `undefined`，完整保留 `0`。

## 6. 值（`value`）与弹层开合（`open`）是两个独立受控模型

在移动端带有展开面板的组件（如 `Select`、`Date`、`Time`、`Cascader`、`Popup`）中，业务值与面板显隐各自独立判定受控状态：

- **业务值**：`value` + `onValueChange`（非受控初值用 `defaultValue`）
- **面板开合**：`open` + `onOpenChange`（非受控初值用 `defaultOpen`）
- **弹层草稿（`editMode="popup"`）**：移动端底部弹层打开期间，用户在滚轮或列表中的切换首先更新**弹层草稿（draft）**；点击“确认”才触发 `onValueChange` 提交给父组件，点击“取消”或遮罩关闭则丢弃草稿，父组件 `value` 不受污染。

```tsx
import { useState } from "react";
import { Select } from "@maple-design/ui-react/select";

export function DualControlledSelect() {
  const [city, setCity] = useState<string | null>("hz");
  const [open, setOpen] = useState(false);

  return (
    <Select
      value={city}
      onValueChange={setCity}
      open={open}
      onOpenChange={setOpen}
      emptyValue={null}
      clearable
      options={[
        { label: "杭州", value: "hz" },
        { label: "苏州", value: "sz" },
      ]}
    />
  );
}
```

## 7. 特殊代理与关闭守卫组件说明

以下组件因手势跟手或异步关闭拦截需要持有本地过渡态，排查时需区分瞬时视图态与最终提交态：

| 组件 / 属性 | 行为约定 |
| --- | --- |
| `Popup` / `Dialog` 配置 `beforeClose` | 关闭请求会先经过 `beforeClose` 异步守卫校验；返回 `false` 或 rejected Promise 时弹层保持开启 |
| `SwipeCell` 配置 `beforeClose` | 滑动操作按钮点击后等待守卫决策，拒绝关闭时保持侧滑展开 |
| `FloatingPanel` 高度 | 拖拽手势过程中存在实时跟手位移，松手吸附锚点后同步吸附高度 |
| `Collapse` 展开项 | 全部收起请显式传入空数组 `value={[]}`，避免传 `null` 触发回退 |

## 8. 状态问题六步排查清单

1. **分清目标状态**：当前观察的是已提交的 `value`、弹层 `open`，还是尚未确认的弹层 `draft`？
2. **检查真实传入值**：打印当次渲染传给组件的 `value` 是否变成了 `undefined`（不要只看 `useState<number | null>()` 的 TypeScript 类型标注）。
3. **核对回写回调**：`onValueChange` / `onOpenChange` 是否确实调用了 `setState`，有做 `next ?? null` 归一化还是被条件分支跳过了？
4. **区分空输入路径**：候选空值来自点击清空按钮、键盘 Backspace 删光、弹层确认，还是 `Form` `reset`？
5. **检查 `emptyValue` 形态**：是省略、`null`、字符串字面量，还是 `() => undefined` 工厂？
6. **确认异步守卫**：是否配置了 `beforeClose` 或处于中文输入法（IME）组合输入未落词阶段？
