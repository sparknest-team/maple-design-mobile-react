# 内置主题

```tsx
import { useState } from "react";
import { Themes } from "@maple-design/ui-react/themes";

type Family = "default" | "firefly";
export default function BrandPreview() {
  const [family, setFamily] = useState<Family>("default");
  return <MpThemeProvider theme={Themes[family].light}>
    <MpSpace align="center" size={12}>
      <MpRadioGroup
        aria-label="配色主题"
        variant="enclosed"
        size="sm"
        value={family}
        options={[
          { label: "默认", value: "default" },
          { label: "Firefly", value: "firefly" },
        ]}
        onValueChange={next => setFamily(next === "firefly" ? "firefly" : "default")}
      />
      <MpButton status="primary">预览</MpButton>
    </MpSpace>
  </MpThemeProvider>;
}
```

## CSS 变量分层与全局共享原型

通过 `MpThemeProvider` 的 `styleVars` 定制主题时，变量按四层职责划分：

| 层级 | 命名示例 | 适用场景与覆盖约束 |
| --- | --- | --- |
| Foundation 色阶 | `--mp-primary-1` … `--mp-primary-10` | 品牌底层色板与灰阶刻度 |
| System 语义与共享原型 | `--mp-sys-color-accent`、`--mp-sys-popup-border-radius`、`--mp-sys-option-border-radius`、`--mp-sys-control-border-radius` | **跨组件一行联动**：同时控制公开弹层、下拉选项及内部共享子面板（已选项浮层、字段展开面板、日期时间摘要面板）的圆角、边框、阴影与选中色，无需逐个组件重复配置 |
| Component 公开变量 | `--mp-button-border-radius`、`--mp-dialog-background-color`、`--mp-field-border-radius` | 定向定制单个组件或表单外壳，边界清晰 |
| Internal 内部变量 | `--mp-internal-*`（及驼峰 `mpInternal*`） | **严禁覆盖**：用于组件内部状态寄存器、父子联动计算与 JS 运行时测量，`StyleVars` 类型会在编译期通过 `never` 直接拦截 |

### 常用共享原型变量（System Archetypes）

| 变量名 | 默认映射 | 联动范围 |
| --- | --- | --- |
| `--mp-sys-color-accent` | `var(--mp-sys-color-action-primary)` | 单选／多选、滑块、焦点环、日期时间激活态强调色（可与主按钮主色解耦，如 `Themes.firefly` 黄主按钮配紫交互色） |
| `--mp-sys-control-border-radius` / `control-border-width` | `var(--mp-sys-radius-md)` / `var(--mp-sys-border-width)` | 输入框、选择器触发器与已选项标签基础圆角与线宽 |
| `--mp-sys-popup-border-radius` / `popup-border-color` / `popup-border-width` / `popup-shadow` | `radius-md` / `color-border-subtle` / `border-width` / `shadow-md` | 弹出浮层、下拉面板、已选项面板与字段展开浮层的统一外观 |
| `--mp-sys-option-border-radius` / `option-background-hover` / `option-background-selected` | `radius-sm` / `color-state-hover` / `color-state-selected` | 列表选项、已选项行与日期／时间单元格圆角及悬停／选中底色 |
| `--mp-sys-surface-card-border-radius` / `surface-card-border-color` / `surface-card-border-width` / `surface-card-shadow` | `radius-md` / `color-border-default` / `border-width` / `none` | Card 等承载型卡片容器的共享圆角、边框与阴影 |
