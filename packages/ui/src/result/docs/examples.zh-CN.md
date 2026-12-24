用于向用户展示结果。

## 基础示例

### 基本使用

「下一状态」循环六种本地结果状态并更新标题与图形，「重置状态」恢复 `info`；按钮不发请求或导航。`Result` 只展示传入的 `status`，不根据标题文字推断成功或失败。

<demo src="../example/demos/ResultBasic.zh-CN.tsx"></demo>

## 内容与展示

### 状态

结果状态支持 `info`、`success`、`warning`、`danger`、`question`、`empty`、`403`、`404` 和 `500`。内置图形的入场动画受 `animation` 和系统减少动态效果设置控制。自定义 `icon` 替代内置图形并可接收归一化的 `size`，其大小和动画由自定义内容控制。

<demo src="../example/demos/ResultPopup.zh-CN.tsx"></demo>
