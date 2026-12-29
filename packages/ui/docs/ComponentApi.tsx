import { Fragment, type ReactNode } from "react";

const apiDocs = import.meta.glob<string>("../src/*/docs/api.{zh-CN,en-US}.md", {
  eager: true,
  query: "?raw",
  import: "default",
});

export interface ApiOutlineItem {
  id: string;
  level: 2 | 3;
  title: string;
}

export type DocFlowBlock =
  | { kind: "heading"; level: 2 | 3 | 4; id?: string; text: string }
  | { kind: "code"; lang: string; code: string }
  | { kind: "blockquote"; text: string }
  | { kind: "ul"; items: string[] }
  | { kind: "ol"; items: string[] }
  | { kind: "table"; headers: string[]; rows: string[][] }
  | { kind: "details"; summary: string; children: DocFlowBlock[] }
  | { kind: "container"; variant: "tip" | "warning" | "danger" | "info"; title?: string; children: DocFlowBlock[] }
  | { kind: "image"; alt: string; src: string }
  | { kind: "hr" }
  | { kind: "demo"; src: string }
  | { kind: "paragraph"; text: string };

type ApiBlock = DocFlowBlock;

const typesHeadingPattern = /^(?:types?|类型|类型定义|type\s+definitions?)$/i;

function decodeHtmlEntities(value: string) {
  return value
    .replace(/&#124;/g, "|")
    .replace(/&#96;/g, "`")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, "&");
}

export function stripInlineSyntax(text: string) {
  return decodeHtmlEntities(text)
    .replace(/<\/?code>/gi, "")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\*([^*]+)\*/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .trim();
}

export function slugifyApiHeading(value: string) {
  return (
    stripInlineSyntax(value)
      .toLowerCase()
      .replace(/[\s\u3000]+/g, "-")
      .replace(/[^\p{L}\p{N}_-]+/gu, "-")
      .replace(/-+/g, "-")
      .replace(/^-|-$/g, "") || "section"
  );
}

function inlineFormatting(text: string, keyPrefix: string): ReactNode[] {
  const tokenPattern =
    /\*\*([^*]+)\*\*|\[([^\]]+)\]\(([^)]+)\)|<br\s*\/?>|(?<![\w*])\*([^*\n]+)\*(?![\w*])|(?<![\w_])_([^_\n]+)_(?![\w_])/gi;
  const nodes: ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let partIndex = 0;
  while ((match = tokenPattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(
        <Fragment key={`${keyPrefix}-t-${partIndex++}`}>
          {decodeHtmlEntities(text.slice(lastIndex, match.index))}
        </Fragment>,
      );
    }
    if (match[1] !== undefined) {
      nodes.push(<strong key={`${keyPrefix}-b-${partIndex++}`}>{decodeHtmlEntities(match[1])}</strong>);
    } else if (match[2] !== undefined && match[3] !== undefined) {
      const href = match[3];
      const internal = href.startsWith("/") && !href.startsWith("//");
      nodes.push(
        <a
          key={`${keyPrefix}-a-${partIndex++}`}
          className="ds-md-link"
          href={href}
          {...(internal ? { "data-docs-link": true } : {})}
        >
          {decodeHtmlEntities(match[2])}
        </a>,
      );
    } else if (match[4] !== undefined || match[5] !== undefined) {
      nodes.push(<em key={`${keyPrefix}-i-${partIndex++}`}>{decodeHtmlEntities(match[4] ?? match[5])}</em>);
    } else {
      nodes.push(<br key={`${keyPrefix}-br-${partIndex++}`} />);
    }
    lastIndex = tokenPattern.lastIndex;
  }
  if (lastIndex < text.length) {
    nodes.push(
      <Fragment key={`${keyPrefix}-t-${partIndex++}`}>
        {decodeHtmlEntities(text.slice(lastIndex))}
      </Fragment>,
    );
  }
  return nodes;
}

