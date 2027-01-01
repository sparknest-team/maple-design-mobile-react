## 在应用中使用 {#themes-application-usage}

### 1. 选择内置主题与亮暗切换

| 主题 | 亮色 | 暗色 | 风格特征 |
| --- | --- | --- | --- |
| 默认 | `Themes.default.light`（或 `theme="light"`） | `Themes.default.dark`（或 `theme="dark"`） | 青绿色品牌主色、清晰中性灰层级 |
| Firefly | `Themes.firefly.light` | `Themes.firefly.dark` | 黄绿主按钮、辅助紫交互强调、深蓝文字与圆润控件 |

如果只是使用默认青绿色主题切换亮暗，直接传 `<ThemeProvider theme={isDark ? "dark" : "light"}>` 或 `theme={Themes.default[mode]}` 即可，无需调用 `Themes.fromSeed({ mode })`。Firefly 亮色基于品牌规范，暗色为 Maple React 适配版；品牌字体资源由业务应用自行加载，未加载时自动回退至系统字体栈。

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

### 2. 用 Themes.fromSeed 生成自定义品牌主题

这里需要区分**主题定制**与**主题切换**两件事：`Themes.fromSeed(...)` 负责**主题定制**（在模块初始化时按种子派生静态 CSS 变量表 `StyleVars`），而 `<ThemeProvider theme={customBrand[mode]}>` 负责**运行时主题切换**（仅做 O(1) 对象引用切换，无运行时 CSS-in-JS 计算开销）。推荐在模块顶层预先生成 `light` 与 `dark` 两份主题对象，切换亮暗模式时与内置预设写法完全一致：

```tsx
import { useState } from "react";
import { ThemeProvider } from "@maple-design/ui-react/theme-provider";
import { Themes } from "@maple-design/ui-react/themes";
import { Button } from "@maple-design/ui-react/button";

const customBrand = {
  light: Themes.fromSeed({ primary: "#6366f1", mode: "light", radius: "lg" }),
  dark: Themes.fromSeed({ primary: "#6366f1", mode: "dark", radius: "lg" }),
};

export function SeededMobileApp() {
  const [mode] = useState<"light" | "dark">("light");
  return (
    <ThemeProvider theme={customBrand[mode]}>
      <div className="app-page">
        <Button status="primary" block>
          种子品牌主行动
        </Button>
      </div>
    </ThemeProvider>
  );
}
```

### 3. 设置页面背景和文字

组件主题与业务页面背景需配套设置。将以下样式应用于 `ThemeProvider` 内承载页面根容器的元素：

```css
.app-page {
  color: var(--mp-sys-color-content-primary);
  background-color: var(--mp-sys-color-surface-page);
  color-scheme: var(--mp-color-scheme);
}
```

### 4. 在主题预设上局部覆盖变量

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

`theme` 支持 `'light' | 'dark'` 或 `Themes` 预设／`fromSeed` 返回的主题对象；省略时继承外层 `ThemeProvider`。显式传入 `theme` 会替换继承的预设并重建组件变量别名，而外层 `styleVars` 定制仍继续向内层继承（内层同名键优先，传 `null` 可清空本层覆盖）。库内声明式弹层（`Popup`、`Dialog`、`Picker`、`Popover`）通过 React Context 自动继承触发位置所属的 `ThemeProvider`，无论挂载到 `document.body` 还是自定义 `popupContainer` 均一致生效。

## 圆角与几何形状分层 {#themes-corner-hierarchy}

Maple 将控件圆角拆分为三层正交职责，兼顾品牌皮肤的一键切换与单实例的双向几何控制：

| 层级 | 控制方式 | 设计意图与适用场景 |
| --- | --- | --- |
| 皮肤默认圆角 | `--mp-sys-radius-sm / md / lg / pill`（或 `Themes.fromSeed({ radius })`）与 `--mp-button-border-radius`、`--mp-tag-border-radius`、`--mp-search-field-border-radius` | 承载平台与品牌默认圆角（例如移动端 `Search` 默认采用 `sys-radius-pill`，`Themes.firefly` 通过 `--mp-button-border-radius` 默认呈现胶囊按钮），切换皮肤无需改动业务 JSX。 |
| 局部几何形态 | 组件 `shape` 属性（`Button` 支持 `'default' \| 'rounded' \| 'pill' \| 'circle'`；`ButtonGroup`、`Tag`、`Search` 支持 `'default' \| 'rounded' \| 'pill'`） | `'default'` 跟随当前主题圆角变量；需要纯图标圆形按钮、局部胶囊标签，或在 `Themes.firefly` 胶囊主题下将紧凑工具栏按钮切回常规圆角矩形时，显式传入 `shape="circle"`、`shape="pill"` 或 `shape="rounded"`。 |
| 视觉填充层级 | 组件 `variant` 属性（`default`、`outline`、`tonal`、`text` 等） | 仅控制底色、描边与文字对比层级，不承担外轮廓圆角，可与任意 `shape` 和品牌皮肤自由组合。 |

