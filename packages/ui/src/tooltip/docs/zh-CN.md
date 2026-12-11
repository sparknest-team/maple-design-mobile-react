# 文字提示

将鼠标移入按钮或用 Tab 键聚焦按钮可查看提示。按 Escape 关闭。

```tsx
export default function DraftHint() {
  return (
    <MpTooltip content="草稿仅对你可见。" status="info">
      <button type="button">保存草稿</button>
    </MpTooltip>
  );
}
```

可从包根入口或组件子路径导入 `tooltipProps`。使用 `Tooltip.setPropsDefaults` 设置默认值，实例的显式属性优先。
