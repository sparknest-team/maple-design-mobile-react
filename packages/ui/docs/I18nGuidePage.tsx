import { DemoSource } from "@sparknest/ui-doc-preview-react";
import { ComponentApi, ComponentApiOutline } from "./ComponentApi";
import EnglishDemo from "./i18n/LocaleSwitchDemo.en-US";
import ChineseDemo from "./i18n/LocaleSwitchDemo.zh-CN";
import englishSource from "./i18n/LocaleSwitchDemo.en-US.tsx?raw";
import chineseSource from "./i18n/LocaleSwitchDemo.zh-CN.tsx?raw";
import englishGuide from "./i18n/guide.en-US.md?raw";
import chineseGuide from "./i18n/guide.zh-CN.md?raw";

const chineseApi = `## API {#i18n-api-reference}

### LocaleProvider Props

| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| \`locale\` | 当前子树语言编码 | \`string\` | \`'zh-CN'\` |
| \`messages\` | 按语言编码索引的语言包映射 | \`Record<string, Partial<Message>>\` | \`-\` |
| \`dir\` | 子树阅读方向（影响嵌套弹层与方向感知布局） | \`'ltr' \\| 'rtl'\` | 继承外层 |
| \`tag\` | 自定义包裹元素标签 | \`ElementType\` | \`'div'\` |
| \`children\` | 子树内容 | \`ReactNode\` | \`-\` |

### 全局对象与独立实例 Hook

根入口与 \`@maple-design/ui-react/locale\` 导出的 \`Locale\` 是全局单例；调用 \`useLocale()\` Hook（或 \`Locale.useLocale()\`）可在组件内创建互不干扰的独立语言状态实例。\`Locale.t(key)\` 按完整键名查找当前全局语言文案，缺失时返回 \`undefined\`。语言切换不会自动修改 \`dir\`，RTL 语言请显式配合 \`dir="rtl"\`。
`;

const englishApi = `## API {#i18n-api-reference}

### LocaleProvider Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| \`locale\` | Active locale code for the wrapped subtree | \`string\` | \`'zh-CN'\` |
| \`messages\` | Language packs keyed by locale code | \`Record<string, Partial<Message>>\` | \`-\` |
| \`dir\` | Reading direction for the subtree and its portals | \`'ltr' \\| 'rtl'\` | Inherited |
| \`tag\` | Custom wrapper element tag | \`ElementType\` | \`'div'\` |
| \`children\` | Wrapped React subtree | \`ReactNode\` | \`-\` |

### Global singleton and independent hook instances

\`Locale\` exported from the root package and \`@maple-design/ui-react/locale\` is a global singleton. Call the \`useLocale()\` hook (or \`Locale.useLocale()\`) inside a component to create an isolated local instance. \`Locale.t(key)\` looks up complete message keys and returns \`undefined\` when absent. Switching locales does not mutate \`dir\` automatically; pair RTL languages with \`dir="rtl"\`.
`;

export function I18nGuideOutline({ english, activeId }: { english: boolean; activeId?: string }) {
  return (
    <>
      <p className="toc-title">{english ? "On this page" : "本页目录"}</p>
      <ComponentApiOutline
        page="i18n"
        english={english}
        activeId={activeId}
        reference={english ? englishGuide : chineseGuide}
      />
      <a href="#i18n-example" className={activeId === "i18n-example" ? "active" : undefined}>
        {english ? "Basic examples" : "基础示例"}
      </a>
      <a href="#i18n-api-reference" className={activeId === "i18n-api-reference" ? "active" : undefined}>
        API
      </a>
    </>
  );
}

export default function I18nGuidePage({ english }: { english: boolean }) {
  const locale = english ? "en-US" : "zh-CN";
  const Demo = english ? EnglishDemo : ChineseDemo;

  return (
    <main className="ds-md-doc" lang={locale}>
      <h1 className="ds-md-heading ds-md-h1">{english ? "Locale" : "国际化"}</h1>
      <ComponentApi page="i18n" english={english} reference={english ? englishGuide : chineseGuide} />
      <h2 id="i18n-example" className="ds-md-heading ds-md-h2">
        {english ? "Basic examples" : "基础示例"}
      </h2>
      <h3 className="ds-md-heading ds-md-h3">
        {english ? "Local language comparison" : "局部语言对照"}
      </h3>
      <section className="example-card">
        <div className="docs-demo-content">
          <Demo />
        </div>
        <DemoSource locale={locale} source={english ? englishSource : chineseSource} collapsible />
      </section>
      <ComponentApi page="i18n-ref" english={english} reference={english ? englishApi : chineseApi} />
    </main>
  );
}
