## NavMenu API

从 `@maple-design/ui-react/nav-menu` 导入 `NavMenu`、`NavMenuItem`、`NavMenuProps`、`NavMenuInstance`。按需样式入口为 `@maple-design/ui-react/nav-menu/style`。

### NavMenu 属性

当前激活入口（`activeItem`）、单个入口内的选中值与面板展开状态各自独立。切换入口时复用同一层遮罩；服务端渲染多个内联面板时，水合前也只显示一层遮罩。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `activeItem` | `NavMenuKey \| null` | `undefined` | 受控激活的业务入口 `name`。 |
| `defaultActiveItem` | `NavMenuKey \| null` | `null` | 非受控初始激活的业务入口 `name`。 |
| `mode` | `'horizontal'` | `'horizontal'` | 导航栏排列方向。 |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | 导航栏尺寸。 |
| `disabled` | `boolean` | `false` | 整组导航入口是否禁用。 |
| `popupContainer` | `string \| HTMLElement \| false` | - | 组内面板默认挂载容器；传 `false` 时原地渲染。 |
| `popupClass` | `string` | - | 组内下拉面板附加类名。 |
| `overlay` | `boolean` | `true` | 是否显示组内共用的背景遮罩。 |
| `overlayClosable` | `boolean` | `true` | 点击遮罩时是否请求关闭组内已打开的面板。 |
| `lockScroll` | `boolean` | `true` | 面板打开期间是否锁定背景滚动。 |
| `escToClose` | `boolean` | `true` | 按下 Escape 时是否请求关闭组内已打开的面板。 |
| `zIndex` | `number` | - | 自定义共用遮罩与面板的叠放层级。 |

### NavMenu 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 声明 `NavMenu.Item`（或 `NavMenuItem`）业务入口列表。 |

### NavMenu 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onActiveItemChange` | `(key: NavMenuKey \| null) => void` | 激活的业务入口发生变化时触发。 |

### NavMenu 实例方法

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `close` | `() => void` | 关闭当前组内所有已打开的入口面板。 |
| `resize` | `() => void` | 重新测量导航栏边界并更新面板定位。 |
| `setActiveItem` | `(key: NavMenuKey \| null) => void` | 以编程方式切换当前激活的业务入口。 |

### NavMenuItem 属性

组内多个入口同时打开或切换时，取第一个已打开入口的挂载容器配置；点击遮罩或按 Escape 会请求关闭该组所有已打开的面板。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `name` | `NavMenuKey` | - | 业务入口唯一标识，与 `NavMenu` 的 `activeItem` 对应。 |
| `value` | `NavMenuKey \| null` | `undefined` | 该入口内受控选中的选项键值。 |
| `defaultValue` | `NavMenuKey \| null` | `null` | 该入口内非受控初始选中的选项键值。 |
| `options` | `NavMenuOption[]` | `[]` | 面板内的选项、分组或分隔线数据。 |
| `fieldNames` | `NavMenuFieldNames` | - | 将 `key`、`label`、`children`、`disabled` 映射为业务字段名。 |
| `highlight` | `boolean` | `undefined` | 是否高亮显示入口触发按钮。 |
| `disabled` | `boolean` | `undefined` | 是否禁用当前入口；未指定时继承 `NavMenu` 的 `disabled`。 |
| `open` | `boolean` | `undefined` | 受控控制当前入口面板的展开状态。 |
| `defaultOpen` | `boolean` | `false` | 当前入口面板的非受控初始展开状态。 |
| `hideOnSelect` | `boolean` | `true` | 在面板内完成选择后是否自动收起面板。 |
| `unmountOnClose` | `boolean` | `false` | 面板收起后是否销毁内部 DOM。 |
| `popupLayout` | `'full-width' \| 'full'` | `'full-width'` | 弹层尺寸布局模式（撑满宽度或铺满剩余可视区域）。 |
| `optionsMode` | `'vertical' \| 'horizontal'` | `'vertical'` | 面板内选项列表的排列方向。 |
| `popupContainer` | `string \| HTMLElement \| false` | - | 覆盖当前入口面板的挂载容器。 |
| `popupClass` | `string` | - | 当前入口面板的附加类名。 |
| `popupStyle` | `CSSProperties` | - | 当前入口面板的内联样式。 |

### NavMenuItem 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `label` | `ReactNode \| ((context: NavMenuRenderContext) => ReactNode)` | 入口按钮显示的标题内容。 |
| `children` | `ReactNode \| ((scope: NavMenuItemSlotContext) => ReactNode)` | 自定义入口触发内容或基于 `{ value, selectedOption, active, open, select, close }` 渲染。 |
| `renderLabel` | `(scope: NavMenuItemSlotContext) => ReactNode` | 根据入口状态上下文自定义入口标签。 |
| `renderIcon` | `(scope: NavMenuItemSlotContext) => ReactNode` | 根据入口状态上下文自定义入口右侧指示图标。 |
| `renderContent` | `(scope: NavMenuItemSlotContext) => ReactNode` | 自定义下拉面板完整内容，可通过 `scope.select` 与 `scope.close` 提交选择并收起。 |
| `renderOptionLabel` | `(scope: NavMenuRenderContext) => ReactNode` | 根据 `{ option, active, expanded, level }` 自定义面板内候选项标签。 |
| `renderOptionIcon` | `(scope: NavMenuRenderContext) => ReactNode` | 根据 `{ option, active, expanded, level }` 自定义面板内候选项前置图标。 |
| `renderOptionExtra` | `(scope: NavMenuRenderContext) => ReactNode` | 根据 `{ option, active, expanded, level }` 自定义面板内候选项尾部内容。 |

### NavMenuItem 事件回调

选择候选项时，依次触发 `onValueChange`、`onChange`，最后触发 `onSelect`。

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(value: NavMenuKey \| null) => void` | 请求更新入口选中值时首先触发。 |
| `onChange` | `(value: NavMenuKey \| null) => void` | 入口选中值变化通知，在 `onValueChange` 之后、`onSelect` 之前触发。 |
| `onSelect` | `(value: NavMenuKey \| null, option?: NavMenuOption, event?: Event) => void` | 选中候选项时触发，携带键值、原始选项对象（若存在）及触发事件。 |
| `onOpenChange` | `(open: boolean) => void` | 当前入口面板展开状态请求变更时触发。 |

### NavMenuItem 实例方法

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `select` | `(key: NavMenuKey \| null, event?: Event) => void` | 以编程方式选中该入口下的指定键值。 |
| `close` | `() => void` | 关闭当前入口面板。 |
| `setOpen` | `(open: boolean) => void` | 设置当前入口面板的打开或关闭状态。 |
