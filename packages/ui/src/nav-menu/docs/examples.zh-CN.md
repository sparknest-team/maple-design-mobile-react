移动端提供横向筛选入口，支持 NavMenu / NavMenuItem、独立选中值、标题跟随、插槽和受控状态；不提供桌面侧栏、折叠导航、悬停展开或“更多”收纳。

## 基础示例

### 横向筛选栏

分类使用纵向选项，地区横向平铺；普通面板默认通栏。更多筛选通过 `popupLayout="full"` 撑满筛选栏下方可视区域，自定义内容负责草稿、应用、重置及固定底部操作区。

<demo src="../example/demos/NavMenuDemo.zh-CN.tsx"></demo>

## 布局与排列

### 长内容与固定操作区

普通面板限制在剩余可视区域内，长列表在面板内滚动；铺满面板的正文独立滚动，底部按钮始终保留。展开时锁定背景滚动。

<demo src="../example/demos/LongFilterPanel.zh-CN.tsx"></demo>

## 数据与状态控制

### 受控状态与禁用

服务端渲染时，初始展开的菜单项会输出面板，支持分组和独立使用。入口通过 `aria-controls` 关联已创建的面板。设置 `popupContainer={false}` 时可在服务端页面直接原地输出展开面板。

<demo src="../example/demos/ControlledOrderFilters.zh-CN.tsx"></demo>

`value` 保存每个 Item 独立的筛选值；`open` 控制面板展开。更新回调只是请求，受控父级必须接收更新；父级拒绝关闭时面板保持展开。非受控入口同一时间只展开一个，切换入口不清空其他值或已挂载内容。关闭不会自动应用或重置表单。

使用 `renderContent` 时，自定义面板的无障碍名称跟随入口的名称；入口可通过 `aria-label` 或 `aria-labelledby` 指定名称。请确保自定义入口具有有意义的名称。

默认标题跟随匹配选项，无匹配时使用 `label`；`renderLabel` 可固定标题。`highlight` 只覆盖视觉强调，打开面板不会让筛选自动生效。需要根级业务单选时，为 Item 设置唯一 `name`，并使用根 `activeItem`。

## 交互与控制

### 面板状态与关闭

<demo src="../example/demos/OrderFilterPanelState.zh-CN.tsx"></demo>

### 两端对应关系

两端面板均在首次展开时创建，关闭或切换入口后默认保留挂载，内部草稿和分支展开状态继续保留。设置 `unmountOnClose` 后，在关闭过渡结束时卸载面板；再次展开会重新创建内部组件，但不会清空 Item 自身的选中值。草稿提交、重置和筛选生效时机由业务决定。

根 `close()` 只请求关闭 Item 面板并恢复入口焦点，不改变选中值、`activeItem` 或桌面导航树的 `expandedKeys`。受控 `open` 拒绝更新时仍保持展开。当 `open` 为真时，添加 `renderContent` 或传入选项即可展开。移除 `renderContent` 后，有选项时显示选项列表，选项为空时收起面板。Activity 隐藏期间隐藏面板并请求关闭，重新激活时仍以受控值为准。

Item 的选中值、展开状态、事件、插槽上下文及 `select/close/setOpen` 方法保持一致。两端根菜单都提供 `close/resize/setActiveItem`。`name` 必须在当前菜单内唯一，动态修改后会释放旧名称；同一次更新允许交换名称或在重排时复用旧名称，以更新完成后的名称检查重复。纵向选项会在初始值、受控值或 `options` 更新时展开当前值的可用祖先路径；用户仍可手动收起分支。

| 能力 | Cedar | Maple |
| --- | --- | --- |
| 根菜单 | options 导航树或 Item 入口；默认 vertical | 仅 Item 筛选栏；默认 horizontal |
| popupLayout | dropdown（默认）/ full-width / full-height / full | full-width（默认）/ full |
| 面板起点 | 当前入口底边 | 整个筛选栏底边；独立 Item 使用自身底边 |
| 触发与定位 | trigger / placement | 固定点击向下展开 |
| 遮罩与滚动 | 非模态，不锁背景滚动 | 根级 overlay / overlayClosable / lockScroll / escToClose / zIndex |
| 主题 | theme 可覆盖 | 跟随全局主题，无 theme 属性 |
| 导航树专用方法 | showOption / scrollTo / setCollapsed | — |

两端 `NavMenuItemProps['popupLayout']` 分别声明本端支持的值域；Maple 的 `NavMenuProps['mode']` 仅为 `horizontal`，`optionsMode` 仍支持两个方向。入口 `children` 替换入口内部内容，移动端位于原生按钮中，请使用文本、图标等非交互内容；表单和操作按钮放在 `renderContent`。