## 尺寸单位转换（移动端视口缩放专属） {#themes-utilities}

当移动端 H5 工程启用 `postcss-px-to-viewport` 或 `postcss-pxtorem` 做整屏等比缩放时，构建期插件无法转换运行时 JS 主题对象中的 `px` 字面量。此时可组合使用移动端视口转换工具：

- **`Themes.toViewport(theme, { viewportWidth = 375, viewportUnit = 'vmin', unitPrecision = 6 })`** 与 **`Themes.toRem(theme, { rootFontSize = 16, unitPrecision = 6 })`**：返回转换后的新主题对象；基准必须为有限正数，精度为 `0–100` 的整数，非法参数会抛出 `RangeError`。
- **`Themes.convert(theme, converter)`**：底层 `px` 数值替换钩子（请仅对尺寸变量执行替换；桌面端采用响应式栅格与固定控件字号，无需此类整屏视口缩放转换）。

## 变量怎么找与覆盖边界 {#themes-override-boundaries}

| 层级 | 示例 | 适合用途与覆盖约束 |
| --- | --- | --- |
| Foundation 品牌色阶 | `--mp-primary-1` … `--mp-primary-10`、`--mp-brand-1` … `--mp-brand-10` | 标准 CSS 颜色值（`#hex` / `rgb()` / `oklch()`）构成的基础色板与灰阶，优先由 `Themes` 或 `fromSeed` 统一派生 |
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

### Themes.fromSeed(seed, options?)

基于 OKLCH 感知均匀色彩空间，从简洁的种子对象自动推导 10 阶亮／暗色板、表面对比度阶梯、圆角档位、浮层阴影、毛玻璃滤镜与移动端触控密度，返回可直接传给 `<ThemeProvider theme={...} />` 的 `StyleVars` 变量表：

