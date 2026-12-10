# Button

[React API 参考](./api.zh-CN.md)

[按章节阅读示例](./examples.zh-CN.md)

- [整行按钮](../example/block.zh-CN.tsx)
- [按钮组继承与覆盖](../example/group-inheritance.zh-CN.tsx)
- [加载动画、布局与尺寸](../example/loading-gallery.zh-CN.tsx)

[禁用与加载链接](../example/disabled.zh-CN.tsx)

React Button 与 Vue 版本保持相同的设计变量、默认值、语义色、尺寸和变体。

可从包根入口或 `/button` 导入 `Button`、`ButtonGroup`、`buttonProps` 和 `buttonGroupProps`。`Button.Group` 与 `ButtonGroup` 指向同一组件。使用 `Button.setPropsDefaults({ round: true })` 设置默认圆形按钮，单个按钮可传 `round={false}` 覆盖。传 `{ round: undefined }` 恢复原默认值。

```tsx
import { useState } from "react";

export default function ButtonExample() {
  const [saved, setSaved] = useState(false);

  return (
    <MpButton.Group size="md">
      <MpButton status="primary" onClick={() => setSaved(true)}>
        {saved ? "已保存" : "保存"}
      </MpButton>
      <MpButton component="a" href="https://react.dev/reference/react-dom/components/button">帮助</MpButton>
    </MpButton.Group>
  );
}
```

## API 对应

- 默认插槽 → children；icon 插槽 → icon: ReactNode。
- click / touchstart → onClick / onTouchStart。
- class → className；style 使用 React CSSProperties；ref 指向原生 button / a。
- 保留 htmlType、component、autofocus 等公共语义；也接受原生 autoFocus。
- 变体 default/standard/text/outline/tonal；尺寸 xs/sm/md/lg/xl；状态 default/primary/secondary/tertiary/info/success/warning/danger。
- 加载模式 default/fill/line；动画 circle/wave/cube/rect/disappear。
- ButtonGroup 支持 status、size、variant、color、textColor、disabled、stacked、vertical、elevation。
- 禁用或加载时拦截点击；链接移除 href 并设置 aria-disabled；加载设置 aria-busy。
- 布局：block、round、stacked；外观：color、textColor、elevation；交互：ripple、focusable。

按需引入：`import { Button } from '@maple-design/ui-react/button'`，样式引入 `@maple-design/ui-react/button/style` 或 `@maple-design/ui-react/button/style.css`。

当前为 alpha；没有实现 Vue 指令接口、全局 Vue 插件配置或 Vue KeepAlive 生命周期。页面无障碍名称由 children 或 aria-label 提供。

## 表单提交与重置

操作栏位于表单外时，在按钮上用 `form` 指定表单的 `id`。提交按钮会触发该表单的原生校验。用 `new FormData(form, submitter)` 读取时，按钮的 `name` 和 `value` 也会包含在结果里。重置按钮会恢复关联表单中非受控字段的初始值。

```tsx
import { useState } from "react";

export default function HandoverForm() {
  const [location, setLocation] = useState("收货区");
  const [submitted, setSubmitted] = useState("");
  const [previewStatus, setPreviewStatus] = useState("");
  return <form onSubmit={event => { event.preventDefault(); setSubmitted(location); }}
    onReset={event => { event.preventDefault(); setLocation("收货区"); setSubmitted(""); }}>
    <MpInput aria-label="交接地点" value={location} onChange={value => setLocation(value ?? "")} />
    <MpButton htmlType="submit">提交地点</MpButton>
    <MpButton htmlType="reset">重置地点</MpButton>
    <MpButton focusable={false}>跳过键盘聚焦</MpButton>
    <MpButton onFocus={() => setPreviewStatus("预览按钮已聚焦")} onBlur={() => setPreviewStatus("预览按钮已失焦")}
      onClick={() => setPreviewStatus("已触发预览")}>预览地点</MpButton>
    <output aria-live="polite">{submitted && `已提交地点 · ${submitted}`}</output>
    <output aria-live="polite">{previewStatus}</output>
  </form>;
}
```

按钮组的 ref 指向原生 div。可通过 `ref.current?.buttonGroupProvider` 读取当前生效的只读组配置，包括尺寸、外观、颜色、禁用状态、排列方向和阴影。保存这个配置对象后，仍能从它读取同一按钮组后续更新的值。

可选外观为 `default`、`standard`、`text`、`outline` 和 `tonal`，按钮默认使用 `outline`。选择外观、尺寸和背景即可比较八种语义状态。[比较按钮状态](../example/variants.zh-CN.tsx)

通过 Portal 将输入框渲染到按钮外部时，可以在输入框中打字而不触发按钮快捷键。按钮的 `onKeyDown`、`onKeyUp` 及其捕获回调仅处理来自按钮及其 DOM 子节点的按键。 外部菜单中的按钮可以用 Enter 激活。触发按钮上的点击、按下指针、触摸开始、聚焦和失焦捕获回调只监听自身 DOM 内的交互。

## 按钮与输入框尺寸

```tsx
const sizes = ["xs", "sm", "md", "lg", "xl"] as const;

export default function ButtonSizes() {
  return <section aria-label="按钮与输入框尺寸" style={{ display: "grid", gap: 16 }}>
    {sizes.map(size => <div key={size} style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 12 }}>
      <span>{size}</span>
      <MpInput size={size} aria-label={`关键词 ${size}`} placeholder="关键词" style={{ width: 140 }} />
      <MpButton size={size}>按钮</MpButton>
      <MpButton size={size} icon={<MIconSearch />}>搜索</MpButton>
    </div>)}
    <MpButton block>占满整行</MpButton>
  </section>;
}
```

## 按钮组内容

```tsx
import { useState } from "react";

export default function GroupContent() {
  const [stacked, setStacked] = useState(false);
  const [vertical, setVertical] = useState(false);
  const [loading, setLoading] = useState(false);

  return <section style={{ display: "grid", justifyItems: "start", gap: 16 }}>
    <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
      <label><input type="checkbox" checked={stacked} onChange={event => setStacked(event.target.checked)} />图标与文字上下排列</label>
      <label><input type="checkbox" checked={vertical} onChange={event => setVertical(event.target.checked)} />纵向按钮组</label>
      <label><input type="checkbox" checked={loading} onChange={event => setLoading(event.target.checked)} />保存按钮加载中</label>
    </div>
    <MpButton.Group aria-label="保存或取消" status="primary" stacked={stacked} vertical={vertical}>
      <MpButton icon={<MIconCheck />} loading={loading}>保存</MpButton>
      <MpButton icon={<MIconClose />}>取消</MpButton>
    </MpButton.Group>
  </section>;
}
```

## 水波与阴影

```tsx
import { useState } from "react";

export default function ButtonFeedback() {
  const [ripple, setRipple] = useState(true);
  const [elevation, setElevation] = useState(0);

  return <section style={{ display: "grid", justifyItems: "start", gap: 16 }}>
    <label><input type="checkbox" checked={ripple} onChange={event => setRipple(event.target.checked)} />水波反馈</label>
    <label>阴影层级 <input type="range" min={0} max={24} value={elevation}
      onChange={event => setElevation(event.target.valueAsNumber)} /> <output>{elevation}</output></label>
    <MpButton variant="default" ripple={ripple} elevation={elevation}>点击比较反馈</MpButton>
  </section>;
}
```
