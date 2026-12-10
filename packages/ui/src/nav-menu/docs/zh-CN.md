# NavMenu 横向筛选菜单

[API 参考](./api.zh-CN.md)

从 `@maple-design/ui-react/nav-menu` 导入 NavMenu，从 `@maple-design/ui-react/nav-menu/style` 导入样式。每个 `NavMenu.Item` 表示一个筛选入口，也可以单独导入 `NavMenuItem`。

用入口的 `options` 提供选项。普通选项的 `key` 是唯一的字符串或数字，`label` 用于显示，`children` 给出子选项。选择叶子后，入口显示选中项的名称。`fieldNames` 可以映射业务字段。用 `value` 和 `onChange` 控制选中值，用 `open` 和 `onOpenChange` 控制展开状态。

具名入口在选中后通知根菜单的 `onActiveItemChange`。切换打开的面板会保留原来的业务选择。根菜单支持 `activeItem`、`defaultActiveItem` 和实例方法 `setActiveItem`、`close`、`resize`。入口实例提供 `select`、`close` 和 `setOpen`。

左右方向键在可用入口间移动，向下键打开选项。选项支持方向键、Home 和 End。Escape 关闭面板。设置 `hideOnSelect={false}` 可在选择后保留面板；`renderContent` 接收当前值、选中选项和选择、关闭方法。

## 首次展开与服务端渲染

同组有多个入口设置 `defaultOpen` 时，首次渲染会展开第一个可用且有面板内容的入口。之后新增的默认展开入口可以接替当前面板。需要在服务端 HTML 中直接输出展开内容时，设置 `popupContainer={false}`。客户端水合会保留该内联面板中的输入元素、草稿和焦点。使用外部挂载容器时，客户端建立面板后再关联触发按钮的 `aria-controls`。

`unmountOnClose` 会在关闭过渡结束后卸载面板。过渡期间重新打开可保留原有输入草稿。受控入口的 `onOpenChange(false)` 会请求关闭，调用方更新 `open` 后面板才收起。

用 `renderIcon` 自定义入口图标。选项的 `renderOptionLabel`、`renderOptionIcon` 和 `renderOptionExtra` 接收原始 `option`、层级 `level`、选中状态 `active` 和展开状态 `expanded`。展开的父选项和选中的叶子可以分别设置样式。

同一 NavMenu 内，每个具名入口的 `name` 必须唯一。数字 `0`、字符串 `"0"` 和空字符串是三个不同的名称；多个未设置名称的入口可以并存。可以在一次状态更新中互换两个入口的名称。

## 完整示例

- [订单筛选](../example/demos/NavMenuDemo.zh-CN.tsx)