export function apiText(text: string): ReactNode[] {
  const codePattern = /<code>([\s\S]*?)<\/code>|`([^`]+)`/gi;
  const nodes: ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let index = 0;
  while ((match = codePattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      const plain = text.slice(lastIndex, match.index).replace(/\\\|/g, "|");
      nodes.push(<Fragment key={`p-${index}`}>{inlineFormatting(plain, String(index))}</Fragment>);
      index += 1;
    }
    const content = match[1] !== undefined ? decodeHtmlEntities(match[1]) : match[2].replace(/\\\|/g, "|");
    nodes.push(
      <code key={`c-${index}`} className="ds-md-code">
        {content}
      </code>,
    );
    index += 1;
    lastIndex = codePattern.lastIndex;
  }
  if (lastIndex < text.length) {
    const plain = text.slice(lastIndex).replace(/\\\|/g, "|");
    nodes.push(<Fragment key={`p-${index}`}>{inlineFormatting(plain, String(index))}</Fragment>);
  }
  return nodes;
}

export function highlightCode(code: string, lang: string): ReactNode[] {
  const isStyle = /^(?:css|less|scss)$/i.test(lang);
  const tokenRegex = isStyle
    ? /(\/\*[\s\S]*?\*\/)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|(--[\w-]+|[\w-]+(?=\s*:))|(\.[\w-]+)|(\b[\w-]+(?=\())|(\b\d+(?:\.\d+)?(?:px|rem|em|vh|vw|dvh|s|ms|%)?)|([{}();:,])/g
    : /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`)|(\b(?:import|export|from|type|interface|extends|implements|const|let|var|function|return|async|await|readonly|keyof|typeof|as|in|of|if|else|for|while|switch|case|default|new|class|void|null|undefined|never|unknown|any|boolean|string|number|object|bigint|symbol)\b)|(\b(?:true|false|\d+(?:\.\d+)?)\b)|(\b[A-Z][A-Za-z0-9_]*\b)|(\b[a-z_$][\w$]*(?=\s*\())|([{}()[\].,:;])|(=>|===|!==|==|!=|<=|>=|[=|+*/<>?&!-])/g;

  const nodes: ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let key = 0;

  while ((match = tokenRegex.exec(code)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(code.slice(lastIndex, match.index));
    }
    let tokenClass = "dsr-token-punctuation";
    if (isStyle) {
      if (match[1]) tokenClass = "dsr-token-comment";
      else if (match[2]) tokenClass = "dsr-token-string";
      else if (match[3]) tokenClass = "dsr-token-property";
      else if (match[4]) tokenClass = "dsr-token-class-name";
      else if (match[5]) tokenClass = "dsr-token-function";
      else if (match[6]) tokenClass = "dsr-token-number";
    } else {
      if (match[1]) tokenClass = "dsr-token-comment";
      else if (match[2]) tokenClass = "dsr-token-string";
      else if (match[3]) tokenClass = "dsr-token-keyword";
      else if (match[4]) tokenClass = "dsr-token-number";
      else if (match[5]) tokenClass = "dsr-token-class-name";
      else if (match[6]) tokenClass = "dsr-token-function";
      else if (match[7]) tokenClass = "dsr-token-punctuation";
      else if (match[8]) tokenClass = "dsr-token-operator";
    }
    nodes.push(
      <span key={key++} className={tokenClass}>
        {match[0]}
      </span>,
    );
    lastIndex = tokenRegex.lastIndex;
  }
  if (lastIndex < code.length) {
    nodes.push(code.slice(lastIndex));
  }
  return nodes;
}

function cells(row: string) {
  const trimmed = row.trim();
  const inner = trimmed.replace(/^\|/, "").replace(/\|$/, "");
  const result: string[] = [];
  let current = "";
  let inBacktick = false;
  let inHtmlCode = false;
  for (let i = 0; i < inner.length; i += 1) {
    const ch = inner[i];
    if (ch === "\\" && i + 1 < inner.length && inner[i + 1] === "|") {
      current += "\\|";
      i += 1;
      continue;
    }
    if (!inBacktick && inner.slice(i, i + 6).toLowerCase() === "<code>") {
      inHtmlCode = true;
      current += inner.slice(i, i + 6);
      i += 5;
      continue;
    }
    if (inHtmlCode && inner.slice(i, i + 7).toLowerCase() === "</code>") {
      inHtmlCode = false;
      current += inner.slice(i, i + 7);
      i += 6;
      continue;
    }
    if (!inHtmlCode && ch === "`") {
      inBacktick = !inBacktick;
      current += ch;
      continue;
    }
    if (ch === "|" && !inBacktick && !inHtmlCode) {
      result.push(current.trim());
      current = "";
      continue;
    }
    current += ch;
  }
  result.push(current.trim());
  return result;
}

interface ParseFlowOptions {
  allowDemos?: boolean;
  allocateHeadingId?: (level: 2 | 3 | 4, plain: string) => string | undefined;
  onHeading?: (level: 2 | 3 | 4, plain: string, id?: string) => void;
}

