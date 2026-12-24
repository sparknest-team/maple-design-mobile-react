`options` 接收人员数组或加载函数，组件内部管理等待、取消与过期结果；`fallbackOption` 同步读取独立的响应式回显数据，异步查询完成后更新该数据即可回显。头像由 `avatar` 提供。组件提供可选的电话、聊天图标，拨号、聊天和权限仍由业务实现。

## 基础示例

### 单选与多选

默认单选，值为 `string | null`；设置 `multiple` 后使用按选择顺序排列的 `string[]`。多选未设置 `defaultValue` 时初始为 `[]`，默认清空也提交 `[]`，可用 `emptyValue` 覆盖（包括 `null`）。异步搜索保留已选人员姓名；缺失人员可用 `fallbackOption(id)` 逐人补全，`label` 仅用于单选回显。

<demo src="../example/demos/Multiple.zh-CN.tsx"></demo>

## 外观与状态

### 外观配置对比

选择一个对比维度后，同屏展示它的全部可选值；其余配置和内容保持一致。

<demo src="../example/demos/Appearance.zh-CN.tsx"></demo>

## 异步数据

### options 加载函数

通过 `options={loadPeople}` 传入带类型的加载函数。下面模拟异步请求，无需后端即可运行；输入 Alice 或 Bob 可搜索，组件自动管理 loading。

<demo src="../example/demos/OptionsLoader.zh-CN.tsx"></demo>

### 弹层内搜索

在底部 Popup 里输入「测试」会返回 20 条模拟人员。键盘弹起后，可以从选项文字上向上滑动列表，再轻点一次选中人员。

<demo src="../example/demos/PopupSearch.zh-CN.tsx"></demo>

## 业务组合

### 完整业务示例

<demo src="../example/demos/InjectedServices.zh-CN.tsx"></demo>
