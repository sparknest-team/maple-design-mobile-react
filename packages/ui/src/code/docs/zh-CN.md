# Code

通过 `code` 传入源码。`trim` 默认移除首尾空白，`wordWrap` 可让长行换行。组件的 `theme` 优先于提供器主题。等待高亮或转换失败时，组件显示转义后的源码。高亮器返回的 HTML 会直接渲染，因此应使用可信的转换器，并在转换器中转义源码。

```tsx
import { useState } from "react";
import type { Highlighter } from "@maple-design/ui-react/highlighter-provider";

const highlighter: Highlighter = {
  codeToHtml(source, { lang }) {
    const escaped = source.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
    const html = lang === "javascript" ? escaped.replace(/\bconst\b/g, "<mark>const</mark>") : escaped;
    return "<pre><code>" + html + "</code></pre>";
  },
};

export default function DeliverySnippet() {
  const [enabled, setEnabled] = useState(true);
  return (
    <MpHighlighterProvider tag="section" highlighter={enabled ? highlighter : undefined}>
      <MpSpace direction="column" size="sm">
        <MpCheckbox checked={enabled} onValueChange={value => setEnabled(value === true)}>高亮关键字</MpCheckbox>
        <MpCode language="javascript" code={'const status = "<已送达>";'} />
      </MpSpace>
    </MpHighlighterProvider>
  );
}
```

## 语法高亮、自动换行与空白字符

应用可以安装 `shiki` 并把着色器交给 `HighlighterProvider`。Shiki 是可选依赖。预览中的 Shiki 示例演示 JavaScript、Python、继承主题、局部覆盖及长行换行，空白字符示例可切换 `trim` 并观察纯文本。 [打开中英文预览](#components/code)
