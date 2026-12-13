import { Fragment, type ReactNode } from "react";

const apiDocs = import.meta.glob<string>("../src/*/docs/api.{zh-CN,en-US}.md", {
  eager: true,
  query: "?raw",
  import: "default",
});

function inlineFormatting(text: string, keyPrefix: string): ReactNode[] {
  const tokenPattern = /\*\*([^*]+)\*\*|\[([^\]]+)\]\(([^)]+)\)|<br\s*\/?>/gi;
  const nodes: ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let partIndex = 0;
  while ((match = tokenPattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(<Fragment key={`${keyPrefix}-t-${partIndex++}`}>{text.slice(lastIndex, match.index)}</Fragment>);
    }
    if (match[1] !== undefined) {
      nodes.push(<strong key={`${keyPrefix}-b-${partIndex++}`}>{match[1]}</strong>);
    } else if (match[2] !== undefined && match[3] !== undefined) {
      nodes.push(<a key={`${keyPrefix}-a-${partIndex++}`} className="ds-md-link" href={match[3]}>{match[2]}</a>);
    } else {
      nodes.push(<br key={`${keyPrefix}-br-${partIndex++}`} />);
    }
    lastIndex = tokenPattern.lastIndex;
  }
  if (lastIndex < text.length) {
    nodes.push(<Fragment key={`${keyPrefix}-t-${partIndex++}`}>{text.slice(lastIndex)}</Fragment>);
  }
  return nodes;
}

function apiText(text: string) {
  return text.split(/`([^`]+)`/).map((part, index) =>
    index % 2
      ? <code key={index} className="ds-md-code">{part}</code>
      : <Fragment key={index}>{inlineFormatting(part, String(index))}</Fragment>,
  );
}

function cells(row: string) {
  const trimmed = row.trim();
  const inner = trimmed.replace(/^\|/, "").replace(/\|$/, "");
  const result: string[] = [];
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
      result.push(current.trim());
      current = "";
      continue;
    }
    current += ch;
  }
  result.push(current.trim());
  return result;
}

function componentReference(page: string, english: boolean) {
  const locale = english ? "en-US" : "zh-CN";
  return apiDocs[`../src/${page}/docs/api.${locale}.md`];
}

export function hasComponentApi(page: string, english: boolean) {
  return !!componentReference(page, english);
}

export function ComponentApi({page, english, reference = componentReference(page, english)}: {
  page: string;
  english: boolean;
  reference?: string;
}) {
  if (!reference) return null;

  const blocks = reference.trim().split(/\n{2,}/).map(rawBlock => rawBlock.trim()).filter(Boolean);
  const primaryHeadingIndex = blocks.findIndex(block => block.startsWith("## "));
  return <section className="component-api" id={page + "-api"} aria-labelledby={page + "-api-heading"}>
    {blocks.map((block, blockIndex) => {
      if (block.startsWith("## ")) {
        const id = blockIndex === primaryHeadingIndex ? page + "-api-heading" : undefined;
        return <h2 id={id} key={`h2-${blockIndex}`} className="ds-md-heading ds-md-h2">{apiText(block.slice(3).trim())}</h2>;
      }
      if (block.startsWith("### ")) return <h3 key={`h3-${blockIndex}`} className="ds-md-heading ds-md-h3">{apiText(block.slice(4).trim())}</h3>;
      if (block.startsWith("#### ")) return <h4 key={`h4-${blockIndex}`} className="ds-md-heading ds-md-h4">{apiText(block.slice(5).trim())}</h4>;
      if (block.startsWith("```")) {
        const lines = block.split("\n");
        const code = lines.slice(1, lines[lines.length - 1]?.trim() === "```" ? -1 : undefined).join("\n");
        return <pre key={`pre-${blockIndex}`} className="ds-md-pre" dir="ltr"><code>{code}</code></pre>;
      }
      const lines = block.split("\n");
      if (!block.startsWith("|") && lines.every(line => /^[-*]\s+/.test(line.trim()))) {
        return <ul key={`ul-${blockIndex}`}>
          {lines.map((line, itemIndex) => <li key={itemIndex}>{apiText(line.trim().replace(/^[-*]\s+/, ""))}</li>)}
        </ul>;
      }
      if (!block.startsWith("|")) return <p key={`p-${blockIndex}`}>{apiText(block)}</p>;

      const [columns, , ...rows] = lines;
      const headerCells = cells(columns);
      return <div className="component-api-table" key={`tbl-${blockIndex}`}>
        <table className="ds-md-table">
          <thead><tr>{headerCells.map((column, colIdx) => <th key={`${colIdx}-${column}`} scope="col">{apiText(column)}</th>)}</tr></thead>
          <tbody>{rows.filter(r => r.trim().startsWith("|")).map((row, rowIndex) => {
            const [prop = "", ...rest] = cells(row);
            return <tr key={`${rowIndex}-${prop}`}>
              <th scope="row">{apiText(prop)}</th>
              {headerCells.slice(1).map((_, colIdx) => <td key={colIdx}>{apiText(rest[colIdx] ?? "")}</td>)}
            </tr>;
          })}</tbody>
        </table>
      </div>;
    })}
  </section>;
}
