# LLM documentation

Maple Design Mobile React provides plain text and Markdown documentation for large language models (LLMs), including quick start guides, component APIs, 11 mobile business scenarios and standalone React TSX examples. Give an AI coding assistant the online URLs so it can consult the documentation before writing code.

## Online documentation

Assistants that can read web pages can access these URLs directly. **Start with the index and read the component or mobile scenario pages relevant to your task.**

| Document | Online URL | When to use |
| --- | --- | --- |
| Documentation index | [https://maple.show/react/llms.txt](https://maple.show/react/llms.txt) | Find guides, mobile business scenarios and individual component Markdown pages; recommended starting point |
| Full documentation | [https://maple.show/react/llms-full.txt](https://maple.show/react/llms-full.txt) | Read all documentation and standalone React TSX examples when the tool has enough context capacity |

This site build (`{package}@{version}`) also includes local snapshots: [Open the text index](asset:llms.en-US.txt) · [Open full documentation](asset:llms-full.en-US.txt) · [Open the index for this version](asset:reference/{version}/en-US/index.md).

## Use with an AI assistant

### Provide the documentation URL

Copy this prompt and add your requirements at the end:

```text
Use Maple Design Mobile React (@maple-design/ui-react) and React to implement my mobile requirements.
Read the official documentation index first: https://maple.show/react/llms.txt
Then read the quick start, relevant mobile business scenario and component pages. Check installation, imports and styles.
Use only the documented props, callbacks, TypeScript types and TSX examples.
If an API is not documented, say so instead of guessing.

My requirements:
```

### Add project reference material

If your coding assistant supports documentation sources, add the online index URL above. In your project instructions, ask it to consult the official documentation when using `@maple-design/ui-react`. Clients with remote MCP support can also [connect to Maple React MCP](doc:guide/mcp).

If the tool cannot access the web, save the files you need as `.txt` or `.md` and attach them to your task. The full document may exceed tool reading limits; prefer the index and individual pages for focused tasks.

## Choose a language

| Language | Documentation index | Full documentation |
| --- | --- | --- |
| Chinese (`zh-CN`) | [https://maple.show/react/llms.zh-CN.txt](https://maple.show/react/llms.zh-CN.txt) | [https://maple.show/react/llms-full.zh-CN.txt](https://maple.show/react/llms-full.zh-CN.txt) |
| English | [https://maple.show/react/llms.en-US.txt](https://maple.show/react/llms.en-US.txt) | [https://maple.show/react/llms-full.en-US.txt](https://maple.show/react/llms-full.en-US.txt) |

Language-specific files include authored component APIs, mobile business scenario guides and standalone TSX examples in that language.

## Content and updates

Plain-text indexes and versioned snapshots are generated from component documentation, mobile business scenario guides and TSX examples. API tables are retained and resolver auto-imports are expanded into explicit `@maple-design/ui-react` imports. Files are regenerated during each documentation site build and deployed with the site; check that the documentation matches your installed library version.
