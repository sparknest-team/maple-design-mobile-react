指针悬停在绑定元素上时进行样式绑定，也可以通过函数获得当前悬停的状态，支持在桌面端或移动端中选择性启用。

## 基础示例

### 样式绑定

指针悬停在绑定元素上时进行样式绑定，离开元素时取消样式绑定。

对象样式只覆盖传入的属性，离开或停用时恢复这些属性原有的内联值和 `!important` 优先级；动态切换 `desktop` / `mobile` 参数会清理旧监听。

`HoverOverlay` 的透明度过渡遵循 `prefers-reduced-motion: reduce`，减少动态效果时关闭过渡。

<demo src="../example/demos/HoverStyleBinding.zh-CN.tsx"></demo>

## 交互与控制

### 函数绑定

指针悬停和离开时会触发函数，并携带当前的悬停状态。

<demo src="../example/demos/HoverFunctionBinding.zh-CN.tsx"></demo>

### 针对不同设备选择性启用

考虑到不同平台 `hover` 效果的差异性，可通过 `device` 属性将悬停反馈限制在特定平台。

只在桌面端启用：

```tsx
<MpHover device="desktop" value={{ color: "#fff" }}>
  {(ref) => <MpPaper ref={ref}>HOVER</MpPaper>}
</MpHover>
```

只在移动端启用：

```tsx
<MpHover device="mobile" value={{ color: "#fff" }}>
  {(ref) => <MpPaper ref={ref}>HOVER</MpPaper>}
</MpHover>
```
