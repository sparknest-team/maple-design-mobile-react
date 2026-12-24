示例滚动容器使用当前主题背景，暗色模式下同样保持列表文字可读。

行为型无限加载器。它只负责触底检测与分页状态，列表展示可组合 `List`、`Cell` 或业务内容。

## 基础示例

### 基础用法

<demo src="../example/demos/InfiniteScrollDemo.zh-CN.tsx"></demo>

## 内容与展示

### 失败重试

<demo src="../example/demos/InfiniteScrollRetry.zh-CN.tsx"></demo>

## 自定义与插槽

### 自定义状态

<demo src="../example/demos/InfiniteScrollCustom.zh-CN.tsx"></demo>

## 生命周期与边界

### 测量绑定生命周期

未提供 `target` 时自动查找最近的滚动父级；也可传 CSS 选择器或 `HTMLElement`。数字 `bottomOffset` 按 px，字符串按完整 CSS length 换算，支持 `rem`、`em`、`vh`、`vw` 与 `calc(...)`。

<demo src="../example/demos/InfiniteScrollBinding.zh-CN.tsx"></demo>

#### 错误区域与重试

自定义重试操作请使用按钮，支持键盘 Enter/Space。示例中的模拟请求会在卸载或停用时清理计时器，避免离开页面后继续回写。默认错误区可点击重试；自定义 `error` 渲染函数可使用同一个 `retry` 方法：

```tsx
<MpInfiniteScroll
  status={status}
  onStatusChange={setStatus}
  onLoad={loadMore}
  onRetry={loadMore}
  error={(retry) => <MpButton onClick={retry}>重新加载</MpButton>}
/>
```

#### 与 PullRefresh 组合

刷新期间使用 `disabled` 暂停分页。刷新完成后替换数据、重置 `status`，再启用并在必要时调用 `infiniteScrollRef.current?.check()`。隐藏的 Tab 或 React `Activity` 不会触发加载，重新激活后会自动检查。组件触底时先同步调用 `onStatusChange("loading")`，再调用 `onLoad` 并立即加锁；父组件完成请求后必须把状态设为 `"idle"`、`"error"` 或 `"finished"`。`retry()` 只触发 `onRetry`，不会额外触发 `onLoad`。