function parseFlowLines(lines: string[], options: ParseFlowOptions = {}): DocFlowBlock[] {
  const blocks: DocFlowBlock[] = [];
  let index = 0;

  while (index < lines.length) {
    const rawLine = lines[index];
    const trimmed = rawLine.trim();

    if (!trimmed || /^<\/?div\b[^>]*>$/i.test(trimmed)) {
      index += 1;
      continue;
    }

    if (options.allowDemos) {
      const demoMatch = /^<demo\s+src="([^"]+)"><\/demo>\s*$/i.exec(trimmed);
      if (demoMatch) {
        blocks.push({ kind: "demo", src: demoMatch[1] });
        index += 1;
        continue;
      }
    }

    const fenceMatch = /^(`{3,}|~{3,})([\w-]*)/.exec(trimmed);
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

    if (/^<details\b[^>]*>$/i.test(trimmed) || /^:::\s*details(?:\s+.*)?$/i.test(trimmed)) {
      const containerMatch = /^:::\s*details(?:\s+(.*))?$/i.exec(trimmed);
      let summary = containerMatch?.[1]?.trim() || "";
      index += 1;
      if (!containerMatch) {
        while (index < lines.length && !lines[index].trim()) index += 1;
        const summaryMatch = index < lines.length ? /^<summary>([\s\S]*?)<\/summary>$/i.exec(lines[index].trim()) : null;
        if (summaryMatch) {
          summary = summaryMatch[1].trim();
          index += 1;
        }
      }
      const innerLines: string[] = [];
      let depth = 1;
      while (index < lines.length) {
        const innerTrimmed = lines[index].trim();
        if (!containerMatch && /^<details\b[^>]*>$/i.test(innerTrimmed)) {
          depth += 1;
        } else if (
          (!containerMatch && /^<\/details>$/i.test(innerTrimmed)) ||
          (containerMatch && innerTrimmed === ":::")
        ) {
          depth -= 1;
          if (depth === 0) {
            index += 1;
            break;
          }
        }
        innerLines.push(lines[index]);
        index += 1;
      }
      blocks.push({
        kind: "details",
        summary: summary || "Details",
        children: parseFlowLines(innerLines, options),
      });
      continue;
    }

    const containerAdmonition = /^:::\s*(tip|warning|danger|info)(?:\s+(.*))?$/i.exec(trimmed);
    if (containerAdmonition) {
      const variant = containerAdmonition[1].toLowerCase() as "tip" | "warning" | "danger" | "info";
      const title = containerAdmonition[2]?.trim() || undefined;
      index += 1;
      const innerLines: string[] = [];
      let depth = 1;
      while (index < lines.length) {
        const innerTrimmed = lines[index].trim();
        if (/^:::\s*(?:details|tip|warning|danger|info)\b/i.test(innerTrimmed)) {
          depth += 1;
        } else if (innerTrimmed === ":::") {
          depth -= 1;
          if (depth === 0) {
            index += 1;
            break;
          }
        }
        innerLines.push(lines[index]);
        index += 1;
      }
      blocks.push({
        kind: "container",
        variant,
        title,
        children: parseFlowLines(innerLines, options),
      });
      continue;
    }

    if (/^(?:-{3,}|\*{3,}|_{3,})$/.test(trimmed)) {
      blocks.push({ kind: "hr" });
      index += 1;
      continue;
    }

    const imageMatch = /^!\[([^\]]*)\]\(([^)]+)\)$/.exec(trimmed);
    if (imageMatch) {
      blocks.push({ kind: "image", alt: imageMatch[1], src: imageMatch[2] });
      index += 1;
      continue;
    }

    const headingMatch = /^(#{2,4})\s+(.+)$/.exec(trimmed);
    if (headingMatch) {
      const level = headingMatch[1].length as 2 | 3 | 4;
      const rawText = headingMatch[2].trim();
      const anchor = /\s+\{#([a-z0-9-]+)\}$/.exec(rawText);
      const text = rawText.replace(anchor?.[0] ?? "", "").trim();
      const plain = stripInlineSyntax(text);
      const id = anchor?.[1] ?? options.allocateHeadingId?.(level, plain);
      options.onHeading?.(level, plain, id);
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
          headers: cells(head),
          rows: body.map(cells),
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
      blocks.push({ kind: "ul", items });
      continue;
    }

    if (/^\d+\.\s+/.test(trimmed)) {
      const items: string[] = [];
      while (index < lines.length && /^\d+\.\s+/.test(lines[index].trim())) {
        items.push(lines[index].trim().replace(/^\d+\.\s+/, ""));
        index += 1;
      }
      blocks.push({ kind: "ol", items });
      continue;
    }

    const paragraphLines: string[] = [];
    while (
      index < lines.length &&
      lines[index].trim() &&
      !/^<\/?div\b[^>]*>$/i.test(lines[index].trim()) &&
      !/^<\/?details\b/i.test(lines[index].trim()) &&
      !/^<summary\b/i.test(lines[index].trim()) &&
      !/^:::\s*(?:details|tip|warning|danger|info)\b/i.test(lines[index].trim()) &&
      lines[index].trim() !== ":::" &&
      !/^(?:-{3,}|\*{3,}|_{3,})$/.test(lines[index].trim()) &&
      !/^!\[([^\]]*)\]\(([^)]+)\)$/.test(lines[index].trim()) &&
      !(options.allowDemos && /^<demo\s+src=/i.test(lines[index].trim())) &&
      !/^(`{3,}|~{3,})/.test(lines[index].trim()) &&
      !/^#{2,4}\s+/.test(lines[index].trim()) &&
      !lines[index].trim().startsWith(">") &&
      !lines[index].trim().startsWith("|") &&
      !/^[-*]\s+/.test(lines[index].trim()) &&
      !/^\d+\.\s+/.test(lines[index].trim())
    ) {
      paragraphLines.push(lines[index].trim());
      index += 1;
    }
    if (paragraphLines.length > 0) {
      blocks.push({ kind: "paragraph", text: paragraphLines.join(" ") });
    }
  }

  return blocks;
}

