悬浮动作按钮组件，按下可显示一组动作按钮。

示例提供实时预览区，点击动作后弹出 Message 并收起。调整方向时会将按钮移到可容纳菜单的一侧，避免菜单跑出屏幕。hover 适合鼠标操作，触摸设备建议使用 click。

普通预览使用 `fixed={false}`、`popupContainer={false}`，定位在预览容器内。拖拽示例保留默认的 `fixed={true}` 以启用拖拽能力，使用 `popupContainer={false}` 将按钮留在预览容器内，拖动边界按容器尺寸计算。拖拽使用触摸手势。

开启或关闭拖拽时，预览区和按钮持续显示；关闭后停止拖动。预览区随页面正常滚动。

## 基础示例

### 基础用法

按需直接导入时，请同时导入 `@maple-design/ui-react/fab/style`；也可使用全量样式 `@maple-design/ui-react/style`。

<demo src="../example/demos/FabDemo.zh-CN.tsx"></demo>

## 外观与状态

### 主题色按钮

<demo src="../example/demos/FabStatus.zh-CN.tsx"></demo>

### 禁用

<demo src="../example/demos/FabDisabled.zh-CN.tsx"></demo>

## 外观与定位

### 触发器位置

<demo src="../example/demos/FabPosition.zh-CN.tsx"></demo>

## 动作与交互

### 触发方式

<demo src="../example/demos/TriggerMode.zh-CN.tsx"></demo>

### 动作菜单弹出方向

<demo src="../example/demos/FabPlacement.zh-CN.tsx"></demo>

### 开启拖拽

<demo src="../example/demos/FabDrag.zh-CN.tsx"></demo>

### 整体显示/隐藏

<demo src="../example/demos/FabVisibility.zh-CN.tsx"></demo>

### 动作菜单展开/收起

<demo src="../example/demos/FabControlled.zh-CN.tsx"></demo>

### 自定义触发器

<demo src="../example/demos/FabCustomTrigger.zh-CN.tsx"></demo>

### visible 与 v-if

不需要保留实例时，直接使用条件渲染 `{showFab && <MpFab />}`，无需再传 `visible`。卸载会销毁 FAB、拖拽状态与动作子组件；重新挂载会重新读取 `defaultOpen`。`visible={showFab}` 保留实例和内部状态，只隐藏触发器与动作内容。FAB 默认通过 Drag/Portal 挂到弹层容器，`visible` 在实际内容内部控制显示。动作菜单自身仍使用 `open`。

默认图标按钮有本地化名称；可通过 `aria-label` 或 `aria-labelledby` 指定名称。若有动作，触发器还暴露 `aria-expanded` 和 `aria-controls`。自定义触发器应把 `renderTrigger` 提供的 `triggerProps` 展开绑定到实际可聚焦按钮，并由业务自行处理禁用。

hover 模式支持触发器上的 Enter/Space；焦点仍在触发器或动作区时鼠标离开不会收起，焦点与鼠标均离开时收起。Escape 请求关闭，焦点位于动作区时回到触发器。动作点击不会自动关闭，业务可使用 `open` 与 `onOpenChange` 收起。

`onOpen`/`onClose` 与 `onOpenChange` 表示交互请求，受控父级可以拒绝；外部改变 `open` 或禁用时的状态变化不保证产生相应请求事件。`onOpened`/`onClosed` 在动画结束时提供动作区元素。位置与展开方向均是物理方向，动作区不会自动翻转；`FabDrag` 为 boolean 或包含 `axis`、`attraction`、`boundary` 的对象。
