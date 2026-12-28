import { useMemo, useState } from "react";
import * as icons from "@maple-design/icons-react";
import Message from "@maple-design/ui-react/message";
import "@maple-design/ui-react/message/style";

const { iconNames, ...glyphs } = icons;

const groups = [
  ["Directions", /(^|-)(arrow|caret|chevron|left|right|up|down|expand|shrink|swap|rotate|fullscreen|backward|forward)(-|$)/],
  ["Status and feedback", /(^|-)(alert|check|close|error|exclamation|info|question|success|warning|empty|stop)(-|$)/],
  ["Editing", /(^|-)(align|attachment|bold|brush|copy|delete|edit|eraser|filter|font|formula|italic|link|list|paste|quote|redo|scissor|sort|underline|undo|zoom)(-|$)/],
  ["Files", /(^|-)(archive|book|bookmark|drive|file|folder|save|storage)(-|$)/],
  ["Media", /(^|-)(camera|image|live|music|mute|pause|play|record|skip|sound|video|voice)(-|$)/],
  ["Communication", /(^|-)(email|message|notification|phone|send|share|subscribe|user|robot)(-|$)/],
  ["Brands", /(^|-)(alipay|bytedance|codepen|facebook|github|gitlab|google|lark|qq|tiktok|twitter|wechat|weibo|xigua)(-|$)/],
  ["Weather", /(^|-)(weather|sun|moon)(-|$)/],
  ["Commerce", /(^|-)(barcode|cart|gift|shopping|tag)(-|$)/],
  ["General", /.*/],
] as const;

export default function IconCatalog() {
  const [query, setQuery] = useState("");
  const keyword = query.trim().toLowerCase();

  const buckets = useMemo(() => {
    const map = new Map<string, string[]>();
    for (const name of iconNames) {
      if (keyword && !name.includes(keyword)) continue;
      const group = groups.find(([, pattern]) => pattern.test(name))![0];
      const names = map.get(group) ?? [];
      names.push(name);
      map.set(group, names);
    }
    return map;
  }, [keyword]);

  async function copy(symbol: string, name: string) {
    const snippet = `import { ${symbol} } from "@maple-design/icons-react/icon-${name}";\n\nexport default function Example() { return <${symbol} />; }`;
    try {
      await navigator.clipboard.writeText(snippet);
      Message.success(`Copied <M${symbol} />`);
    } catch {
      Message.error("Failed to copy. Check clipboard permission.");
    }
  }

  return (
    <div>
      <MpInput
        value={query}
        size="sm"
        variant="outline"
        placeholder="Search icons"
        aria-label="Search icons"
        clearable
        suffix={<MIconSearch style={{ marginLeft: 6 }} />}
        style={{ width: "auto", margin: "6px 8px 22px" }}
        onValueChange={value => setQuery(value ?? "")}
      />
      {!buckets.size && <p style={{ margin: "0 8px" }}>No matching icons.</p>}
      {groups.map(([group]) => {
        const names = buckets.get(group);
        if (!names?.length) return null;
        return (
          <section key={group} style={{ margin: "24px 8px 0" }}>
            <h3 style={{ margin: "0 0 12px", fontSize: 16 }}>
              {group}
              <small style={{ marginLeft: 6, color: "var(--mp-sys-color-content-tertiary)", fontWeight: "normal" }}>
                {names.length}
              </small>
            </h3>
            <div
              style={{
                width: "100%",
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 168px), 1fr))",
                gap: 16,
              }}
            >
              {[...names].sort().map(name => {
                const symbol = "Icon" + name.split("-").map(part => part[0].toUpperCase() + part.slice(1)).join("");
                const Glyph = glyphs[symbol as keyof typeof glyphs];
                return (
                  <MpButton
                    key={name}
                    variant="outline"
                    style={{
                      minHeight: 132,
                      height: "auto",
                      justifyContent: "center",
                      lineHeight: 1.5,
                      color: "var(--mp-sys-color-content-primary)",
                      background: "var(--mp-paper-background-color)",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      minWidth: 0,
                      padding: "20px 14px",
                      borderRadius: 8,
                    }}
                    onClick={() => void copy(symbol, name)}
                  >
                    <span style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                      <Glyph size={40} />
                      <span
                        style={{
                          width: "100%",
                          fontSize: 13,
                          textAlign: "center",
                          overflowWrap: "anywhere",
                          whiteSpace: "normal",
                          marginTop: 12,
                          lineHeight: 1.5,
                        }}
                      >
                        {name}
                      </span>
                    </span>
                  </MpButton>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}
