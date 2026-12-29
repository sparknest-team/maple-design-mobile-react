## 先判断你要解决什么问题

| 需求 | 使用的属性 | 对应示例 |
| --- | --- | --- |
| 点击清空后向外提交 `null`、`-1` 或其他指定值 | `emptyValue` | 清空按钮与手动删空 |
| 接口返回 `-1` 时，界面显示“未选择”且无法通过必填 | `emptyValues` | 接口空标记与必填校验 |
| 空字符串 `""` 代表合法的“全部”选项 | `emptyValues` 排除空字符串 | 合法空字符串选项 |
| 阅读态（`readPretty`）为空时展示 `"-"` 或“暂无” | `emptyText` | 阅读空文案与配置继承 |

三个属性各司其职，互不隐式推导：`emptyValue` 只决定一次清空动作的输出值；`emptyValues` 只声明哪些值在 UI 与必填中视为空；`emptyText` 只提供阅读态占位文案。配置与阅读展示绝不反向回写父级状态，也不会改变组件的受控身份。

## 按场景体验交互示例

### 清空按钮与手动删空

在输入框中点击右侧清空图标，受控状态变为 `null`；点击“恢复初值”后用 Backspace 键盘删光文字，状态变为 `""`。下方状态输出用引号区分空字符串与 `null`。

<demo src="../src/input/example/empty-value.zh-CN.tsx"></demo>

手动键入删除属于常规输入事件，不会调用 `emptyValue`。`Form` 重置（`reset`）则恢复记录的初始值，同样不属于用户清空动作。详见 [Input 输入框](/zh-CN/components/input/)。

### 合法空字符串选项

当“全部”选项的 `value` 是 `""` 时，选中后仍应作为已选项展示。此时将 `emptyValues` 设为 `[null, undefined]` 排除空字符串，并将 `emptyValue` 独立设为 `null`。点击清空后再选择“全部”，对照两种模型输出。

<demo src="../src/select/example/demos/SelectEmptyValues.zh-CN.tsx"></demo>

`Select` 默认保留合法空字符串选项。显式配置 `emptyValues` 可让字段展示与表单 `required` 必填使用同一套判定标准；删除搜索框过滤词只改变查询关键字，不会清除已选业务值。详见 [Select 选择框](/zh-CN/components/select/)。

### 空值标记与有效的 `0`

接口用 `-1` 表示未填写时，将 `-1` 加入 `emptyValues`；若点击清空也需要提交 `-1`，再配套设置 `emptyValue={-1}`。初始界面呈现空白，但底层状态仍保持 `-1`；设为 `0` 时正常显示有效数字 `0`，清空后回到 `-1`。

<demo src="../src/input-number/example/demos/EmptyMarkers.zh-CN.tsx"></demo>

`0` 和 `false` 默认都是有效业务值，切勿在业务代码中用 `!value` 一刀切判断空值。`InputNumber` 手动删光后的提交遵循数值解析规则，可能输出 `undefined`，不会自动套用清空按钮的 `emptyValue`。详见 [InputNumber 数字输入框](/zh-CN/components/input-number/)。

### 接口空标记与必填校验

本例在 `Form` 层统一配置 `emptyValues={[null, undefined, -1]}` 供子字段继承，`Select` 单独设置 `emptyValue={-1}`。先校验初始值，再选择部门重新校验，清空后再次校验即可观察必填拦截。

<demo src="../src/form/example/demos/FormEmptyValuesValidation.zh-CN.tsx"></demo>

仅设置 `emptyValue={-1}` 不会把 `-1` 声明为空；仅在 `emptyValues` 中包含 `-1` 也不会改变原有的清空返回值。`required` 在调用 `validate` 或配置触发时机时执行，不会仅因输入框显示空白就在挂载时自动报错。详见 [Form 表单](/zh-CN/components/form/)。

### 阅读空文案与配置继承

初始阅读态（`readPretty`）下，不同字段按各自层级展示空文案，有效数字 `0` 保持原样输出。切换 `Form` 级 `emptyText` 时，只有继承自 `Form` 的空字段随之更新；往返切换阅读／编辑模式，底层表单状态始终不变。

<demo src="../src/form/example/demos/FormReadingPlaceholders.zh-CN.tsx"></demo>

继承优先级为：**字段 `emptyText` > `FormItem` `emptyText` > `Form` `emptyText` > `"-"`**。显式传入 `emptyText=""` 表示阅读态留白；自定义阅读渲染（`renderRead`）优先级最高。`emptyText` 独立于编辑态 `placeholder`，永远不会写入校验值或提交载荷。

## 配置规则与边界

### `emptyValues`：识别当前模型是否为空

- **完整替换继承**：字段级配置覆盖 `FormItem`，`FormItem` 覆盖 `Form`；数组采用完整替换而非合并。未配置时采用各组件族默认规则：文本输入识别 `null`、`undefined`、`""`，`Select` 与数值控件保留各自的 nullish 默认。
- **标量与集合**：标量通过 `Array.prototype.includes` 比较（`0` 与 `false` 默认有效）；对象按引用比较，不做深比较。空数组 `[]` 始终代表多选空集合，非空 `[null]` 不自动视为空。

### `emptyValue`：清空动作产出什么候选值

- **工厂区分 `undefined`**：省略 `emptyValue` 或直接传入 `emptyValue={undefined}` 均保留组件默认清空值。对于支持输出 `undefined` 的数值与日期时间字段，需使用函数工厂 `emptyValue={() => undefined}` 显式表达清空产出 `undefined`。
- **执行时机**：工厂函数仅在真实清空动作触发时调用，不在挂载初始化、阅读态渲染或校验时求值。`emptyValue` 不会自动并入 `emptyValues`（例如清空重置为 `0` 时，`0` 依然是有效数字）。

### 必填规则、Zod 与受控身份

- **内置 `required` vs 自定义规则**：配置 `emptyValues` 后，内置 `required` 按主字段空值策略判定；自定义校验函数与 [Zod 验证](/zh-CN/guide/zod-validation/) Schema 始终接收原始模型值。
- **与受控判定的边界**：受控所有权（通常为 `value !== undefined`）与业务空值列表相互独立。将 `-1` 加入 `emptyValues` 不会让 `value={-1}` 退回非受控；从 `emptyValues` 移除 `undefined` 也不会改变 `value={undefined}` 的非受控判定。详见 [受控与非受控](/zh-CN/guide/controlled-uncontrolled/)。
