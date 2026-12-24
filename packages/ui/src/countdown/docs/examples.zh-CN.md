### Countdown 业务时钟与停用边界

Countdown 的 RAF 刷新业务剩余时间，不是视觉插值；CSS duration／减少动效不能改变业务计时。暂停与 Activity 隐藏冻结剩余时间，重新显示按冻结值续跑，不把停用期间计入消耗。停用时更新 `time`／`reset` 可更新剩余数据及 `onChange` 通知，但不申请 RAF；`autoStart` 的启动延后到激活，手动 `pause` 取消待恢复。停用期间直接 `start` 被忽略，卸载后的 `start`／`reset` 不再通知或调度。

暂停或停用时展示和渲染函数数据同步到冻结的剩余时间，不额外触发 `onChange`。若暂停时已到期但动画帧尚未执行，展示为零，恢复运行时触发一次 `onEnd`。

### 介绍

用于实时展示倒计时数值，支持毫秒精度。

`time` 为剩余时长（毫秒）。若要对准某个时刻，传入 `deadline - Date.now()`。

## 基础示例

### 基本使用

<demo src="../example/demos/CountdownBasic.zh-CN.tsx"></demo>

## 内容与展示

### 嵌入 Statistic

未传入 `value` 时，Statistic 可通过 `children` 嵌入 Countdown。

<demo src="../example/demos/CountdownStatistic.zh-CN.tsx"></demo>

### 时间格式与自定义内容

比较单位格式、毫秒显示和自定义时间片段。使用各示例中的时间字段检查最终文本，而非把精度与启动控制混在一起。

<details>
<summary>配置说明与使用限制</summary>

#### 自定义格式

通过 `format` 属性设置倒计时文本的内容。未出现的高位会累加到下一级。

#### 自定义样式

通过渲染函数 `children` 自定义倒计时的样式，`timeData` 对象包含 `days`、`hours`、`minutes`、`seconds`、`milliseconds`。

#### 显示毫秒

通过 `S` / `SS` / `SSS` 展示毫秒。

</details>

<demo src="../example/demos/CountdownFormats.zh-CN.tsx"></demo>

## 交互与控制

### 手动控制

设置 `autoStart` 为 `false`，通过 `start`、`pause`、`reset` 控制。倒计时结束时触发 `onEnd`。

暂停后仍可切换显示格式。再次倒计时可调用 `reset`，每轮结束只通知一次。

<demo src="../example/demos/CountdownDemo.zh-CN.tsx"></demo>
