用于在列表顶部提供下拉刷新交互。

## 基础示例

### 基本使用

<demo src="../example/demos/PullRefreshList.zh-CN.tsx"></demo>

`animationDuration` 和 `successDuration` 接受非负有限毫秒数或纯数字字符串，0 有效；其他值回退到各自默认值。`successBgColor` 省略时使用主题背景，`successColor` 省略时使用成功色 token，而不是继承普通状态的内联颜色。

选择器目标须在绑定时存在；无效选择器或缺失目标会报错。改变 `target` 会重新绑定并按当前 `value` 收敛状态。组件未公开正式的命令式刷新方法。

为键盘用户提供调用同一刷新业务函数的按钮，并用业务状态设置按钮的 `disabled` 和 `aria-busy`；同时可通过独立的 `role="status"` 区域播报完成或失败。`onRefresh` 是通知，受控模式下业务需接收 `onValueChange` / `onChange` 的 `true` 并在结束时将 `value` 设为 `false`，事件返回的 Promise 不控制状态。
