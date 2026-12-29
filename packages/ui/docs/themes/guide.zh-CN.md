## 在应用中使用 {#themes-application-usage}

### 1. 选择内置主题

| 主题 | 亮色 | 暗色 | 风格特征 |
| --- | --- | --- | --- |
| 默认 | `Themes.default.light` | `Themes.default.dark` | 青绿色品牌主色、清晰层级 |
| Firefly | `Themes.firefly.light` | `Themes.firefly.dark` | 黄绿主按钮、辅助紫交互强调、深蓝文字与圆润控件 |

Firefly 亮色基于品牌规范，暗色为 Maple React 适配版。品牌字体资源由业务应用自行加载；未加载时自动回退至系统字体栈。

#### Firefly 的颜色角色与组件 API

| 用途 | Maple React 写法 | 品牌对应角色 |
| --- | --- | --- |
| 黄色实心主行动 | `status="primary" variant="default"` | `primary` |
| 中性次级操作 | `status="secondary"` | `secondary` |
| 紫色辅助实心 | `status="tertiary" variant="default"` | `tertiary`（Firefly 扩展） |
| 紫色文字操作 | `status="tertiary" variant="text"` | `text` |
| 中性文字操作 | `status="default" variant="text"` | `text_secondary` |
| 深色区域的黄色文字 | `status="primary" variant="text"` | `text_bg` |

黄色主色保持 `#EAFF68`；辅助紫色填充使用 `#CFC7FF`，亮色模式文字使用 `#9A89EB`。`secondary` 始终代表中性次级操作而非紫色。选择态、焦点环、滑块、日期范围与强调链接统一跟随 `--mp-sys-color-accent` 呈现辅助紫色。

### 2. 设置页面背景和文字

组件主题与业务页面背景需配套设置。将以下样式应用于 `ThemeProvider` 内承载页面根容器的元素：

```css
.app-page {
  color: var(--mp-sys-color-content-primary);
  background-color: var(--mp-sys-color-surface-page);
  color-scheme: var(--mp-color-scheme);
}
```

### 3. 在主题预设上局部覆盖变量

通过 `ThemeProvider` 的 `theme` 与 `styleVars` 组合，可在完整品牌预设之上精细微调少量公开变量：

```tsx
import { useState } from "react";
import { ThemeProvider } from "@maple-design/ui-react/theme-provider";
import { Themes } from "@maple-design/ui-react/themes";

export default function ThemedApp() {
  const [mode] = useState<"light" | "dark">("dark");
  return (
    <ThemeProvider
      theme={Themes.firefly[mode]}
      styleVars={{ "--mp-button-border-radius": "12px" }}
    >
      <div className="app-page">应用内容</div>
    </ThemeProvider>
  );
}
```

`theme` 支持 `'light' | 'dark'` 或 `Themes` 预设对象；省略时继承外层 `ThemeProvider`。显式传入 `theme` 会替换继承的预设并重建组件变量别名，而外层 `styleVars` 定制仍继续向内层继承（内层同名键优先，传 `null` 可清空本层覆盖）。库内声明式弹层（`Popup`、`Dialog`、`Picker`、`Popover`）通过 React Context 自动继承触发位置所属的 `ThemeProvider`，无论挂载到 `document.body` 还是自定义 `popupContainer` 均一致生效。

## 圆角与几何形状分层 {#themes-corner-hierarchy}

Maple 将控件圆角拆分为三层正交职责，兼顾品牌皮肤的一键切换与单实例的双向几何控制：

| 层级 | 控制方式 | 设计意图与适用场景 |
| --- | --- | --- |
| 皮肤默认圆角 | `--mp-sys-radius-sm / md / lg / pill` 与 `--mp-button-border-radius`、`--mp-tag-border-radius`、`--mp-search-field-border-radius` | 承载平台与品牌默认圆角（例如移动端 `Search` 默认采用 `sys-radius-pill`，`Themes.firefly` 通过 `--mp-button-border-radius` 默认呈现胶囊按钮），切换皮肤无需改动业务 JSX。 |
| 局部几何形态 | 组件 `shape` 属性（`Button` 支持 `'default' \| 'rounded' \| 'pill' \| 'circle'`；`ButtonGroup`、`Tag`、`Search` 支持 `'default' \| 'rounded' \| 'pill'`） | `'default'` 跟随当前主题圆角变量；需要纯图标圆形按钮、局部胶囊标签，或在 `Themes.firefly` 胶囊主题下将紧凑工具栏按钮切回常规圆角矩形时，显式传入 `shape="circle"`、`shape="pill"` 或 `shape="rounded"`。 |
| 视觉填充层级 | 组件 `variant` 属性（`default`、`outline`、`tonal`、`text` 等） | 仅控制底色、描边与文字对比层级，不承担外轮廓圆角，可与任意 `shape` 和品牌皮肤自由组合。 |

