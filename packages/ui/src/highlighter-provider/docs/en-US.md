# HighlighterProvider

Pass a `highlighter` implementing `codeToHtml(code, { lang, theme })`. It can return an HTML string or a promise. The nearest provider supplies the entire configuration, including its optional `theme`. The application owns and disposes the highlighter. Use `tag` to choose the wrapper element. It defaults to `div`.

Toggle the checkbox to switch to a custom asynchronous converter prefix and observe the child code block re-render. [Run the basic example in the preview](#components/highlighter-provider)
