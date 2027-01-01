# 配送进度

[API 参考](./api.zh-CN.md)

横向页签的方向键、面板滑动和溢出滚动按钮都随阅读方向切换。通过 Portal 渲染时，如果页签列表所在的 DOM 没有指定方向，就沿用 LocaleProvider 提供的方向。

```tsx
export default function DeliveryTabs() {
  return <MpTabs tabListAriaLabel="配送进度" activationMode="manual" lazyLoad>
    <MpTabPane name="order" title="订单">订单已确认</MpTabPane>
    <MpTabPane name="tracking" title="物流">包裹已发出</MpTabPane>
  </MpTabs>;
}
```

## 可编辑标签与面板生命周期

使用新增按钮打开新标签，按 Delete 请求关闭。通过 Portal 放到标签栏外的操作保留独立的事件和焦点。`lazyLoad` 延迟首次挂载，`destroyOnHide` 离开时卸载内部内容。 [查看中英文示例](#components/tabs)

查看[完整示例目录](examples.zh-CN.md)。

`TabsItems` 接收原生的 `onTouchStart`、`onTouchEnd` 和 `onTouchCancel`。在开始或结束回调里调用 `preventDefault()` 可取消本次面板切换。需要异步拦截切换（如检查未保存表单或权限确认）时，请传入 `beforeChange(name, previousName)`：Promise 等待期间自动维护 `aria-busy` 与同目标防重锁，返回 `false` 或 reject 时阻止切换且不触发 `onChange`。