## 种子生成与尺寸单位转换 {#themes-utilities}

- **从品牌种子生成主题（`Themes.fromSeed`）**：基于 OKLCH 色彩空间从单个品牌主色（及可选 `accent`、圆角档位 `radius`、密度 `density`、阴影 `shadow`、毛玻璃 `blur`）派生完整的亮色／暗色主题变量映射：

```ts
import { Themes } from "@maple-design/ui-react/themes";

const customLight = Themes.fromSeed({
  primary: "#2563eb",
  mode: "light",
  radius: "lg",
});
```

- **视口与 Rem 单位转换（`Themes.toViewport` / `Themes.toRem`）**：返回转换后的新主题对象，默认分别以 `375px`（单位 `vmin`，精度 `6`）和 `16px`（精度 `6`）为基准；基准必须为有限正数，非法参数会抛出 `RangeError`。`Themes.convert(theme, converter)` 提供底层 `px` 数值替换钩子。

## 变量怎么找与覆盖边界 {#themes-override-boundaries}

| 层级 | 示例 | 适合用途与覆盖约束 |
| --- | --- | --- |
| Foundation 品牌色阶 | `--mp-primary-1` … `--mp-primary-10` | 构建整套品牌色板与灰阶刻度 |
| System 语义与共享原型 | `--mp-sys-color-content-primary`、`--mp-sys-color-accent`、`--mp-sys-popup-border-radius`、`--mp-sys-option-border-radius`、`--mp-sys-control-border-radius` | 跨组件统一文字／表面、交互强调色，以及**一行联动所有弹层、选项与内部共享子面板**的圆角、边框和阴影 |
| Component 公开组件变量 | `--mp-button-primary-color`、`--mp-button-border-radius`、`--mp-field-border-radius` | 定向调整单个组件或表单外壳，不影响其他组件 |
| Internal 内部实现变量 | `--mp-internal-*`（及驼峰 `mpInternal*`） | **严禁覆盖**：承载内部状态寄存器、父子联动计算与 JS 运行时测量，`StyleVars` 类型会在编译期通过 `never` 直接拦截 |

完整四层说明与 System Token 全量目录见 [Design Token 与 CSS 变量](/zh-CN/guide/design-tokens/)，各组件公开变量见对应组件文档底部的 `CSS Variables` 章节。

## 默认值配置 {#themes-defaults}

```ts
import { ThemeProvider } from "@maple-design/ui-react/theme-provider";

ThemeProvider.setPropsDefaults({
  theme: "light",
  tag: "section",
  styleVars: () => ({}),
});
```

默认值对调用之后新渲染的实例生效，实例显式传入的 Props 优先；`styleVars` 工厂为每个实例生成独立副本。SSR 服务端与客户端输出一致的主题边界，不持有跨请求全局主题状态。

## API

### ThemeProvider Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `theme` | 亮暗模式或主题预设对象，省略时继承外层 `ThemeProvider` | `'light' \| 'dark' \| StyleVars` | `-` |
| `styleVars` | 本层覆盖的公开 CSS 变量（支持 `--mp-*` 或驼峰 `mp*`），传 `null` 清空本层覆盖 | `StyleVars \| null` | `{}` |
| `tag` | 包裹元素的 HTML 标签名 | `string` | `'div'` |
| `children` | 子树内容 | `ReactNode` | `-` |

### Types

```ts
import { Themes, type ThemeSeed, type FromSeedOptions } from "@maple-design/ui-react/themes";
import {
  ThemeProvider,
  type ThemeProviderProps,
  type ThemeProviderInstance,
  type ThemeProviderDefaults,
  type ThemeProviderTheme,
  type ThemeProviderMode,
  type StyleVarName,
  type StyleVars,
} from "@maple-design/ui-react/theme-provider";
```

## CSS Variables {#themes-css-variables}

`ThemeProvider` 自身未声明独立的私有外观变量；通过 `theme` 与 `styleVars` 注入任意公开 `--mp-sys-*` 与 `--mp-{component}-*` 变量即可驱动子树及关联弹层。
