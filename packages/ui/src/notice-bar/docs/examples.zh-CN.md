用于展示临时性的系统通知或运营消息。

## 基础示例

### 基本使用

<demo src="../example/demos/NoticeBarTypes.zh-CN.tsx"></demo>

### 暂停滚动

通过 `paused` 和操作区按钮提供持续暂停或继续；系统设置为减少动画时，内容会静态换行显示。

`speed` 表示每秒移动的 CSS 像素。容器、文字或插槽内容尺寸变化后会重新计算周期；调整周期时保留动画进度，视觉位置可能随尺寸变化。需要读者控制持续滚动时，可像下例一样在 `action` 中提供暂停按钮，或使用 `closable` 提供关闭入口。

<demo src="../example/demos/NoticeBarPausable.zh-CN.tsx"></demo>
