# MCP setup

Add a remote MCP server to your coding assistant with the URL `https://maple.show/react/mcp` and the **Streamable HTTP** transport. One endpoint serves component APIs, standalone React TSX examples and 11 mobile business scenarios in Chinese and English for available releases. You can also browse [LLM documentation](doc:guide/llms) and [mobile business scenarios](doc:practices).

## Configure your client

**Cursor** uses the project's `.cursor/mcp.json`:

```json
{
  "mcpServers": {
    "maple-react": { "url": "https://maple.show/react/mcp" }
  }
}
```

**VS Code** uses the project's `.vscode/mcp.json`:

```json
{
  "servers": {
    "maple-react": { "type": "http", "url": "https://maple.show/react/mcp" }
  }
}
```

Other remote MCP clients can use the same URL. Enable the server and call `list_versions` to see which releases are available.

## Query your project's version

Ask your assistant to read the exact installed version of `@maple-design/ui-react` from the consuming project or its lockfile. The remote server receives that value in the `version` argument. For example:

> Use Maple React MCP to read the English Select documentation for my installed version. Fetch the multiple-selection demo referenced on that page and return the standalone React TSX source and version.

## Find components and business examples

| Tool | Purpose |
| --- | --- |
| `list_versions` | List releases and locales synced to the website |
| `search_practices` | Find official mobile business practices by scenario or keyword; omit the query to list them |
| `get_practice` | Read the scenario guide and standalone React TSX example source |
| `search_components` | Find component ids by name or documentation keyword |
| `get_component` | Read the component Markdown, API tables and demo references |
| `get_demo` | Read the complete standalone React TSX source using the path from `get_component` |
| `generate_theme_from_seed` | Generate a contrast-safe W3C DTCG / OKLCH `StyleVars` theme object from brand and visual seeds |

Pass the same `version` and `locale` to all versioned lookup tools. The default locale is `zh-CN`; pass `en-US` for English. Results identify the snapshot version.

Practice tools return authored scenarios in the requested release and language. Pass `locale: "en-US"` for English mobile business scenario guides and TSX sources. See [AI quick start](doc:guide/ai) for repository instructions.

## Verify the connection and version

- **No tools or an HTML response**: Check that the client uses remote HTTP (Streamable HTTP) and connects to `https://maple.show/react/mcp`. A connected client lists the tools above.
- **Unavailable version**: Call `list_versions`. Only synced release snapshots can be queried; missing versions return an explicit error.
- **A recently edited demo still shows old code**: Remote queries read published snapshots. Query the new version once the release has been published and synced.
