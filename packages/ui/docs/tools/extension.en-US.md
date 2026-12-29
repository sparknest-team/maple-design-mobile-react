# VSCode Extension

The workspace ships a first-party **Maple React** VS Code extension (`maple-vscode-extension-react` in `packages/vscode-extension`) tailored for TSX and JSX projects, providing component tag completion, export path hover cards, and one-click Playground previews.

## Features

- **TSX / JSX component completion**: Typing `<` inside `.tsx` and `.jsx` files suggests all `@maple-design/ui-react` components alongside their `Mp`-prefixed aliases and public subpaths.
- **Hover export cards**: Hover over any Maple component name to inspect its exported symbol and canonical subpath (for example `Button · @maple-design/ui-react/button`).
- **Documentation & Playground commands**: Open the documentation site or Playground from the Command Palette, or highlight any TSX snippet and send it straight to the Playground from the editor context menu.

## Local build and installation

Build the completion catalog from the workspace root:

```sh
pnpm --filter maple-vscode-extension-react build
```

Once `packages/vscode-extension/catalog.json` is generated, open `packages/vscode-extension` in a VS Code **Extension Development Host** or package it as a `.vsix` archive for local installation.

## Commands and settings

### Command Palette & context menu

| Command ID | Title | Description |
| --- | --- | --- |
| `maple-react.openDocumentation` | `Maple React: Open documentation` | Opens the configured Maple React documentation URL in your browser |
| `maple-react.openPlayground` | `Maple React: Open playground` | Opens the Maple React Playground |
| `maple-react.openSelection` | `Maple React: Open selection in playground` | Sends the active editor selection directly to the Playground (available in the right-click editor menu when text is selected) |

### VS Code settings

Customize documentation and local or hosted Playground URLs in `settings.json`:

```json
{
  "maple-react.documentationUrl": "https://maple.show/react/",
  "maple-react.playgroundUrl": "http://127.0.0.1:5173/"
}
```

For AI coding assistants (Cursor, Claude Code, VS Code Copilot, Windsurf), pair the editor extension with [MCP setup](doc:guide/mcp) and [Skills and team rules](doc:guide/skills) for live component API and standalone TSX example lookup.
