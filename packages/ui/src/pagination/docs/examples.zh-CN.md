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

简洁和窄屏模式使用当前页输入框跳页。自定义页码、省略按钮与跳页前后缀应用在完整模式。

<demo src="../example/demos/Simple.zh-CN.tsx"></demo>

### 更多页码与省略跳转

使用 Tab 聚焦页码或省略按钮，再按 Enter 或空格。当前页通过 aria-current 标明，省略按钮可以跨页跳转。

<demo src="../example/demos/PageWindow.zh-CN.tsx"></demo>

### 总数、每页条数与跳页

按 Enter 或移开焦点确认跳页。超出范围的整数会跳到最近的有效页，无效输入恢复为当前页。

<demo src="../example/demos/AuxiliaryControls.zh-CN.tsx"></demo>

## 条数、跳转与按钮

### 自定义分页按钮与样式

<demo src="../example/demos/CustomButtons.zh-CN.tsx"></demo>

## 响应式与数据变化

### 容器宽度与窄屏布局

缩窄容器以观察页码收起，每页条数仍可选择。关闭响应式布局会保留完整页码列表。

<demo src="../example/demos/Responsive.zh-CN.tsx"></demo>

### 数据变化与自动调整

从第 18 页开始，将总数减少至 25 后重置。关闭自动调整并重复操作，比较两次的当前页码。

<demo src="../example/demos/DataChanges.zh-CN.tsx"></demo>

### 完整功能交互

<demo src="../example/demos/FullFeatures.zh-CN.tsx"></demo>

### 跨布局保留未提交的页码

输入 08，先点击「展开分页」再点「收窄分页」。跳页框会恢复 08，此时当前页仍是 4。聚焦输入框后按 Enter 即可跳到第 8 页。

<demo src="../example/demos/JumperDraft.zh-CN.tsx"></demo>
