链接组件，用于页面跳转。

## 基础示例

### 基础用法

<demo src="../example/demos/LinkDemo.zh-CN.tsx"></demo>

## 外观与状态

### 链接尺寸与语义颜色

比较尺寸和语义颜色；导航目标、禁用拦截和加载反馈保留独立行为示例。

<details>
<summary>配置说明与使用限制</summary>

#### 五种尺寸

通过 `size` 设置五档尺寸，文字、图标和加载图标同步缩放，默认 `md`。

</details>

<demo src="../example/demos/LinkAppearance.zh-CN.tsx"></demo>

### 链接模式

<demo src="../example/demos/LinkNativeAttributes.zh-CN.tsx"></demo>

### 下划线

<demo src="../example/demos/LinkUnderlineModes.zh-CN.tsx"></demo>

### 禁用状态

<demo src="../example/demos/LinkDisabledNavigation.zh-CN.tsx"></demo>

### 悬浮态底色

支持 `hoverable`（默认 `false`），开启后增加内边距与悬浮/按下底色；不影响 `underline`。键盘聚焦通过 `:focus-visible` 显示焦点轮廓，无需开启 `hoverable`。

禁用或加载时移除 `href` / `target` / `rel`，阻止点击并退出 Tab 顺序（包括显式 `tabIndex`）。`loading` 优先于自定义 `icon`，动态图标节点实时更新。

<demo src="../example/demos/LinkHoverBackground.zh-CN.tsx"></demo>

## 内容与展示

### 图标

<demo src="../example/demos/LinkDecorativeIcons.zh-CN.tsx"></demo>

### 萤火虫配色

primary、secondary、tertiary 链接使用与同状态 Button 的 text/outline 形态一致的文字角色。示例为明亮主色、紫色文字使用深蓝背景，为浅色模式的 secondary 使用浅色背景，与 Button 示例保持一致。

<demo src="../example/demos/LinkThemeColors.zh-CN.tsx"></demo>

## 交互与控制

### 加载中

<demo src="../example/demos/LinkReportDownload.zh-CN.tsx"></demo>
