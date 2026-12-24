当前位置（最后一级）默认使用主文字色，不额外加粗，并标记 `aria-current="page"`。纯文本无点击反馈；配置 `href` 的链接、绑定 `onClick` 的操作和下拉入口显示品牌色、手型及悬停 / 按下反馈，键盘聚焦时显示焦点轮廓。`onClick` 操作支持 Enter 和空格。最后一级通常保持纯文本；显式提供链接或操作时仍可交互。

触屏设备上，可点击项的触摸区域至少为 44 × 44px；按下显示底色和下划线，松手后恢复，不保留鼠标悬停效果。默认省略图标仅用于提示；如需查看隐藏路径，可通过 `moreIcon` 提供可聚焦的按钮并组合 Tooltip。

默认导航区域和省略提示的无障碍名称随当前语言变化；可通过根组件的 `aria-label` 自定义导航区域名称。

### 介绍

用于识别页面在层次结构中的位置，并按需向上返回。API 对齐 Cedar Design Web 的核心能力（`routes` / `maxCount` / `separator`），不包含 PC 向的 sticky。

## 基础示例

### 基本使用

<demo src="../example/demos/BreadcrumbBasic.zh-CN.tsx"></demo>

## 内容与展示

### 参数化配置

通过 `routes` 传递面包屑数据。默认仅为前面的层级渲染链接，最后一级保持文本；可用 `itemRender` 自定义渲染。

<demo src="../example/demos/BreadcrumbRoutes.zh-CN.tsx"></demo>

### 下拉菜单

<demo src="../example/demos/BreadcrumbDemo.zh-CN.tsx"></demo>

### 显示省略

通过 `maxCount` 限制展示数量，超出部分折叠为省略号；可用 `moreIcon` 自定义省略图标。

示例在 Tooltip 内使用可聚焦的按钮，支持键盘聚焦及触屏点击。

<demo src="../example/demos/BreadcrumbMaxCount.zh-CN.tsx"></demo>

### 链接与点击

对比纯文本、`href` 链接和 `onClick` 操作。点击后下方显示选择结果；最后一级默认保持纯文本。省略项不会触发 `onClick`。

<demo src="../example/demos/BreadcrumbLinks.zh-CN.tsx"></demo>

## 自定义与插槽

### 自定义分隔符

通过 `separator` 属性自定义分隔符；子项配置优先于父级。同一示例对比自定义节点分隔符、父级属性和子项覆盖。

<demo src="../example/demos/BreadcrumbSeparator.zh-CN.tsx"></demo>

### 自定义图标

<demo src="../example/demos/BreadcrumbIcon.zh-CN.tsx"></demo>

`routes` 中含 `children` 的项目保留父路径链接，并提供独立的下拉按钮；选择子项时根组件触发 `onSelect(route, event)`，由业务决定是否导航。手写 `Breadcrumb.Item` 的 `onSelect` 仍由该项监听。