| 参数字段 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `primary` | 品牌主色种子，驱动主行动按钮、`--mp-primary-1…10` / `--mp-brand-1…10` 色阶及实心按钮反差文字色（支持 `#hex`、`rgb()` / `rgba()`、`hsl()` / `hsla()`、`oklch()` 标准 CSS 颜色；带透明度输入自动归一化为不透明色阶） | `string` | `'#00bebe'` |
| `accent` | 跨控件交互强调色种子，驱动勾选／单选／开关、滑块、焦点环、下拉选中底色与日期激活态（省略时跟随 `primary`） | `string` | 跟随 `primary` |
| `mode` | 亮暗色彩模式（省略时若传入相对亮度 `< 0.22` 的深色 `surface`，自动推断为 `'dark'`） | `'light' \| 'dark'` | `'light'` |
| `surface` | 页面背景基调色（`--mp-sys-color-surface-page`），自动联动生成带同色温倾向的 10 阶灰板及暗色多层抬升容器表面 | `string` | 亮 `'#ffffff'` / 暗 `'#17171a'` |
| `content` | 主文字基调色（`--mp-sys-color-content-primary`），自动派生正文／次要／辅助／禁用文字透明度及中性填充、描边阶梯；若亮暗模式共用同一深色或浅色 `content` 且与当前 `surface` 对比不足，自动适配为同色相高对比可读文字色 | `string` | 亮 `'#1d2129'` / 暗 `'#f2f3f5'` |
| `info` | 信息语义状态色种子（自动派生 `--mp-info-1…10`、`--mp-blue-1…10` 及可读前景／反差色） | `string` | `'#3491fa'` |
| `success` | 成功语义状态色种子（自动派生 `--mp-success-1…10` 及可读前景／反差色） | `string` | `'#00b42a'` |
| `warning` | 警告语义状态色种子（自动派生 `--mp-warning-1…10` 及可读前景／反差色） | `string` | `'#ff7d00'` |
| `danger` | 危险／错误语义状态色种子（自动派生 `--mp-danger-1…10` 及可读前景／反差色） | `string` | `'#f53f3f'` |
| `radius` | 全局圆角预设档位或四档分项配置（省略时保持系统默认 `sm: 2px, md: 4px, lg: 8px, pill: 999px`） | `'none' \| 'sharp' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| 'pill' \| { sm?: string; md?: string; lg?: string; pill?: string }` | — |
| `borderWidth` | 全局控件与浮层统一描边宽度（映射 `--mp-sys-border-width`，需带 CSS 单位，如 `'1.5px'`） | `string` | —（系统默认 `'1px'`） |
| `shadow` | 浮层与卡片阴影风格预设或三档分项配置（映射 `--mp-sys-shadow-sm / md / lg`） | `'none' \| 'flat' \| 'crisp' \| 'soft' \| 'brutal' \| { sm?: string; md?: string; lg?: string }` | — |
| `backdropBlur` | 弹层毛玻璃模糊预设或自定义滤镜长度（如 `'12px'` / `'blur(12px)'`；启用非零模糊时自动将 `raised` / `overlay` 浮层转为半透明磨砂表面） | `'none' \| 'sm' \| 'md' \| 'lg' \| (string & {})` | — |
| `density` | 五档交互控件高度密度预设或分档高度覆盖（映射 `--mp-sys-control-height-xs…xl`） | `'compact' \| 'default' \| 'comfortable' \| Partial<Record<'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl', string>>` | — |
| `fontFamily` | 主题作用域字体族（映射 `--mp-sys-font-family`） | `string` | — |
| `recipe` | 柔和填充混色比例与交互状态透明度微调配方 | `ThemeSeed['recipe']` | 见下方配方表 |
| `options.prefix` | 第二个可选参数 `options` 中的变量前缀（同时决定默认采用移动 `'mp'` 或桌面 `'c'` 控件密度表） | `'mp' \| 'c' \| (string & {})` | `'mp'` |

#### radius 圆角预设档位对照

`--mp-sys-radius-sm` 默认服务列表选项、小标签、复选框与日期格；`--mp-sys-radius-md` 默认联动按钮、输入框／选择器（`--mp-sys-control-border-radius`）、底部弹层／Popover（`--mp-sys-popup-border-radius`）与卡片容器；`--mp-sys-radius-lg` 服务对话框／抽屉等大容器；`--mp-sys-radius-pill` 服务搜索框、开关、徽标与显式胶囊形态：

| 档位值 | `--mp-sys-radius-sm` | `--mp-sys-radius-md` | `--mp-sys-radius-lg` | `--mp-sys-radius-pill` | 视觉风格与特殊联动 |
| --- | --- | --- | --- | --- | --- |
| 不传（系统默认） | `2px` | `4px` | `8px` | `999px` | 组件库默认标准圆角基准 |
| `'none'` | `0px` | `0px` | `0px` | `0px` | 全直角硬朗风格（含胶囊位一并清零） |
| `'sharp'` | `0px` | `2px` | `4px` | `999px` | 极简微倒角商务风格 |
| `'sm'` | `2px` | `4px` | `6px` | `999px` | 紧凑克制圆角 |
| `'md'` | `4px` | `8px` | `12px` | `999px` | 均衡现代圆角 |
| `'lg'` | `8px` | `14px` | `20px` | `999px` | **大圆角现代卡片／控件风格**（按钮、输入框、弹层与卡片统一升级为 `14px`） |
| `'xl'` | `12px` | `20px` | `28px` | `999px` | 超大柔和圆角 |
| `'pill'` | `12px` | `24px` | `32px` | `999px` | **胶囊控件风格**：额外将 `--mp-sys-control-border-radius` 设为 `var(--mp-sys-radius-pill)`，所有尺寸（含 `56px` / `60px` 大尺寸）按钮与单行输入框均呈完整胶囊形，弹层与卡片保持 `24px` 圆角面板 |

#### shadow、backdropBlur 与 density 预设档位对照

