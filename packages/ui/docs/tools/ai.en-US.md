# AI quick start

Ask your coding assistant to look up the API for the Maple React version installed in your project and read a standalone React TSX example in your preferred language.

**For assistants with MCP support**, connect to the Maple website and call `list_versions` to see available releases. [Connect to Maple React MCP](doc:guide/mcp)

**For assistants with web access**, start with the site's documentation index and open component or mobile scenario Markdown pages as needed. [Use the LLM documentation index](doc:guide/llms)

Try this request:

> Check which version of `@maple-design/ui-react` this project has installed. Read its English Select documentation and basic example, then implement a clearable mobile device selector. Include the version you used.

## Find a best practice for a business page

Maple's business scenarios are its official mobile best practices, covering 6 core base patterns (mobile operations board, search list, resource cards, business detail, step form, and results & recovery) plus 5 field workflows (field incident dispatch, mobile approvals, depot asset handover, cluster policy tuning, and field shift execution). [Browse all 11 mobile business scenarios](doc:practices)

For a touch-first creation flow with draft recovery and weak-network retry, call `search_practices` with a workflow keyword or the id `form`, then call `get_practice` for that id ([view Mobile Step Form](doc:practices/form)). Read the scenario guide and standalone React TSX source, and integrate them with your project's routing and data layer. For post-submission receipts or detail views, retrieve `result` or `detail` from the same release.

Pass `locale: "en-US"` for English guides and TSX examples. Each standalone example includes explicit `@maple-design/ui-react` imports ready to copy into a consuming project.

### Instructions for a project's AGENTS.md

For assistants that read repository instructions, copy this section into the consuming project's `AGENTS.md`:

```markdown
## Maple React

- Resolve the installed @maple-design/ui-react version from the project or lockfile. Pass that exact version and the requested locale to Maple React MCP.
- For mobile business pages, call search_practices with a scenario or workflow keyword, then get_practice to read its intended use, touch workflow and standalone React TSX source. Follow linked scenarios for multi-page flows.
- For individual APIs use get_component to verify props, callbacks and TypeScript types, then get_demo to read the referenced TSX example.
- Name the scenario and version used, identify project-specific adaptations, and verify normal, empty, weak-network failure and recovery states. Report missing versions or languages explicitly instead of guessing APIs.
```

## Maintain official examples

Use a component example to explain a specific prop, callback or touch interaction. Use a business practice to explain the user's mobile task, recommended component composition and integration points for state, routing and services. If multiple implementations fit a workflow, explain when to choose each in the scenario guide. Each release build generates versioned Markdown indexes and standalone React TSX snapshots for both LLM indexing and MCP queries.
