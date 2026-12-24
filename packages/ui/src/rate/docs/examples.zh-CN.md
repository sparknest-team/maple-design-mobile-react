用于对事物进行评级操作。

## 基础示例

### 基本使用

<demo src="../example/demos/RateDemo.zh-CN.tsx"></demo>

## 外观与状态

### 外观配置对比

选择一个对比维度后，同屏展示它的全部可选值；其余配置和内容保持一致。

<demo src="../example/demos/Appearance.zh-CN.tsx"></demo>

### 禁用与只读

通过 `disabled` 属性将评分设置为禁止点击状态，`disabledColor` 设置禁用时图标的颜色。
通过 `readOnly` 属性将评分设置为只读状态。

<demo src="../example/demos/RateAppearanceStates.zh-CN.tsx"></demo>

## 内容与展示

### 尺寸与符号

<demo src="../example/demos/RateSizesAndGrading.zh-CN.tsx"></demo>

### 自定义评分图标尺寸与间隔

通过 `size` 属性设置评分图标的尺寸。
通过 `gap` 属性设置评分之间的间隔。

<demo src="../example/demos/RateIconSpacing.zh-CN.tsx"></demo>

### 使用半星

通过 `allowHalf` 属性将评分设置为可半选，`halfIcon` 属性设置半选时的样式。

<demo src="../example/demos/RateHalfPoint.zh-CN.tsx"></demo>

### 评分总数与清除

比较评分上限和重复选择时的清除行为；半星精度、键盘输入与受控值保持独立。

<details>
<summary>配置说明与使用限制</summary>

#### 可清空

通过 `clearable` 属性允许用户清空评分。

#### 自定义评分总数

通过 `count` 属性设置评分总数。

</details>

<demo src="../example/demos/RateCountAndClear.zh-CN.tsx"></demo>

## 自定义与插槽

### 自定义评分图标样式

通过 `icon` 和 `emptyIcon` 属性设置选中和未选中时的图标。
通过 `color` 和 `emptyColor` 属性设置选中和未选中时的颜色。

<demo src="../example/demos/RateAppearanceDemo.zh-CN.tsx"></demo>

## 交互与控制

### 交互状态切换

适用于评分反馈。调整禁用、只读，用相同数据观察变化。控制区始终可用，可以随时恢复编辑；错误外观本身不会触发表单校验。

<demo src="../example/demos/RateStateLab.zh-CN.tsx"></demo>

### 键盘与状态

<demo src="../example/demos/RateDirectionAndFocus.zh-CN.tsx"></demo>

### 监听事件

通过调用 `onChange` 事件完成其他交互逻辑。

> 评分组件的表单校验请使用 [FormItem 组件](/zh-CN/components/form)。

<demo src="../example/demos/RateChangeLog.zh-CN.tsx"></demo>
