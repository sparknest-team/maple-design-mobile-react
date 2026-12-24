与 Cedar 共享相同的场景、参数与交互行为；仅组件前缀不同，主题与站点外壳保持独立。

## 基础示例

### 双向绑定与默认值

<demo src="../example/demos/SwitchDemo.zh-CN.tsx"></demo>

## 外观与状态

### 外观配置对比

选择一个对比维度后，同屏展示它的全部可选值；其余配置和内容保持一致。可切换其他配置检查组合效果；输入类预览共享一个值。

<details>
<summary>配置说明与使用限制</summary>

#### 外观组合

适用于即时生效的开关设置。调整变体、尺寸，用相同数据观察变化。内容保持一致，便于比较不同设置的实际效果。

</details>

<demo src="../example/demos/Appearance.zh-CN.tsx"></demo>

## 自定义与插槽

### 自定义颜色

<demo src="../example/demos/CustomColor.zh-CN.tsx"></demo>

### 自定义文字

开关继承来源 dir：未选中手柄位于阅读起点，选中后向阅读终点移动。Space/Enter 仍表示切换；方向变化本身不改变业务值，禁用、只读和 loading 时不提交切换。

<demo src="../example/demos/CustomText.zh-CN.tsx"></demo>

### 自定义图标

<demo src="../example/demos/CustomIcon.zh-CN.tsx"></demo>

### 水波与滑块阴影

<demo src="../example/demos/HandleElevation.zh-CN.tsx"></demo>

## 交互与控制

### 交互状态对比

表单内的开关默认继承 FormItem 或 Form 的禁用状态。给单个开关设置 `disabled={false}` 可以让它保持可用。

在同一实例上切换禁用、只读和错误状态后再操作控件，比较可编辑性和交互反馈。恢复开关位于目标控件外；错误外观本身不会执行校验。

<details>
<summary>配置说明与使用限制</summary>

#### 交互状态切换

适用于即时生效的开关设置。调整禁用、只读，用相同数据观察变化。控制区始终可用，可以随时恢复编辑；错误外观本身不会触发表单校验。

</details>

<demo src="../example/demos/InteractionStates.zh-CN.tsx"></demo>

### 加载中

<demo src="../example/demos/LoadingStates.zh-CN.tsx"></demo>

### 焦点与事件顺序

<demo src="../example/demos/Events.zh-CN.tsx"></demo>

### 自定义值与事件

<demo src="../example/demos/StringValue.zh-CN.tsx"></demo>

## 异步与动态数据

### 异步允许、阻止与异常

用 `beforeChange` 返回布尔值或 Promise 来决定是否切换。等待期间开关显示加载状态并设置 `aria-busy`，重复点击不会发起第二次请求。

<demo src="../example/demos/AsyncGuard.zh-CN.tsx"></demo>