| 参数 | 可选预设值 | 映射结果与行为说明 |
| --- | --- | --- |
| `shadow` | `'none'` / `'flat'` | `--mp-sys-shadow-sm / md / lg` 均设为 `'none'`（纯扁平无阴影，适合用描边区分层级） |
| `shadow` | `'crisp'` | 短距清晰层次阴影（亮色基准透明度 `0.10`，暗色 `0.36`） |
| `shadow` | `'soft'` | 柔和扩散悬浮阴影（亮色基准透明度 `0.08`，暗色 `0.42`） |
| `shadow` | `'brutal'` | 新粗野主义无模糊硬边偏移阴影（`2px` / `4px` / `6px` 实心色块偏移，亮色跟随主文字色，暗色使用 `rgba(0, 0, 0, 0.85)`） |
| `backdropBlur` | `'none'` | `--mp-sys-backdrop-filter-popup: none`，浮层保持不透明纯色表面 |
| `backdropBlur` | `'sm'` / `'md'` / `'lg'` | 分别映射 `'blur(8px)'` / `'blur(14px)'` / `'blur(24px)'`，并自动将 `raised` / `overlay` 浮层表面切换为亮色 `0.86 / 0.82`、暗色 `0.80 / 0.76` 半透明磨砂底色 |
| `density` | `'compact'` | `--mp-sys-control-height-xs…xl` 移动端依次为 `38px / 42px / 46px / 50px / 54px`（`prefix: 'c'` 桌面端为 `24px / 28px / 32px / 36px / 40px`） |
| `density` | `'default'` | `--mp-sys-control-height-xs…xl` 移动端依次为 `44px / 48px / 52px / 56px / 60px`（`prefix: 'c'` 桌面端为 `28px / 32px / 36px / 40px / 44px`） |
| `density` | `'comfortable'` | `--mp-sys-control-height-xs…xl` 移动端依次为 `48px / 52px / 56px / 60px / 66px`（`prefix: 'c'` 桌面端为 `32px / 36px / 40px / 44px / 50px`） |

#### recipe 混色与交互透明度子字段（ThemeSeed['recipe']）

| 子字段 | 映射变量 | 说明 | 默认值 |
| --- | --- | --- | --- |
| `tonalMix` | `--mp-sys-recipe-tonal-mix` | `tonal` 柔和填充变体的状态主色混入比例 | 亮 `'12%'` / 暗 `'18%'` |
| `standardBgMix` | `--mp-sys-recipe-standard-background-mix` | `standard` 浅底描边变体的背景主色混入比例 | 亮 `'8%'` / 暗 `'14%'` |
| `standardBorderMix` | `--mp-sys-recipe-standard-border-mix` | `standard` 浅底描边变体的边框主色混入比例 | 亮 `'30%'` / 暗 `'38%'` |
| `hoverOpacity` | `--mp-sys-state-opacity-hover` | 实心控件悬停态不透明度 | —（保持系统默认） |
| `activeOpacity` | `--mp-sys-state-opacity-active` | 实心控件按压态不透明度 | —（保持系统默认） |
| `plainHoverOpacity` | `--mp-sys-state-plain-opacity-hover` | 纯文本／透明底控件悬停态不透明度 | —（保持系统默认） |
| `plainActiveOpacity` | `--mp-sys-state-plain-opacity-active` | 纯文本／透明底控件按压态不透明度 | —（保持系统默认） |

### ThemeProvider Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `theme` | 亮暗模式或主题预设对象，省略时继承外层 `ThemeProvider` | `'light' \| 'dark' \| StyleVars` | `-` |
| `styleVars` | 本层覆盖的公开 CSS 变量（支持 `--mp-*` 或驼峰 `mp*`），传 `null` 清空本层覆盖 | `StyleVars \| null` | `{}` |
| `tag` | 包裹元素的 HTML 标签名 | `string` | `'div'` |
| `children` | 子树内容 | `ReactNode` | `-` |

### Types

```ts
import {
  Themes,
  fromSeed,
  ThemeProvider,
  type ThemeSeed,
  type StyleVars,
  type ThemeProviderProps,
  type ThemeProviderInstance,
} from "@maple-design/ui-react";
```

细粒度字段类型请直接使用 TypeScript 标准属性索引取型，如 `ThemeProviderProps["theme"]`、`ThemeSeed["radius"]`、`NonNullable<ThemeSeed["recipe"]>`、`Parameters<typeof Themes.fromSeed>[1]`。

## CSS Variables {#themes-css-variables}

`ThemeProvider` 自身未声明独立的私有外观变量；通过 `theme` 与 `styleVars` 注入任意公开 `--mp-sys-*` 与 `--mp-{component}-*` 变量即可驱动子树及关联弹层。
