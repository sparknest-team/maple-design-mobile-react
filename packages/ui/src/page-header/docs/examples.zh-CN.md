返回按钮只派发 `onBack` 事件，不自动调用路由或浏览器历史。示例通过 Message 显示通知；真实返回目的地由调用方处理。原生按钮支持点击、Enter 和空格。

展示当前页面的标题、上下文和相关操作。组件不负责固定定位、安全区或背景皮肤，这些能力可通过业务层的 `className` / `style` 实现。

## 基础示例

### 基础用法

使用 Card 和 Space 组合返回、主标题、副标题及操作区。点击返回、关注或创建任务，查看消息反馈；通过 `showBack` 在标题左侧显示返回箭头，并将主要操作放在底部。

返回按钮可用鼠标或键盘操作。

<demo src="../example/demos/PageHeaderDemo.zh-CN.tsx"></demo>

## 内容与展示

### 面包屑与透明表面

比较面包屑导航和透明背景下的标题层级；完整业务内容另见独立案例。

<details>
<summary>配置说明与使用限制</summary>

#### 页头上方内容

通过 `header` 属性展示面包屑；使用 Card 承载内容，Space 将标题和副标题纵向排列。

#### 透明底色

页头默认透明。使用 Card 的 `tonal` 变体提供底色，展示页头自然融入外层表面，无需自定义背景样式。

</details>

<demo src="../example/demos/PageHeaderSurface.zh-CN.tsx"></demo>

### 完整结构

使用 Card、Space、Cell、Grid、Statistic 和 Divider 组合完整页头，无需自定义样式。与 PC 示例展示相同的项目资料、统计和操作；返回箭头与标题处于同一行，面包屑独立放在 `header` 属性，标题和资料纵向排列，将“创建任务”放在底部。

继承最近的 `dir="ltr|rtl"`，支持运行时切换与局部覆盖。返回按钮位于阅读起点，默认返回图形在 RTL 下指向右侧。标题、副标题与扩展区沿阅读顺序排列；自定义返回节点不自动镜像。

<demo src="../example/demos/PageHeaderComplete.zh-CN.tsx"></demo>
