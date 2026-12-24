弹出一个动作面板提供用户选择选项的能力。
`ActionSheet` 提供函数式和组件式调用。函数服务挂载到 `document.body`；组件遵循所在应用上下文和 `popupContainer`。
函数返回一个 `Promise`，选择时返回当前选择的 `action`，点击背景层关闭返回 `'close'`。

## 基础示例

### 函数调用

<demo src="../example/demos/ActionSheetService.zh-CN.tsx"></demo>

## 声明式与状态控制

### 组件调用

选择动作时，`closeOnClickAction` 会请求通过 `onOpenChange` 更新 `open`；受控父组件保持 `open={true}` 时面板保持打开。未传 `open` 时使用 `defaultOpen` 初始化内部状态。

默认动作使用原生按钮，禁用动作不可聚焦或选择。`title` 为对话框提供名称；显式 `aria-label` 或 `aria-labelledby` 可覆盖。可见的取消按钮通过关闭守卫请求关闭。

<demo src="../example/demos/ActionSheetExamples.zh-CN.tsx"></demo>
