import { Fragment, type ReactNode } from "react";
import packageInfo from "../package.json" with { type: "json" };
import { highlightCode } from "./ComponentApi";
import {
  designResourcesGuideRoute,
  docsAssetHref,
  docsHref,
  extensionGuideRoute,
  mcpGuideRoute,
  referenceGuideRoute,
  skillsGuideRoute,
  toolsReferenceGuideRoute,
  toolsRoute,
} from "./doc-routes";

import aiEnglish from "./tools/ai.en-US.md?raw";
import aiChinese from "./tools/ai.zh-CN.md?raw";
import mcpEnglish from "./tools/mcp.en-US.md?raw";
import mcpChinese from "./tools/mcp.zh-CN.md?raw";
import skillsEnglish from "./tools/skills.en-US.md?raw";
import skillsChinese from "./tools/skills.zh-CN.md?raw";
import toolsEnglish from "./tools/tools.en-US.md?raw";
import toolsChinese from "./tools/tools.zh-CN.md?raw";
import llmsEnglish from "./tools/llms.en-US.md?raw";
import llmsChinese from "./tools/llms.zh-CN.md?raw";
import extensionEnglish from "./tools/extension.en-US.md?raw";
import extensionChinese from "./tools/extension.zh-CN.md?raw";
import designResourcesEnglish from "./tools/design-resources.en-US.md?raw";
import designResourcesChinese from "./tools/design-resources.zh-CN.md?raw";

export type ToolsPageId =
  | "tools"
  | typeof mcpGuideRoute
  | typeof skillsGuideRoute
  | typeof toolsReferenceGuideRoute
  | typeof referenceGuideRoute
  | typeof extensionGuideRoute
  | typeof designResourcesGuideRoute;

export interface ToolsNavItem {
  route: string;
  pageId: ToolsPageId;
  zh: string;
  en: string;
}

export const toolsNavGroups: ReadonlyArray<{
  id: string;
  zh: string;
  en: string;
  items: ReadonlyArray<ToolsNavItem>;
}> = [
  {
    id: "ai-tools",
    zh: "AI 与工具",
    en: "AI and tools",
    items: [
      { route: toolsRoute, pageId: "tools", zh: "AI 快速开始", en: "AI quick start" },
      { route: mcpGuideRoute, pageId: mcpGuideRoute, zh: "MCP 接入", en: "MCP setup" },
      { route: skillsGuideRoute, pageId: skillsGuideRoute, zh: "Skill 与团队规则", en: "Skills and team rules" },
      { route: toolsReferenceGuideRoute, pageId: toolsReferenceGuideRoute, zh: "工具和内容参考", en: "Tools and content reference" },
      { route: referenceGuideRoute, pageId: referenceGuideRoute, zh: "LLM 文档", en: "LLM documentation" },
    ],
  },
  {
    id: "platform-tools",
    zh: "平台工具",
    en: "Platform tools",
    items: [
      { route: extensionGuideRoute, pageId: extensionGuideRoute, zh: "VSCode 插件", en: "VSCode Extension" },
      { route: designResourcesGuideRoute, pageId: designResourcesGuideRoute, zh: "设计资源", en: "Design Resources" },
    ],
  },
];

export const toolsNavItems: ReadonlyArray<ToolsNavItem> = toolsNavGroups.flatMap(group => group.items);

const guides: Record<ToolsPageId, { "zh-CN": string; "en-US": string; prefix: string }> = {
  tools: { "zh-CN": aiChinese, "en-US": aiEnglish, prefix: "ai" },
  [mcpGuideRoute]: { "zh-CN": mcpChinese, "en-US": mcpEnglish, prefix: "mcp" },
  [skillsGuideRoute]: { "zh-CN": skillsChinese, "en-US": skillsEnglish, prefix: "skills" },
  [toolsReferenceGuideRoute]: { "zh-CN": toolsChinese, "en-US": toolsEnglish, prefix: "tools" },
  [referenceGuideRoute]: { "zh-CN": llmsChinese, "en-US": llmsEnglish, prefix: "llms" },
  [extensionGuideRoute]: { "zh-CN": extensionChinese, "en-US": extensionEnglish, prefix: "extension" },
  [designResourcesGuideRoute]: { "zh-CN": designResourcesChinese, "en-US": designResourcesEnglish, prefix: "design-resources" },
};

type MarkdownBlock =
  | { kind: "heading"; level: 1 | 2 | 3; id?: string; text: string }
  | { kind: "code"; lang: string; code: string }
  | { kind: "blockquote"; text: string }
  | { kind: "list"; items: string[] }
  | { kind: "table"; headers: string[]; rows: string[][] }
  | { kind: "paragraph"; text: string };

function interpolate(raw: string) {
  return raw
    .replaceAll("{package}", packageInfo.name)
    .replaceAll("{version}", packageInfo.version);
}

