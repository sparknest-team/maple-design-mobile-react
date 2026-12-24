`draggable` 开启时，标题中的输入框、文本域、按钮、带 `href` 的链接和可编辑内容保留原生指针行为，不启动拖动；普通标题区域仍可拖动。非居中模式支持数字 `top={0}`，与字符串 `'0px'` 一样表示距顶部零像素。

### 介绍

弹出对话框承载确认、提示和自定义交互。组件式 `<MpDialog>` 与函数式 `Dialog.*` 共享同一套配置；函数式调用统一使用显式方法，不支持 `Dialog(...)`。

## 基础示例

### 基本使用

<demo src="../example/demos/DialogDemo.zh-CN.tsx"></demo>

## 调用方式与内容

### function call

<demo src="../example/demos/Service.zh-CN.tsx"></demo>

### alert dialog

<demo src="../example/demos/Alert.zh-CN.tsx"></demo>

### confirm box

<demo src="../example/demos/Confirm.zh-CN.tsx"></demo>

### type icon

<demo src="../example/demos/Messages.zh-CN.tsx"></demo>

### form dialog

<demo src="../example/demos/Form.zh-CN.tsx"></demo>

### 弹窗尺寸与长内容

分别打开弹窗，比较宽度、全屏或长内容的可视范围；关闭当前弹窗后再打开另一种布局。

#### long content

左侧示例章节与右侧手机预览按相同顺序排列。

### 基本用法

组件式 Dialog 默认显示右上角关闭按钮。

```tsx
const [open, setOpen] = useState(false);

return (
  <>
    <MpButton status="warning" block onClick={() => setOpen(true)}>组件调用</MpButton>
    <MpDialog open={open} onOpenChange={setOpen} title="标题" message="对话框内容" />
  </>
);
```

### 异步关闭

`beforeClose({ action }, done, context)` 可返回 boolean/Promise，或调用 `done()` 决定关闭。函数式返回值同时是 Promise，并提供 `close()`、`update()`。

```ts
const instance = Dialog.open({
  message: "正在提交",
  // 函数式调用默认 simple: true、closable: false
  beforeClose({ action }, done) {
    if (action !== "confirm") return done();
    submit().then(() => done());
  },
});

instance.update({ message: "提交完成" });
const action = await instance; // 'confirm' | 'cancel' | 'close'
```

组件式调用同样支持 `beforeClose` 和按钮 loading。

```tsx
<MpDialog open={open} onOpenChange={setOpen} title="标题" message="对话框内容" beforeClose={beforeClose} />
```

### 函数调用

```ts
Dialog.open("对话框内容");
const instance = Dialog.open({ title: "标题", message: "对话框内容" });
instance.update({ title: "更新后的标题" });

const action = await Dialog.open("对话框内容");
Dialog.open({ message: "对话框内容", confirmButton: false, cancelButton: false });
```

### Alert 对话框

```ts
Dialog.alert({ title: "提示", message: "对话框内容", status: "info" });
```

### 确认框

```ts
await Dialog.confirm({ title: "确认操作", message: "确定要继续吗？" });
await Dialog.confirm({
  title: "危险操作",
  message: "删除后无法恢复，确定继续吗？",
  confirmButtonProps: { variant: "default", status: "danger" },
});
```

组件式确认框使用相同的 `status="warning"`。

### 消息提示

```ts
Dialog.info({ title: "信息提示", message: "普通信息" });
Dialog.success({ title: "成功提示", message: "操作成功" });
Dialog.warning({ title: "警告提示", message: "请确认后继续" });
Dialog.error({ title: "错误提示", message: "操作失败" });
```

### 对话框表单

复杂表单使用组件式 Dialog，并在 `beforeClose` 中完成校验。

```tsx
<MpDialog open={open} onOpenChange={setOpen} title="对话框表单" beforeClose={beforeClose}>
  <MpForm ref={formRef} model={formData}>...</MpForm>
</MpDialog>
```

### 自定义底部

```tsx
<MpDialog
  open={open}
  onOpenChange={setOpen}
  footer={({ close, cancel, confirm }) => (
    <>
      <MpButton variant="text" onClick={() => close()}>关闭</MpButton>
      <MpButton variant="text" onClick={() => cancel()}>取消</MpButton>
      <MpButton status="primary" onClick={() => confirm()}>确认</MpButton>
    </>
  )}
/>
```

### 定制按钮文字

确认按钮默认使用 Button 的 `primary` 状态和 `default` 实心变体，取消按钮使用 `default` 状态和 `outline` 描边变体；可通过 `confirmButtonProps` / `cancelButtonProps` 覆盖 `status`、`variant`。

```tsx
<MpDialog open={open} onOpenChange={setOpen} confirmButtonText="继续" cancelButtonText="退出" />
```

### 布局

依次展示自定义宽度、简洁模式、可拖动和全屏模式。

