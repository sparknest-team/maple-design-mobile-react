# 浮动面板

通过 `anchors` 指定可停靠的高度，单位为像素。松手后面板停在最近的高度。默认停靠点为 100px 和所在窗口高度的 60%。

[完整受控示例](../example/demos/FloatingPanelDemo.zh-CN.tsx)

将手柄向上拖到 300px，再向下拖回 100px。[连续拖动示例](../example/demos/FloatingPanelConsecutiveGestures.zh-CN.tsx)会显示两次停靠高度。

使用 `defaultValue` 设置非受控初始高度。设置 `value` 后由父组件决定当前高度，可在 `onValueChange` 中接受新值。松手选中另一个停靠点时，依次调用 `onValueChange`、`onChange` 和 `onHeightChange`，并传入拟更新的高度，取消手势会丢弃草稿。

默认可拖动顶部手柄和内容区。面板完全展开后，内容可以滚动；内容在顶部时向下拖动可收起面板。设置 `contentDraggable={false}` 可将拖动限制到手柄。`header` 可替换默认手柄，`safeArea` 为底部及两侧预留安全区。

默认挂载到所在文档的 body。设置 `popupContainer={false}` 可在原地渲染，也可传入元素或选择器指定挂载点。

面板沿用声明位置最近的阅读方向，挂载到其他容器后也会跟随外层 `dir` 切换。可通过面板的 `dir` 显式覆盖。
