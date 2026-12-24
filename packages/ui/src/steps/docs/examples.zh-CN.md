引导用户按照流程完成任务的导航条。进度由 `modelValue` 控制，**从 1 起计**（与 Pagination / PC 端一致）。

## 基础示例

### 基本使用

<demo src="../example/demos/StepsBasic.zh-CN.tsx"></demo>

## 外观与状态

### 外观组合

适用于多步骤流程的当前状态。调整状态、尺寸，用相同数据观察变化。内容保持一致，便于比较不同设置的实际效果。

<demo src="../example/demos/StepsAppearance.zh-CN.tsx"></demo>

### 类型与状态对比

四种类型共享当前步骤和状态。先点击步骤或选择 1–3，再切换 wait、process、finish、error，观察 default、arrow、dot、navigation 同步更新；status 改变当前节点的语义状态，不改变步骤序号。标题与描述按页面语言显示，方便在手机宽度内对比。

<details>
<summary>配置说明与使用限制</summary>

#### 四种外观类型

`type` 当前有 `default`（编号）、`arrow`（箭头）、`dot`（圆点）、`navigation`（导航）四种外观；`status` 独立表示流程状态。箭头和导航类型仅支持水平方向。切换当前步骤或点击步骤，对比相同进度下的外观。现有 `type` 保持兼容。

#### 错误状态

</details>

contentPlacement 统一的是方位词汇和拼写，不要求所有组件开放相同集合。Steps 仅实现 right/bottom；dot 和 navigation 类型有各自推导规则，不为统一添加尚未实现的方位。

<demo src="../example/demos/StepsDemo.zh-CN.tsx"></demo>

## 布局与排列

### 垂直模式

<demo src="../example/demos/StepsVertical.zh-CN.tsx"></demo>

## 交互与控制

### 可切换

当前步骤由从 1 开始的序号决定。即使状态为 error，该步骤仍是当前项。

<demo src="../example/demos/StepsControlledNavigation.zh-CN.tsx"></demo>
