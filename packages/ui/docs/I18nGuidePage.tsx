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
| \`messages\` | 按语言编码索引的语言包映射（支持部分词条覆写并向上回退） | \`Record<string, Partial<Message>>\` | \`-\` |
| \`dir\` | 当前子树及 Portal 浮层的阅读方向；省略时继承外层方向作用域 | \`'ltr' \\| 'rtl'\` | 继承外层 |
| \`tag\` | 自定义包裹容器元素标签 | \`ElementType\` | \`'div'\` |
| \`children\` | 子树内容 | \`ReactNode\` | \`-\` |

### Locale 全局对象与方法

根入口与 \`@maple-design/ui-react/locale\` 导出的 \`Locale\` 是全局单例（各成员同样支持具名导入）：

| API | 类型 / 签名 | 说明 |
| --- | --- | --- |
| \`Locale.add\` | \`(lang: string, message: Partial<Message>) => void\` | 注册或替换指定语言编码的全局词典 |
| \`Locale.use\` | \`(lang: string) => void\` | 将指定已注册语言设为当前全局激活词典，消费组件自动重渲染 |
| \`Locale.merge\` | \`(lang: string, partial: Partial<Message>) => void\` | 向指定语言词典浅合并词条并切换到该语言 |
| \`Locale.t\` | \`(key: string) => unknown\` | 按完整键名读取当前全局激活词典中的条目；缺失时返回 \`undefined\` |
| \`Locale.messages\` | \`Record<string, Partial<Message>>\` | 读取当前已注册的全部全局词典映射 |
| \`Locale.currentMessage\` | \`Partial<Message>\` | 读取当前全局激活词典对象 |
| \`Locale.useLocale\` | \`<T extends object = Message>() => LocaleStore<T>\` | 在组件内创建互不干扰的独立词典状态实例（与 Cedar 中切换全局语言的 \`useLocale(lang)\` 职责不同） |

## Types

\`\`\`ts
import {
  Locale,
  LocaleProvider,
  type LocaleProviderProps,
} from "@maple-design/ui-react";

import type { Message } from "@maple-design/ui-react/locale";
import zhCN from "@maple-design/ui-react/locale/zh-CN";
import enUS from "@maple-design/ui-react/locale/en-US";
import zhTW from "@maple-design/ui-react/locale/zh-TW";
import zhHK from "@maple-design/ui-react/locale/zh-HK";
import jaJP from "@maple-design/ui-react/locale/ja-JP";
import faIR from "@maple-design/ui-react/locale/fa-IR";
\`\`\`
`;

const englishApi = `## API {#i18n-api-reference}

### LocaleProvider Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| \`locale\` | Active locale code for the wrapped subtree | \`string\` | \`'zh-CN'\` |
| \`messages\` | Language packs keyed by locale code (supports partial overrides with automatic fallback) | \`Record<string, Partial<Message>>\` | \`-\` |
| \`dir\` | Reading direction for the subtree and its portaled overlays; inherits outer direction scope when omitted | \`'ltr' \\| 'rtl'\` | Inherited |
| \`tag\` | Custom wrapper element tag | \`ElementType\` | \`'div'\` |
| \`children\` | Wrapped React subtree | \`ReactNode\` | \`-\` |

### Locale Singleton and Methods

\`Locale\` exported from the package root and \`@maple-design/ui-react/locale\` is a global singleton (its members can also be imported by name):

| API | Type / Signature | Description |
| --- | --- | --- |
| \`Locale.add\` | \`(lang: string, message: Partial<Message>) => void\` | Registers or replaces a global language dictionary |
| \`Locale.use\` | \`(lang: string) => void\` | Activates a registered global locale code and re-renders subscribed components |
| \`Locale.merge\` | \`(lang: string, partial: Partial<Message>) => void\` | Shallow-merges entries into the target locale and activates it |
| \`Locale.t\` | \`(key: string) => unknown\` | Looks up a complete message key in the active global pack; returns \`undefined\` when absent |
| \`Locale.messages\` | \`Record<string, Partial<Message>>\` | Map of all registered global language packs |
| \`Locale.currentMessage\` | \`Partial<Message>\` | Active global language dictionary |
| \`Locale.useLocale\` | \`<T extends object = Message>() => LocaleStore<T>\` | Hook creating an isolated local locale store instance (distinct from Cedar's global \`useLocale(lang)\` switcher) |

## Types

\`\`\`ts
import {
  Locale,
  LocaleProvider,
  type LocaleProviderProps,
} from "@maple-design/ui-react";

import type { Message } from "@maple-design/ui-react/locale";
import zhCN from "@maple-design/ui-react/locale/zh-CN";
import enUS from "@maple-design/ui-react/locale/en-US";
import zhTW from "@maple-design/ui-react/locale/zh-TW";
import zhHK from "@maple-design/ui-react/locale/zh-HK";
import jaJP from "@maple-design/ui-react/locale/ja-JP";
import faIR from "@maple-design/ui-react/locale/fa-IR";
\`\`\`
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
      <ComponentApiOutline
        page="i18n-ref"
        english={english}
        activeId={activeId}
        reference={english ? englishApi : chineseApi}
      />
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