function splitTableCells(line: string) {
  const inner = line.trim().replace(/^\|/, "").replace(/\|$/, "");
  const cells: string[] = [];
  let current = "";
  let inCode = false;
  for (let i = 0; i < inner.length; i += 1) {
    const ch = inner[i];
    if (ch === "\\" && i + 1 < inner.length && inner[i + 1] === "|") {
      current += "|";
      i += 1;
      continue;
    }
    if (ch === "`") {
      inCode = !inCode;
      current += ch;
      continue;
    }
    if (ch === "|" && !inCode) {
      cells.push(current.trim());
      current = "";
      continue;
    }
    current += ch;
  }
  cells.push(current.trim());
  return cells;
}

function stripInlineSyntax(text: string) {
  return text
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .trim();
}

function parseMarkdown(raw: string, prefix: string): MarkdownBlock[] {
  const lines = interpolate(raw).replace(/\r\n/g, "\n").split("\n");
  const blocks: MarkdownBlock[] = [];
  let index = 0;
  let sectionCount = 0;

  while (index < lines.length) {
    const line = lines[index];
    const trimmed = line.trim();

    if (!trimmed) {
      index += 1;
      continue;
    }

    const fenceMatch = /^(`{3,})([\w-]*)/.exec(trimmed);
    if (fenceMatch) {
      const fence = fenceMatch[1];
      const lang = fenceMatch[2] || "ts";
      const codeLines: string[] = [];
      index += 1;
      while (index < lines.length && !lines[index].trim().startsWith(fence)) {
        codeLines.push(lines[index]);
        index += 1;
      }
      if (index < lines.length) index += 1;
      blocks.push({ kind: "code", lang, code: codeLines.join("\n") });
      continue;
    }

    const headingMatch = /^(#{1,3})\s+(.+)$/.exec(trimmed);
    if (headingMatch) {
      const level = headingMatch[1].length as 1 | 2 | 3;
      const text = headingMatch[2].trim();
      sectionCount += 1;
      const id = level >= 2 ? `${prefix}-section-${sectionCount}` : undefined;
      blocks.push({ kind: "heading", level, id, text });
      index += 1;
      continue;
    }

    if (trimmed.startsWith(">")) {
      const quoteLines: string[] = [];
      while (index < lines.length && lines[index].trim().startsWith(">")) {
        quoteLines.push(lines[index].trim().replace(/^>\s?/, ""));
        index += 1;
      }
      blocks.push({ kind: "blockquote", text: quoteLines.join(" ") });
      continue;
    }

    if (trimmed.startsWith("|")) {
      const tableLines: string[] = [];
      while (index < lines.length && lines[index].trim().startsWith("|")) {
        tableLines.push(lines[index].trim());
        index += 1;
      }
      const contentRows = tableLines.filter(row => !/^\|[\s:-]+(?:\|[\s:-]+)*\|?$/.test(row));
      if (contentRows.length > 0) {
        const [head, ...body] = contentRows;
        blocks.push({
          kind: "table",
          headers: splitTableCells(head),
          rows: body.map(splitTableCells),
        });
      }
      continue;
    }

    if (/^[-*]\s+/.test(trimmed)) {
      const items: string[] = [];
      while (index < lines.length && /^[-*]\s+/.test(lines[index].trim())) {
        items.push(lines[index].trim().replace(/^[-*]\s+/, ""));
        index += 1;
      }
      blocks.push({ kind: "list", items });
      continue;
    }

    const paragraphLines: string[] = [];
    while (
      index < lines.length &&
      lines[index].trim() &&
      !lines[index].trim().startsWith("```") &&
      !/^#{1,3}\s+/.test(lines[index].trim()) &&
      !lines[index].trim().startsWith(">") &&
      !lines[index].trim().startsWith("|") &&
      !/^[-*]\s+/.test(lines[index].trim())
    ) {
      paragraphLines.push(lines[index].trim());
      index += 1;
    }
    blocks.push({ kind: "paragraph", text: paragraphLines.join(" ") });
  }

  return blocks;
}

function renderFormattedSegment(
  text: string,
  language: "zh-CN" | "en-US",
  keyPrefix: string,
): ReactNode[] {
  const pattern = /\*\*([^*]+)\*\*|\[([^\]]+)\]\(([^)]+)\)/g;
  const nodes: ReactNode[] = [];
  let lastIndex = 0;
  let part = 0;
  let match: RegExpExecArray | null;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(<Fragment key={`${keyPrefix}-t-${part++}`}>{text.slice(lastIndex, match.index)}</Fragment>);
    }
    if (match[1] !== undefined) {
      nodes.push(<strong key={`${keyPrefix}-b-${part++}`}>{match[1]}</strong>);
    } else if (match[2] !== undefined && match[3] !== undefined) {
      const label = match[2];
      const target = match[3];
      if (target.startsWith("doc:")) {
        nodes.push(
          <a
            key={`${keyPrefix}-d-${part++}`}
            className="ds-md-link"
            data-docs-link
            href={docsHref(target.slice(4), language)}
          >
            {label}
          </a>,
        );
      } else if (target.startsWith("asset:")) {
        nodes.push(
          <a
            key={`${keyPrefix}-a-${part++}`}
            className="ds-md-link"
            href={docsAssetHref(target.slice(6))}
          >
            {label}
          </a>,
        );
      } else {
        nodes.push(
          <a
            key={`${keyPrefix}-e-${part++}`}
            className="ds-md-link"
            href={target}
            target="_blank"
            rel="noopener noreferrer"
          >
            {label}
          </a>,
        );
      }
    }
    lastIndex = pattern.lastIndex;
  }

  if (lastIndex < text.length) {
    nodes.push(<Fragment key={`${keyPrefix}-t-${part++}`}>{text.slice(lastIndex)}</Fragment>);
  }
  return nodes;
}

