# Drag 拖动

用手指拖动子内容。默认可在两个方向移动，设置 `axis="x"` 或 `axis="y"` 可以限制方向。设置 `attraction="x"`、`"y"` 或 `"xy"` 后，松手时会在指定方向吸附到最近的边缘。

[完整示例](../example/demos/DragDemo.zh-CN.tsx)

`popupContainer={false}` 将元素定位在当前布局中，外层容器可用 `position: relative` 建立拖动范围。也可将选择器或元素传给 `popupContainer`。默认挂载到所在文档的 body。边界的四个方向分别接受像素数值或使用 px、rem、vw、vh、vmin、vmax 的长度。

拖动内容沿用声明位置的阅读方向，即使挂载到外部容器也会随原位置更新。可在 `Drag` 上通过原生 `dir` 属性指定方向。[外部容器的阅读方向示例](../example/demos/PortalDirection.zh-CN.tsx)

通过 `ref` 调用 `resize()` 可以在布局改变后重新测量并限制位置。`reset()` 取消当前手势并恢复调用方设置的初始定位样式。`disabled` 禁用拖动，普通点击仍可触发 `onClick`。