export function parseDocFlowBlocks(markdown: string, options: { allowDemos?: boolean } = {}): DocFlowBlock[] {
  const cleaned = markdown.replace(/<!--[\s\S]*?-->/g, "").replace(/\r\n/g, "\n");
  if (!cleaned.trim()) return [];
  return parseFlowLines(cleaned.split("\n"), options);
}

function parseApiDocument(page: string, reference: string): { blocks: ApiBlock[]; outline: ApiOutlineItem[] } {
  const cleaned = reference.replace(/<!--[\s\S]*?-->/g, "").replace(/\r\n/g, "\n");
  const lines = cleaned.split("\n");
  const outline: ApiOutlineItem[] = [];
  const seenSlugs = new Map<string, number>();
  let primaryHeadingSeen = false;
  let inTypesSection = false;

  function allocateHeadingId(level: 2 | 3 | 4, plain: string): string | undefined {
    if (level === 4) return undefined;
    if (level === 2 && !primaryHeadingSeen) {
      primaryHeadingSeen = true;
      const primaryId = `${page}-api`;
      seenSlugs.set(primaryId, 1);
      return primaryId;
    }
    const slug = slugifyApiHeading(plain);
    const base = slug === page || slug.startsWith(page + "-") ? slug : `${page}-${slug}`;
    const count = seenSlugs.get(base) ?? 0;
    seenSlugs.set(base, count + 1);
    return count === 0 ? base : `${base}-${count}`;
  }

  const blocks = parseFlowLines(lines, {
    allocateHeadingId,
    onHeading(level, plain, id) {
      if (level === 2) {
        inTypesSection = typesHeadingPattern.test(plain);
      }
      if (id && (level === 2 || (level === 3 && !inTypesSection))) {
        outline.push({ id, level: level as 2 | 3, title: plain });
      }
    },
  });

  return { blocks, outline };
}

function componentReference(page: string, english: boolean) {
  const locale = english ? "en-US" : "zh-CN";
  return apiDocs[`../src/${page}/docs/api.${locale}.md`];
}

export function hasComponentApi(page: string, english: boolean) {
  return !!componentReference(page, english);
}

export function componentApiOutline(
  page: string,
  english: boolean,
  reference = componentReference(page, english),
): ApiOutlineItem[] {
  if (!reference) return [];
  return parseApiDocument(page, reference).outline;
}

export function ComponentApiOutline({
  page,
  english,
  route,
  activeId,
  reference,
}: {
  page: string;
  english: boolean;
  route?: string;
  activeId?: string;
  reference?: string;
}) {
  const items = componentApiOutline(page, english, reference);
  if (!items.length) return null;
  const prefix = "#" + (route ? route + "/" : "");
  return (
    <>
      {items.map(item => (
        <a
          key={item.id}
          href={prefix + item.id}
          className={
            item.level === 3
              ? activeId === item.id
                ? "toc-sub active"
                : "toc-sub"
              : activeId === item.id
                ? "active"
                : undefined
          }
        >
          {item.title}
        </a>
      ))}
    </>
  );
}

