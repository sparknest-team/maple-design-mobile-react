## 选择语言

### 为 React 子树设置语言

从 `@maple-design/ui-react/locale` 导入 `enUS` 和 `zhCN`。将当前语言交给 `LocaleProvider.locale`，并通过 `messages` 提供按语言名称索引的语言包。缺少的文案先向上级 Provider 查找，再使用全局语言。下面的示例会更新提示框内置关闭按钮的无障碍名称。

### 设置浏览器端的全局默认语言

`@maple-design/ui-react/locale` 导出的 `Locale` 默认使用简体中文。客户端初始化或事件处理中，先调用 `Locale.add("en-US", Locale.enUS)` 注册英文，再调用 `Locale.use("en-US")`。可用 `Locale.merge` 浅合并已注册语言的消息并切换到该语言。

### 在服务器上渲染

为每个请求的 `LocaleProvider` 传入语言和对应语言包，用同一套设置渲染并水合页面。页面需要从右向左排版时，可设置 Provider 的 `dir`。加载同一模块的 React 根节点共享全局语言。
