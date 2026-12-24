使用内置主题统一页面外观，再按需要覆盖少量 CSS 变量。包裹整个应用时是应用全局主题，包裹子树时是局部主题；两者使用相同的继承规则，不修改 `html`，也不会影响其他应用根节点。

### 如何选择

| 需求 | 推荐方式 |
| --- | --- |
| 整个应用使用一种品牌风格 | `<MpThemeProvider theme={Themes.firefly[mode]}>` |
| 只修改一个区域或组件 | `<MpThemeProvider styleVars={…}>` |
| 查找可覆盖的变量 | 本页变量说明及各组件文档的样式变量表 |

## 基础示例

### 内置主题预览

切换品牌和亮暗模式，比较同一份预约表单。输入、选择、开关和校验提示均可操作，提交仅在本地演示。

<demo src="../example/ThemesDemo.zh-CN.tsx"></demo>

## 局部主题与定制

### 局部定制

选择一种颜色，“定制按钮”随之变化，“默认按钮”继续使用页面主题。这个例子只覆盖按钮的颜色和圆角，不修改站点全局主题。

<demo src="../example/ThemeLocal.zh-CN.tsx"></demo>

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
