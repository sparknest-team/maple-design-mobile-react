更换或清空浮层引用，以及卸载组件时，会移除旧窗口的滚动监听。

关闭或解绑后，尚未执行的定位和滚动关闭任务不会影响后续打开的浮层。

`mouseEnterDelay`／`mouseLeaveDelay` 是交互请求延迟，独立于 CSS 进出时长。取消、替换、Activity 隐藏或卸载后，旧已出队回调不会提交；停用或卸载后保留的请求方法不再调度。重新激活接受新请求、不重放旧延迟，受控 `open` 仍由调用方决定。

连续点击两个独立触发器时，先关闭之前的顶层浮层，再打开新的浮层；嵌套子浮层仍视为父层内部。受控 `open` 只发出关闭请求，调用方仍可决定是否接受。

### 介绍

无视觉样式的锚点浮层基础组件，统一负责触发、定位、挂载、层级和打开状态。业务提示优先使用 Tooltip，结构化内容使用 Popover，命令选择使用 Menu；只有构建新的浮层组件时才直接使用 Trigger。

## 基础示例

### 基础用法

自定义弹层主题时，把变量设在弹层实际挂载的容器上。

<demo src="../example/demos/TriggerDemo.zh-CN.tsx"></demo>

## 布局与排列

### 方位与箭头

`placement` 是首选方位，`autoFitPosition` 默认 `true` 时最终方位可能变化；它不是 `position` 坐标。`top-start` 与 `top-left` 不是同一种枚举：前者是锚点方位及沿边对齐，后者是容器角落。`top`/`bottom` 的 `start`/`end` 随阅读方向镜像；`left`/`right` 仍是物理方位，纵向 `start`/`end` 维持上下语义。

<demo src="../example/demos/TriggerPlacement.zh-CN.tsx"></demo>

## 交互与控制

### 受控状态与偏移

`popupOffset` 是沿 `placement` 主轴向外的距离；`popupTranslate` 是屏幕 x/y 轴上的附加平移。

本例通过 `open` 与 `onOpenChange` 接受开关请求，面板显示父级实际值。外部打开/关闭按钮直接更新父级；触发元素上的 Enter/Space 会产生按钮点击，Escape 或外部点击请求关闭。

弹层位于封闭 Shadow DOM 时，外部点击会等浏览器派发完事件再处理。在处理前将 `clickOutsideToClose` 设为 `false`，弹层会继续保持打开。

保留实例方法 `allowClose()` 供已有调用方使用。关闭行为遵循当前触发与关闭配置。

内置 CSS 过渡遵循 `prefers-reduced-motion: reduce`。关闭过渡不改变最终显隐、选中／展开状态及事件语义；内容内自定义动画由应用自行控制。

<demo src="../example/demos/TriggerControlled.zh-CN.tsx"></demo>