export function renderDocFlowBlock(block: Exclude<DocFlowBlock, { kind: "demo" }>, blockKey: string): ReactNode {
  if (block.kind === "heading") {
    if (block.level === 2) {
      return (
        <h2 id={block.id} key={`h2-${blockKey}`} className="ds-md-heading ds-md-h2">
          {apiText(block.text)}
        </h2>
      );
    }
    if (block.level === 3) {
      return (
        <h3 id={block.id} key={`h3-${blockKey}`} className="ds-md-heading ds-md-h3">
          {apiText(block.text)}
        </h3>
      );
    }
    return (
      <h4 key={`h4-${blockKey}`} className="ds-md-heading ds-md-h4">
        {apiText(block.text)}
      </h4>
    );
  }
  if (block.kind === "code") {
    return (
      <pre key={`pre-${blockKey}`} className="ds-md-pre" dir="ltr">
        <code>{highlightCode(block.code, block.lang)}</code>
      </pre>
    );
  }
  if (block.kind === "blockquote") {
    return (
      <blockquote key={`bq-${blockKey}`} className="ds-md-blockquote ds-container">
        <p>{apiText(block.text)}</p>
      </blockquote>
    );
  }
  if (block.kind === "ul") {
    return (
      <ul key={`ul-${blockKey}`}>
        {block.items.map((item, itemIndex) => (
          <li key={itemIndex}>{apiText(item)}</li>
        ))}
      </ul>
    );
  }
  if (block.kind === "ol") {
    return (
      <ol key={`ol-${blockKey}`}>
        {block.items.map((item, itemIndex) => (
          <li key={itemIndex}>{apiText(item)}</li>
        ))}
      </ol>
    );
  }
  if (block.kind === "details") {
    return (
      <details key={`dt-${blockKey}`} className="ds-md-details">
        <summary>{apiText(block.summary)}</summary>
        {block.children.map((child, childIndex) =>
          child.kind === "demo" ? null : renderDocFlowBlock(child, `${blockKey}-${childIndex}`),
        )}
      </details>
    );
  }
  if (block.kind === "container") {
    const className =
      block.variant === "warning"
        ? "ds-container ds-container--warning"
        : block.variant === "danger"
          ? "ds-container ds-container--danger"
          : "ds-container";
    return (
      <div key={`cnt-${blockKey}`} className={className}>
        {block.title && <p className="ds-container__title">{apiText(block.title)}</p>}
        {block.children.map((child, childIndex) =>
          child.kind === "demo" ? null : renderDocFlowBlock(child, `${blockKey}-${childIndex}`),
        )}
      </div>
    );
  }
  if (block.kind === "image") {
    return <img key={`img-${blockKey}`} className="ds-md-img" src={block.src} alt={block.alt} loading="lazy" />;
  }
  if (block.kind === "hr") {
    return <hr key={`hr-${blockKey}`} className="ds-md-hr" />;
  }
  if (block.kind === "paragraph") {
    return <p key={`p-${blockKey}`}>{apiText(block.text)}</p>;
  }
  const isTokenTable = /^--/.test(stripInlineSyntax(block.rows[0]?.[0] ?? ""));
  return (
    <div
      className={isTokenTable ? "component-api-table token-reference-table" : "component-api-table"}
      key={`tbl-${blockKey}`}
    >
      <table className="ds-md-table">
        <thead>
          <tr>
            {block.headers.map((column, colIdx) => (
              <th key={`${colIdx}-${column}`} scope="col">
                {apiText(column)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {block.rows.map((row, rowIndex) => {
            const [prop = "", ...rest] = row;
            return (
              <tr key={`${rowIndex}-${prop}`}>
                <th scope="row">{apiText(prop)}</th>
                {block.headers.slice(1).map((_, colIdx) => (
                  <td key={colIdx}>{apiText(rest[colIdx] ?? "")}</td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export function ComponentApi({
  page,
  english,
  reference = componentReference(page, english),
}: {
  page: string;
  english: boolean;
  reference?: string;
}) {
  if (!reference) return null;

  const { blocks } = parseApiDocument(page, reference);
  const primaryHeading = blocks.find(
    (block): block is Extract<ApiBlock, { kind: "heading" }> => block.kind === "heading" && block.level === 2,
  );

  return (
    <section
      className="component-api"
      id={primaryHeading ? undefined : `${page}-api`}
      aria-labelledby={primaryHeading?.id}
    >
      {blocks.map((block, blockIndex) =>
        block.kind === "demo" ? null : renderDocFlowBlock(block, String(blockIndex)),
      )}
    </section>
  );
}