function renderInline(text: string, language: "zh-CN" | "en-US", keyPrefix: string): ReactNode[] {
  return text.split(/`([^`]+)`/).map((segment, index) =>
    index % 2 === 1 ? (
      <code key={`${keyPrefix}-c-${index}`} className="ds-md-code">
        {segment}
      </code>
    ) : (
      <Fragment key={`${keyPrefix}-s-${index}`}>
        {renderFormattedSegment(segment, language, `${keyPrefix}-${index}`)}
      </Fragment>
    ),
  );
}

export function ToolsGuideOutline({
  page,
  english,
  activeId,
}: {
  page: ToolsPageId;
  english: boolean;
  activeId?: string;
}) {
  const language = english ? "en-US" : "zh-CN";
  const entry = guides[page];
  const headings = parseMarkdown(entry[language], entry.prefix).filter(
    (block): block is Extract<MarkdownBlock, { kind: "heading" }> & { id: string } =>
      block.kind === "heading" && block.level >= 2 && Boolean(block.id),
  );

  if (!headings.length) return null;

  return (
    <>
      <p className="toc-title">{english ? "On this page" : "本页目录"}</p>
      {headings.map(item => {
        const classes = [item.level === 3 ? "toc-sub" : "", activeId === item.id ? "active" : ""]
          .filter(Boolean)
          .join(" ");
        return (
          <a key={item.id} href={"#" + item.id} className={classes || undefined}>
            {stripInlineSyntax(item.text)}
          </a>
        );
      })}
    </>
  );
}

export function ToolsGuideView({ page, english }: { page: ToolsPageId; english: boolean }) {
  const language = english ? "en-US" : "zh-CN";
  const entry = guides[page];
  const blocks = parseMarkdown(entry[language], entry.prefix);

  return (
    <main className="ds-md-doc" lang={language}>
      {blocks.map((block, index) => {
        switch (block.kind) {
          case "heading":
            if (block.level === 1) {
              return (
                <h1 key={`h1-${index}`} className="ds-md-heading ds-md-h1">
                  {renderInline(block.text, language, `h1-${index}`)}
                </h1>
              );
            }
            if (block.level === 2) {
              return (
                <h2 key={`h2-${index}`} id={block.id} className="ds-md-heading ds-md-h2">
                  {renderInline(block.text, language, `h2-${index}`)}
                </h2>
              );
            }
            return (
              <h3 key={`h3-${index}`} id={block.id} className="ds-md-heading ds-md-h3">
                {renderInline(block.text, language, `h3-${index}`)}
              </h3>
            );
          case "code":
            return (
              <pre key={`code-${index}`} className="ds-md-pre" dir="ltr">
                <code>{highlightCode(block.code, block.lang)}</code>
              </pre>
            );
          case "blockquote":
            return (
              <blockquote key={`quote-${index}`} className="ds-md-blockquote ds-container">
                <p>{renderInline(block.text, language, `quote-${index}`)}</p>
              </blockquote>
            );
          case "list":
            return (
              <ul key={`list-${index}`}>
                {block.items.map((item, itemIndex) => (
                  <li key={itemIndex}>{renderInline(item, language, `li-${index}-${itemIndex}`)}</li>
                ))}
              </ul>
            );
          case "table":
            return (
              <div key={`table-${index}`} className="component-api-table">
                <table className="ds-md-table">
                  <thead>
                    <tr>
                      {block.headers.map((header, colIndex) => (
                        <th key={colIndex} scope="col">
                          {renderInline(header, language, `th-${index}-${colIndex}`)}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {block.rows.map((row, rowIndex) => (
                      <tr key={rowIndex}>
                        {block.headers.map((_, colIndex) => (
                          <td key={colIndex}>
                            {renderInline(row[colIndex] ?? "", language, `td-${index}-${rowIndex}-${colIndex}`)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          case "paragraph":
            return <p key={`p-${index}`}>{renderInline(block.text, language, `p-${index}`)}</p>;
        }
      })}
    </main>
  );
}

export function AiGuidePage({ english }: { english: boolean }) {
  return <ToolsGuideView page="tools" english={english} />;
}

export function McpGuidePage({ english }: { english: boolean }) {
  return <ToolsGuideView page={mcpGuideRoute} english={english} />;
}

export function SkillsGuidePage({ english }: { english: boolean }) {
  return <ToolsGuideView page={skillsGuideRoute} english={english} />;
}

export function ToolsReferenceGuidePage({ english }: { english: boolean }) {
  return <ToolsGuideView page={toolsReferenceGuideRoute} english={english} />;
}

export function ReferenceGuidePage({ english }: { english: boolean }) {
  return <ToolsGuideView page={referenceGuideRoute} english={english} />;
}
