# LLM 文档

Maple Design Mobile React 提供面向大语言模型（LLM）的纯文本与 Markdown 文档，包含快速开始、组件 API、11 类移动端业务场景与独立可运行的 React TSX 示例源码。将在线地址交给 AI 编码助手，即可在编写代码前查阅相关文档。

## 在线文档

无需下载，支持读取网页的 AI 助手可以直接访问以下地址。**推荐从文档索引开始，按需读取相关组件与移动业务场景。**

| 文档 | 在线地址 | 适用场景 |
| --- | --- | --- |
| 文档索引 | [https://maple.show/react/llms.txt](https://maple.show/react/llms.txt) | 查找指南、组件和移动业务场景的单页 Markdown，推荐优先使用 |
| 完整文档 | [https://maple.show/react/llms-full.txt](https://maple.show/react/llms-full.txt) | 一次读取全部文档与 React TSX 示例，适合上下文容量充足的工具 |

当前站点构建（`{package}@{version}`）同步生成了本地索引：[打开文本索引](asset:llms.zh-CN.txt) · [打开完整文档](asset:llms-full.zh-CN.txt) · [打开当前版本索引](asset:reference/{version}/zh-CN/index.md)。

## 在 AI 助手中使用

### 直接提供文档地址

复制下面的提示词，在末尾补充你的需求：

```text
请使用 Maple Design Mobile React（@maple-design/ui-react）和 React 实现我的移动端需求。
先读取官方文档索引：https://maple.show/react/llms.txt
再根据任务读取快速开始、对应移动业务场景和相关组件的单页文档，核对安装、引入与样式配置。
严格按照文档中的 Props、事件回调、类型定义和 TSX 示例编写代码。
如果文档没有说明某个 API，请明确指出，不要猜测。

我的需求：
```

### 添加为项目参考资料

如果你的编码助手支持配置文档来源，可以添加上面的在线索引地址，并在项目说明中注明：使用 `@maple-design/ui-react` 时先查阅官方文档。支持远程 MCP 的客户端也可以直接[接入 Maple React MCP](doc:guide/mcp)。

如果工具无法访问网页，可打开在线文件，将所需内容保存为 `.txt` 或 `.md` 后作为附件提供。全文文件较大，可能超过工具的读取限制；通常读取索引和任务相关的单页文档即可。

## 按语言选择

| 语言 | 文档索引 | 完整文档 |
| --- | --- | --- |
| 中文 | [https://maple.show/react/llms.zh-CN.txt](https://maple.show/react/llms.zh-CN.txt) | [https://maple.show/react/llms-full.zh-CN.txt](https://maple.show/react/llms-full.zh-CN.txt) |
| English | [https://maple.show/react/llms.en-US.txt](https://maple.show/react/llms.en-US.txt) | [https://maple.show/react/llms-full.en-US.txt](https://maple.show/react/llms-full.en-US.txt) |

各语言文件收录对应语言的组件 API、移动端业务场景指南与独立 TSX 示例。

## 内容与更新

文本与版本快照从组件文档、移动业务场景指南与 TSX 示例自动生成，保留 API 表格，并将示例中的自动导入转换为显式 `@maple-design/ui-react` 导入。每次构建文档站点时重新生成并与站点一起发布；使用时请核对文档与项目中安装的组件库版本。
