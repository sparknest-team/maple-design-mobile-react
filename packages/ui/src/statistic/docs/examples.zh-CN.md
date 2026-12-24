突出展示某个或某组数字、带描述的统计类数据。

倒计时请使用独立的 [Countdown](/zh-CN/components/countdown/) 组件；滚动数字也可嵌入 [CountTo](/zh-CN/components/count-to/)。

## 基础示例

### 基本使用

通过 `title` 展示描述，通过 `value` 展示数值。`value` 支持数字或字符串。

<demo src="../example/demos/StatisticDemo.zh-CN.tsx"></demo>

## 内容与展示

### 等宽数字

开启 `tabularNums` 后，每个数字字符占用相同宽度，适合数值频繁变化或纵向对齐的场景。对比相同位数的 `1111` 和 `8888`：比例数字的总宽度可能变化，等宽数字的总宽度保持稳定。

<demo src="../example/demos/StatisticTabular.zh-CN.tsx"></demo>

### 额外信息

通过 `extra` 属性在数值下方展示补充说明或自定义节点。

<demo src="../example/demos/StatisticExtra.zh-CN.tsx"></demo>

### 数值动画

自定义子节点动态出现/消失时同步切换占位文字；动画在卸载及隐藏时暂停。

通过 `animation` 开启数值滚动动画，可用 `start` 控制播放时机。

本例“开始”将父级 `start` 从 `false` 改为 `true`，从 `valueFrom` 播放到目标值；重复点击不会重播。`start=false` 暂停，随后切回 `true` 会从 `valueFrom` 重新播放，不是从暂停位置继续。

`start=true` 时，动态开启 `animation`、更改数字目标、`valueFrom` 或 `animationDuration` 会从当前配置的起点重播；只改精度、分隔符等格式不会重播。关闭动画或切换为字符串/日期立即展示目标值并停止调度帧。

时长为有限非负毫秒数。0 在下一帧到达目标；负数、NaN 和无穷值会产生开发环境属性诊断，并安全地按 0 处理，不会持续请求动画帧。

<demo src="../example/demos/animation.zh-CN.tsx"></demo>

### 倒计时

未传入 `value` 时，可用 `children` 嵌入 [Countdown](/zh-CN/components/countdown/)。

<demo src="../example/demos/StatisticTimer.zh-CN.tsx"></demo>

## 自定义与插槽

### 前缀 / 后缀

通过 `prefix` / `suffix` 属性为数值添加单位、货币符号或趋势节点。

<demo src="../example/demos/StatisticAffixes.zh-CN.tsx"></demo>

### 自定义数值

未传入 `value` 时，可用 `children` 自定义数值内容。例如嵌入 `CountTo`。

<demo src="../example/demos/StatisticCounter.zh-CN.tsx"></demo>
