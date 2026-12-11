# HighlighterProvider

传入实现 `codeToHtml(code, { lang, theme })` 的 `highlighter`，返回值可以是 HTML 字符串或 Promise。嵌套时使用最近一层提供器的完整配置，包括可选的 `theme`。高亮器由应用创建和释放。`tag` 可指定容器标签，默认是 `div`。

勾选复选框切换自定义异步转换器前缀，观察子组件自动重绘。 [在预览中运行基础示例](#components/highlighter-provider)
