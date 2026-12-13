import packageInfo from "../package.json" with { type: "json" };
import { ComponentApi } from "./ComponentApi";
import { docsAssetHref, docsHref, formPracticeRoute, mcpGuideRoute, referenceGuideRoute, toolsRoute } from "./doc-routes";
import englishGuide from "./tools/ai.en-US.md?raw";
import chineseGuide from "./tools/ai.zh-CN.md?raw";

export function AiGuidePage({ english }: { english: boolean }) {
  const language = english ? "en-US" : "zh-CN";
  return (
    <main className="guide-page ds-md-doc" lang={language}>
      <h1 className="ds-md-heading ds-md-h1">{english ? "AI and tools" : "AI 与工具"}</h1>
      <ComponentApi page="ai-guide" english={english} reference={english ? englishGuide : chineseGuide} />
      <ul>
        <li><a className="ds-md-link" data-docs-link href={docsHref(formPracticeRoute, language)}>{english ? "Multi-step form practice" : "分步表单实践"}</a></li>
        <li><a className="ds-md-link" data-docs-link href={docsHref(mcpGuideRoute, language)}>{english ? "Connect a local MCP client" : "接入本地 MCP"}</a></li>
        <li><a className="ds-md-link" data-docs-link href={docsHref(referenceGuideRoute, language)}>{english ? "LLM documentation index" : "LLM 文档索引"}</a></li>
        <li><a className="ds-md-link" data-docs-link href={docsHref("components/select", language)}>{english ? "Select examples" : "Select 示例"}</a></li>
        <li><a className="ds-md-link" data-docs-link href={docsHref("components/form", language)}>{english ? "Form validation and submission examples" : "Form 校验与提交示例"}</a></li>
        <li><a className="ds-md-link" data-docs-link href={docsHref("components/result", language)}>{english ? "Result and recovery examples" : "Result 结果与恢复示例"}</a></li>
      </ul>
    </main>
  );
}

export function ReferenceGuidePage({ english }: { english: boolean }) {
  const language = english ? "en-US" : "zh-CN";
  const localizedIndex = docsAssetHref("llms." + language + ".txt");
  const versionIndex = docsAssetHref("reference/" + packageInfo.version + "/" + language + "/index.md");
  return (
    <main className="guide-page ds-md-doc" lang={language}>
      <h1 className="ds-md-heading ds-md-h1">{english ? "LLM documentation index" : "LLM 文档索引"}</h1>
      <p>{english
        ? "Give your assistant the index for your language along with the package version installed in your project. The versioned index links to Markdown API references and the original React examples."
        : "将所需语言的索引和项目实际安装的包版本一并交给助手。版本索引链接到 Markdown API 参考及原始 React 示例。"}</p>
      <p><code className="ds-md-code">{packageInfo.name}@{packageInfo.version}</code></p>
      <ul>
        <li><a className="ds-md-link" href={localizedIndex}>{english ? "Open the text index" : "打开文本索引"}</a></li>
        <li><a className="ds-md-link" href={versionIndex}>{english ? "Open the index for this version" : "打开当前版本索引"}</a></li>
      </ul>
      <p>{english
        ? "Each site build includes its own package version. For a different version, use the documentation built from that version's checkout."
        : "每次站点构建提供对应的包版本。如需查阅其他版本，请使用从该版本源码构建的文档。"}</p>
      <a className="ds-md-link" data-docs-link href={docsHref(toolsRoute, language)}>{english ? "AI quickstart" : "AI 快速开始"}</a>
    </main>
  );
}

export function McpGuidePage({ english }: { english: boolean }) {
  const language = english ? "en-US" : "zh-CN";
  const config = {
    mcpServers: {
      "maple-react": {
        command: "node",
        args: [
          "/path/to/design-ui-react/packages/docs-mcp/src/server.mjs",
          "/path/to/maple-design-mobile-react/packages/ui/dist",
        ],
      },
    },
  };
  return (
    <main className="guide-page ds-md-doc" lang={language}>
      <h1 className="ds-md-heading ds-md-h1">{english ? "MCP setup" : "MCP 接入"}</h1>
      <p>{english
        ? "Use Node 26.13.1 or later. In design-ui-react, run pnpm install. In this library repository, run pnpm build:doc."
        : "使用 Node 26.13.1 或更新版本。在 design-ui-react 运行 pnpm install，再到组件库仓库运行 pnpm build:doc。"}</p>
      <p>{english
        ? "Add a local stdio server in your MCP client and replace the example paths with absolute paths. Add the directories of any saved builds of this package that you want to query."
        : "在 MCP 客户端添加本地 stdio 服务，将示例路径换成绝对路径。需要查询同一个包的其他版本时，在参数列表追加已保存的构建目录。"}</p>
      <pre className="ds-md-pre" dir="ltr"><code>{JSON.stringify(config, null, 2)}</code></pre>
      <p>{english
        ? "Call list_versions, then pass the exact version and locale to search_components, get_component and get_demo. For get_demo, use the example link returned by get_component."
        : "先运行 list_versions，再将精确的版本号和语言传给 search_components、get_component 和 get_demo。查询示例时，使用 get_component 返回的示例路径。"}</p>
      <p>{english
        ? "Use search_practices to find a business scenario and get_practice to retrieve its guide and complete example."
        : "使用 search_practices 查找业务场景，再通过 get_practice 获取指南和完整示例。"}</p>
      <a className="ds-md-link" data-docs-link href={docsHref(referenceGuideRoute, language)}>{english ? "LLM documentation index" : "LLM 文档索引"}</a>
    </main>
  );
}
