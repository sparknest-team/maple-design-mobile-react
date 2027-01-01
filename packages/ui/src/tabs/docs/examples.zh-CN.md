导航与内容使用同一套 API，PC 和移动端通过主题变量保留视觉密度差异。

## 基础示例

### 最简单用法

最简单的写法只需要在 `Tabs` 中声明带 `title` 的 `TabPane`，导航与内容会自动生成。

<demo src="../example/demos/TabsDemo.zh-CN.tsx"></demo>

## 外观与状态

### 外观组合

适用于同级内容之间的切换。调整变体、尺寸，用相同数据观察变化。内容保持一致，便于比较不同设置的实际效果。

<demo src="../example/demos/Appearance.zh-CN.tsx"></demo>

## 外观与方向

### 样式变体

`variant` 控制导航外观；卡片和胶囊样式也使用相同的标签与内容结构。

<demo src="../example/demos/Variants.zh-CN.tsx"></demo>

### 方向与指示器位置

相同 token 后缀在两端意义一致，只有默认值不同。[完整跨端对比与设计依据](https://github.com/sparknest-team/maple-design-mobile/blob/main/packages/ui/src/tabs/docs/comparison.md)。

支持 xs / sm / md / lg / xl 五档尺寸。默认 md，支持显式 size 与 DOM dir。未激活面板被隐藏，InfiniteScroll 会随面板可见性工作。

通过选项切换横向、纵向布局和指示器所在方向；还可以交换 `TabsNavs` 与 `TabsItems` 的声明顺序，将导航放在内容的另一侧。

<demo src="../example/demos/Position.zh-CN.tsx"></demo>

### 图标与导航插槽

TabNav 支持图标与纵向排列；TabsNavs 支持前后附加内容。

<demo src="../example/demos/Icons.zh-CN.tsx"></demo>

### 自定义内部样式

<demo src="../example/demos/CustomStyle.zh-CN.tsx"></demo>

六个样式属性统一配置在 Tabs 上，对所有对应项生效。自定义类名与内置类名合并；内联样式可覆盖默认间距。`itemWrapper*` 对应 role="tabpanel" 外层，`item*` 对应实际内容内层，`tab*` 对应导航标签外层。

内容间距使用 `itemStyle`，导航整体间距可通过 TabsNavs 的 `style` 或 CSS token 调整。

## 导航与内容组合

### 仅导航

只需要标签导航时，无需编写内容组件；直接在 `TabsNavs` 中声明 `TabNav` 即可。

<demo src="../example/demos/Navigation.zh-CN.tsx"></demo>

导航属性与状态组合：

<demo src="../example/demos/NavsReview.zh-CN.tsx"></demo>

## 内容与展示

### 横向滚动与手势切换

标签较多时导航可横向滚动：移动端直接拖动导航，PC 使用鼠标滚轮或触控板。开启 `swipeable` 后，还能在内容区域左右滑动切换；滑动会跳过禁用项。

<demo src="../example/demos/Scrollable.zh-CN.tsx"></demo>

## 交互与动态标签

### 按需挂载内容

`lazyLoad` 在首次打开面板时才挂载内容；`destroyOnHide` 在离开面板时卸载内容，适合无需保留内部状态的页面。

<demo src="../example/demos/LazyTabDrafts.zh-CN.tsx"></demo>

### 动态增删标签

编辑模式支持增加和关闭标签，数据仍由使用者维护。

<demo src="../example/demos/EditableDeliveryTabs.zh-CN.tsx"></demo>

### 受控切换

传入受控 `value` 时，父组件可以通过按钮切换当前页，也能读取用户点选后的值；若需要在切换前拦截未保存表单或异步校验权限，可配置 `beforeChange(name, previousName)` 前置守卫，守卫通过后才触发 `onChange`。

<demo src="../example/demos/Controlled.zh-CN.tsx"></demo>
