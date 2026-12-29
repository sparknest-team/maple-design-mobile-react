## 浏览器兼容范围与真机验收

Maple React 以移动端为主要兼容目标：iOS Safari、Android Chrome 最新两个稳定版本，以及业务实际运行的 Android System WebView、微信内置浏览器和混合 App WebView。具体最低系统或内核版本须以真机验收记录为准，不能仅凭桌面浏览器的移动模拟结果代替。

视口单位转换与桌面触摸模拟用于解决布局缩放和输入设备适配，发布前仍需在目标真机验证：手势滑动与回弹、输入法组合输入（IME）与自动填充、软键盘弹起与弹层定位锁滚、横竖屏与地址栏伸缩、刘海／底部横条安全区以及文件拍照上传。

## 移动端视口单位适配

### 1. PostCSS 编译期单位转换

组件库默认尺寸基于 `375px` 宽度移动端设计稿。使用 [postcss-px-to-viewport](https://github.com/evrone/postcss-px-to-viewport) 可在构建期将样式表中的 `px` 统一转换为 `vmin`（或 `vw`），实现 `375px -> 100vmin` 的等比视口适配：

```sh
pnpm add -D postcss-px-to-viewport
```

在项目根目录配置 `postcss.config.cjs`：

```js
// postcss.config.cjs
module.exports = {
  plugins: {
    "postcss-px-to-viewport": {
      viewportWidth: 375,
      unitPrecision: 6,
      unitToConvert: "px",
      viewportUnit: "vmin",
      fontViewportUnit: "vmin",
      propList: ["*"],
    },
  },
};
```

### 2. 运行时主题预设单位转换（`Themes.toViewport`）

通过 `<ThemeProvider theme={...}>` 在运行时动态注入的主题变量属于内联样式对象，不经过构建期 PostCSS 处理。为此 `@maple-design/ui-react/themes` 提供了 `Themes.toViewport` 工具，默认同样按 `375px -> 100vmin` 转换所有 `px` 变量：

```tsx
import { ThemeProvider } from "@maple-design/ui-react/theme-provider";
import { Themes } from "@maple-design/ui-react/themes";

const viewportDarkTheme = Themes.toViewport(Themes.default.dark);

// 也支持自定义设计稿基准宽度、视口单位和小数精度
const customViewportTheme = Themes.toViewport(Themes.firefly.light, {
  viewportWidth: 750, // 默认 375
  viewportUnit: "vw", // 默认 'vmin'
  unitPrecision: 4,   // 默认 6
});

export function MobileViewportApp() {
  return <ThemeProvider theme={viewportDarkTheme}>{/* 应用内容 */}</ThemeProvider>;
}
```

### 3. 运行时主题预设 Rem 转换（`Themes.toRem`）

若工程采用 `postcss-pxtorem` + 动态根字号方案，可使用 `Themes.toRem` 将运行时主题对象同步转换为 `rem`：

```ts
import { Themes } from "@maple-design/ui-react/themes";

// 默认 rootFontSize: 16, unitPrecision: 6
const remTheme = Themes.toRem(Themes.default.dark);

const customRemTheme = Themes.toRem(Themes.default.dark, {
  rootFontSize: 32,
  unitPrecision: 4,
});
```

## 桌面浏览器触摸模拟（`@maple-design/touch-emulator-react`）

`PullRefresh`、`SwipeCell`、`Picker` 滚轮、`Slider`、`FloatingPanel` 等移动端手势组件基于原生 `touch` 事件开发。需要在桌面浏览器预览或在中后台管理端内嵌移动端预览窗口时，引入官方 `@maple-design/touch-emulator-react` 即可将鼠标主按键拖拽平滑映射为单指 `touch` 事件序列：

```sh
pnpm add @maple-design/touch-emulator-react
```

在应用客户端入口顶部引入：

```ts
import "@maple-design/touch-emulator-react";
```

模拟器内置完整的环境感知与冲突防护：

- **自动跳过移动真机与 DevTools 触摸模拟**：在真实触屏设备或开启 Chrome DevTools 移动端设备模拟时自动静默，运行中动态开／关 DevTools 模拟也会实时暂停与恢复，无需刷新页面。
- **按需排除 `iframe` 与局部容器**：支持在 `<iframe>`、`<html>` 或局部节点声明 `data-no-touch-simulate` / `data-touch-emulator="off"` 局部关闭转换。
- **单例防重与第三方共存**：多次导入只注册单个全局监听器；检测到页面已存在其他触摸模拟器时自动礼让，绝不派发双份合成 `touch` 事件。

## App / WebView 安全区适配

刘海屏、灵动岛与底部 Home 指示条留白请使用 [SafeArea 安全区与 App 适配](/zh-CN/components/safe-area/)：支持四边独立开关、嵌套安全区自动消费防叠加、底部弹层联动与混合容器原生注入变量覆盖。