```tsx
<MpDialog open={open} onOpenChange={setOpen} width={320} />
<MpDialog open={simpleOpen} onOpenChange={setSimpleOpen} simple />
<MpDialog open={draggableOpen} onOpenChange={setDraggableOpen} draggable />
<MpDialog open={fullscreenOpen} onOpenChange={setFullscreenOpen} fullscreen />
```

### 高级属性

依次展示隐藏 Footer、隐藏标题、自定义内容区和关闭后卸载。

```tsx
<MpDialog open={open} onOpenChange={setOpen} footer={false} />
<MpDialog open={hideTitleOpen} onOpenChange={setHideTitleOpen} hideTitle aria-label="标题" />
<MpDialog open={customBodyOpen} onOpenChange={setCustomBodyOpen} bodyClass="custom-body" bodyStyle={{ padding: 0 }} />
<MpDialog open={unmountOpen} onOpenChange={setUnmountOpen} unmountOnClose />
```

### 函数调用的挂载目标

函数调用保留显式配置或 `setDefaultOptions` 中的 `popupContainer`，复用组件的选择器/HTMLElement 解析；缺失或非法选择器按组件规则回退 `body`。默认挂载 `body`，`false` 则在服务自己创建的 `body` 宿主内原地渲染。`handle.update({ popupContainer })` 迁移同一个对话框，保留内容状态和应用上下文；关闭后清理目标中的内容及服务宿主，不等待普通通知回调。自定义容器控制 DOM 挂载位置，视觉布局仍遵守 Dialog 定位和容纳块规则。

<demo src="../example/demos/DialogServiceContainer.zh-CN.tsx"></demo>

## 尺寸与布局

### 长内容

```tsx
<MpDialog open={open} onOpenChange={setOpen} bodyStyle={{ maxHeight: "50vh", overflowY: "auto" }}>
  {Array.from({ length: 12 }, (_, index) => (
    <p key={index}>{index + 1}. 可滚动的长内容</p>
  ))}
</MpDialog>
```

<demo src="../example/demos/SizeComparison.zh-CN.tsx"></demo>

## 交互与定制

### 拖动会话

标题拖动只由发起手势的主指针控制。停用 `draggable`、关闭、进入全屏、丢失指针捕获或所属窗口失焦、停用以及卸载都会结束当前手势并释放监听和捕获。重新启用后需发起新手势，不会接续旧指针；停用保留当前偏移，全屏和原有关闭结束后的重置恢复默认位置。监听归属标题元素所在文档。

继承最近的 `dir="ltr|rtl"`，支持运行时切换与局部覆盖。内容、标题与动作间距使用逻辑起止位置；外部弹层继承来源方向。关闭、确认、取消和未提交状态不因方向切换改变。

<demo src="../example/demos/Draggable.zh-CN.tsx"></demo>

### custom footer

<demo src="../example/demos/Footer.zh-CN.tsx"></demo>

### 上下分割线

打开面板后，分别切换两个开关，对比上、下分割线。初始均关闭。

<demo src="../example/demos/Dividers.zh-CN.tsx"></demo>

### custom button text

<demo src="../example/demos/Labels.zh-CN.tsx"></demo>

### 高级用法

<demo src="../example/demos/Advanced.zh-CN.tsx"></demo>

## 异步与关闭控制

### async close

<demo src="../example/demos/AsyncClose.zh-CN.tsx"></demo>

### 关闭守卫

`beforeClose({ action }, done, context)` 用于拦截关闭操作。

只记录日志的同步钩子应显式 `return true`；同步 `undefined` 表示仍在等待回调。注意：以前返回 `Promise<void>` 却不调用 `done` 的异步钩子，现在会在 Promise 完成后放行。

`beforeClose` 等待期间显示加载反馈并标记 `aria-busy`；拒绝或失败后恢复，重复提交不再启动同一操作。普通事件返回的 Promise 不参与加载。

函数调用的通知回调不控制任务完成。服务的选择或关闭结果独立于回调异常结算，关闭完成时仍会清理所属宿主。异常继续传递；回调返回 Promise 不控制 loading 或关闭。

<demo src="../example/demos/DialogGuardProtocol.zh-CN.tsx"></demo>

Promise 与 `done` 共用一次完成状态：`false` / `done(false)` 阻止，`true` / `done()` 允许；`Promise<void>` 正常完成允许。重复完成只生效一次，异常触发 `onGuardError`，取消或卸载后迟到结果无效。此类关闭/确认回调同步返回 `void` 时保留原回调协议，等待 `done`。

守卫统一使用 `(payload, done, context)`：关闭 payload 为 `{ action }`，切换和提交为 `{ value, previousValue }`，Popup 为 `{ reason }`。`context` 提供 `signal` 和可选原始 `event`。返回 boolean/Promise，或调用 `done()` / `done(false)`；同步 `void` 等待 `done`，`Promise<void>` 放行。首次完成生效。等待期间自动管理 loading/disabled，取消后旧结果失效，不暴露内部按钮 refs。
