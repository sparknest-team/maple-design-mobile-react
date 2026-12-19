# ActionSheet 动作面板

使用 `ActionSheet` 声明面板，或通过 `showActionSheet(options)` 由服务创建。服务挂载到 `document.body`。声明式组件遵循所在应用的配置及自身的 `popupContainer`。

## 开合与关闭守卫

使用 `open` 和 `onOpenChange` 控制开合，或用 `defaultOpen` 初始化非受控面板。选项使用原生按钮，禁用选项不可选择。设置 `closeOnClickAction={false}` 可让面板在选择后保持打开。使用 `title` 提供对话框的可访问名称，也可显式设置 `aria-label` 或 `aria-labelledby`。

`beforeClose({ reason }, done, { signal, event })` 可返回布尔值、返回 Promise 或通过 `done` 完成。拒绝关闭时保留面板。守卫抛错或 Promise 拒绝时触发 `onCloseError(error, reason)`。设置 `swipeToClose` 可从标题向下拖动关闭，`swipeThreshold` 默认为 40 CSS 像素。

## 服务返回结果

服务 Promise 返回第一个选中的操作，或在关闭时返回 `"close"`。选择和关闭各自结算。选择已返回时，关闭守卫仍可让面板保持打开。调用 `showActionSheet.close()` 可通过守卫请求关闭当前服务。新服务会替换当前面板。使用 `showActionSheet.setDefaultOptions()` 和 `showActionSheet.resetDefaultOptions()` 设置或重置默认配置。

```ts
import { ActionSheet, showActionSheet, type ActionSheetProps, type ActionSheetOptions, type ActionSheetItem } from "@maple-design/ui-react/action-sheet";
```
