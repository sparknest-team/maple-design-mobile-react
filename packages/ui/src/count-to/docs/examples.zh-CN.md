展示起始数值到目标数值的数字动画。

## 基础示例

### 基本使用

通过 `from` 和 `to` 属性指定起始数值和目标数值。

<demo src="../example/demos/CountToBasic.zh-CN.tsx"></demo>

## 内容与展示

### 精度、时长与动画曲线

比较小数精度对最终文本的影响，以及时长和缓动曲线对数字变化过程的影响；手动启动、暂停另行展示。

<details>
<summary>配置说明与使用限制</summary>

#### 精度

通过 `precision` 控制数值精度。

#### 自定义时长

通过 `duration` 属性指定动画时长（单位为毫秒）。

#### 自定义动画曲线

通过 `timingFunction` 属性指定动画曲线。

</details>

<demo src="../example/demos/CountToSettings.zh-CN.tsx"></demo>

## 自定义与插槽

### 自定义样式

<demo src="../example/demos/CountToCustom.zh-CN.tsx"></demo>

## 交互与控制

### 手动控制

调用 `start`、`pause`、`reset` 方法，手动控制动画的开始、暂停、重置。

Activity 隐藏时暂停动画，再次显示后恢复。

<demo src="../example/demos/CountToDemo.zh-CN.tsx"></demo>

## 数值与动画边界

### 科学计数与十进制取整

`precision` 支持 -292 到 292 的整数。非整数及非有限精度回退为 0，越界整数钳制到边界，并给出开发环境属性诊断。字符串保留既有 `parseFloat` 转换。负精度按十位、百位等取整。结果仍是向负无穷取整的 number，不补末尾零，也可能使用科学计数法。修改 `precision` 只重新格式化当前值，不重播。返回值仍受 IEEE-754 表示范围约束，动画展示值不作为十进制账务计算结果。

<demo src="../example/demos/CountToFloor.zh-CN.tsx"></demo>

### 零时长与重新播放

时长为有限非负毫秒数。0 在下一帧到达目标；负数、NaN 和无穷值会产生开发环境属性诊断，并安全地按 0 处理，不会持续请求动画帧。下一帧执行前暂停或卸载会取消本次完成。字符串时长保留原有 `parseFloat` 转换；`reset` 重新读取 `autoStart`。`onEnd` 仍为普通通知，不等待监听器返回的 Promise。

<demo src="../example/demos/CountToZero.zh-CN.tsx"></demo>

### 更换曲线与重播

修改 `timingFunction` 在下一次 `reset` 生效（包括 `from`、`to` 或 `duration` 变化触发的重置），不自动重启当前播放。`pause`/`start` 继续原曲线；`reset` 使用最新函数创建新播放。省略函数恢复线性缓动。曲线可以提前到达目标值，但 `onEnd` 仍在本次时长完成时通知。

<demo src="../example/demos/CountToEasing.zh-CN.tsx"></demo>
