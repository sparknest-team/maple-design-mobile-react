使用内置主题或 `Themes.fromSeed` 统一页面外观，再按需要覆盖少量公开 CSS 变量。包裹整个应用时是应用全局主题，包裹子树时是局部主题；两者使用相同的继承规则，不修改 `html`，也不会影响其他应用根节点。

### 如何选择

| 定制场景 | 推荐方式 | 适用边界 |
| --- | --- | --- |
| 默认主题切换亮／暗模式 | `<MpThemeProvider theme={mode}>`（`'light' \| 'dark'`）或 `Themes.default[mode]` | 直接复用内置默认青绿色体系，无需调用 `fromSeed` |
| 整个应用使用内置品牌皮肤 | `<MpThemeProvider theme={Themes.firefly[mode]}>` | 一键启用萤火虫双品牌色（黄绿主按钮 + 辅助紫交互强调 + 胶囊圆角）及亮暗适配 |
| 自定义企业品牌主色／圆角／密度 | 预先用 `Themes.fromSeed({ primary, accent, mode, ... })` 生成亮／暗主题并传给 `theme` | **全局换品牌色首选**：1 个种子色自动推导 OKLCH 10 阶色板、选中表面与实心按钮自动反差文字色 |
| 统一修改一类共享结构（所有弹层、选项） | 在 `MpThemeProvider` 的 `styleVars` 覆盖 `--mp-sys-popup-border-radius` 等 System 共享原型变量 | 一行联动所有弹层、下拉选项与内部共享子面板 |
| 只修改一个区域或单个组件 | `<MpThemeProvider styleVars={…}>` 覆盖 `--mp-button-border-radius` 等公开组件变量 | 影响边界最清晰，详情见本页分层说明及各组件文档底部的 `CSS Variables` 表 |

## 基础示例

### 内置主题预览

切换品牌和亮暗模式，比较同一份预约表单。输入、选择、开关和校验提示均可操作，提交仅在本地演示。

<demo src="../example/ThemesDemo.zh-CN.tsx"></demo>

## 局部主题与定制

### 局部定制

选择一种颜色，“定制按钮”随之变化，“默认按钮”继续使用页面主题。这个例子只覆盖按钮的颜色和圆角，不修改站点全局主题。

<demo src="../example/ThemeLocal.zh-CN.tsx"></demo>

### 动态种子主题（fromSeed）

当内置预设不满足业务品牌色时，使用 `Themes.fromSeed` 从 1 个主色（或 `primary + accent` 双品牌色）实时推导完整亮／暗主题、圆角档位与自动对比度前景色。

<demo src="../example/ThemeSeed.zh-CN.tsx"></demo>

## 品牌与状态对照

### 萤火虫按钮使用场景

沿用现有 `status` × `variant` API：黄色 `primary`、中性 `secondary`、紫色 `tertiary`。切换卡片背景对照透明按钮，再操作单选、多选、开关、滑块、输入框和链接，查看紫色交互反馈。

<demo src="../example/ThemeFirefly.zh-CN.tsx"></demo>

### 更多组件状态

需要检查主题在不同尺寸、字段变体、禁用、只读、错误和上传状态下的表现时，再展开对应分组。控制项和恢复入口始终可用。

<demo src="../example/ThemeStates.zh-CN.tsx"></demo>

## ThemeProvider 示例

### 变量覆盖

<demo src="../../theme-provider/example/demos/ThemeVariables.zh-CN.tsx"></demo>

### 根部与嵌套

切换弹层挂载位置后，菜单仍使用触发位置的主题。浅色边界替换预设，但继承外层覆盖值。

<demo src="../../theme-provider/example/demos/ThemeNested.zh-CN.tsx"></demo>
