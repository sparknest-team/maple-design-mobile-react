两端统一 API、交互与演示，支持按容器宽度自适应布局。

## 基础示例

### 基础与双向绑定

<demo src="../example/demos/PaginationDemo.zh-CN.tsx"></demo>

## 外观与状态

### 五档尺寸与阴影

<demo src="../example/demos/Sizes.zh-CN.tsx"></demo>

### 禁用与单页隐藏

<demo src="../example/demos/Disabled.zh-CN.tsx"></demo>

## 分页模式与信息

### 简洁模式

简洁模式直接用当前页输入框跳页。自定义页码、省略号和跳页框前后缀插槽用于完整模式。

<demo src="../example/demos/Simple.zh-CN.tsx"></demo>

### 更多页码与省略跳转

<demo src="../example/demos/PageWindow.zh-CN.tsx"></demo>

### 总数、每页条数与跳页

输入页码后按 Enter 或移出焦点即可跳页。超出范围的整数取最近的有效页码，其他无效输入恢复为当前页。页码按钮可用 Tab、Enter、Space 操作，当前页带有 `aria-current="page"`。

比较三种分页附加能力。更改页码或每页条数时观察对应输出，数据总数与自动修正另行说明。

通过 `pageSizeProps.placement` 设置条数选择器的弹出方向，默认 `bottom-start`；空间不足时自动调整。这项配置不改变分页器自身的布局。

<demo src="../example/demos/AuxiliaryControls.zh-CN.tsx"></demo>

## 条数、跳转与按钮

### 自定义分页按钮与样式

<demo src="../example/demos/CustomButtons.zh-CN.tsx"></demo>

## 响应式与数据变化

### 容器宽度与窄屏布局

容器宽度达到 compactBreakpoint 或更窄时，页码收起，仍可选择每页条数。设置 `responsive={false}` 可保留完整页码。

继承最近的 `dir="ltr|rtl"`，支持运行时切换与局部覆盖。页码与上一页/下一页含义保持不变，默认前后图形跟随阅读方向。输入页码、禁用边界和选择不因方向切换而改变；自定义图形渲染属性由业务决定方向。

<demo src="../example/demos/Responsive.zh-CN.tsx"></demo>

### 数据变化与自动调整

`autoAdjust` 尽量保留原页面首条数据的位置。总数变为零时回到第一页；受控模式下由父组件接收页码更新。

<demo src="../example/demos/DataChanges.zh-CN.tsx"></demo>

### 完整功能交互

<demo src="../example/demos/FullFeatures.zh-CN.tsx"></demo>
