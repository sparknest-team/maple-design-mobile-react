Paper 是承载内容的底层表面：背景、圆角、可选边框与阴影。不提供 variant、status、标题或内容结构，不添加默认内边距。需要完整卡片结构时使用 Card；只需要布局时使用 div 或 Space。

适用于自定义面板、表单分区、侧栏底板以及弹层内部表面。Paper 不负责弹层定位、焦点管理，也不会自动赋予按钮语义。交互内容请使用 Button 等语义组件。

## 基础示例

### basic usage

<demo src="../example/demos/PaperBasic.zh-CN.tsx"></demo>

## 内容与展示

### 边框与圆角对比

比较边框、完全圆角和指定半径；动态属性与点击波纹另行展示。

<demo src="../example/demos/PaperBorders.zh-CN.tsx"></demo>

## 自定义与插槽

### slot

<demo src="../example/demos/PaperSlot.zh-CN.tsx"></demo>

```tsx
<MpPaper bordered>基础边框</MpPaper>
<MpPaper bordered elevation={2} style={{ padding: 16 }}>边框与阴影独立</MpPaper>
<MpPaper width={120} height="4rem" radius={8} />
```

## 交互与控制

### 动态属性

边框与阴影独立；显式 radius 优先于 round。内部按钮提供键盘语义，父级统计 Paper click，不将表面容器伪装成按钮。

使用圆角和阴影调整表面外观，默认背景跟随主题。

<demo src="../example/demos/PaperLive.zh-CN.tsx"></demo>

### ripple

<demo src="../example/demos/PaperDemo.zh-CN.tsx"></demo>
