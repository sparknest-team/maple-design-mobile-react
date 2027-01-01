自动播放的间隔是业务播放节奏（business-clock），不是 CSS 动效时长；默认关闭，启用 `true` 时默认 3000ms，数字／配置间隔、hover/focus/隐藏暂停规则保持。取消或重排使旧播放任务失效；当前回调消费一次后才调用导航。停用／卸载保留 `next`／`prev`／`to`、键盘和滚轮入口无效，不能翻页或拦截输入。激活建立新观察器／事件绑定，解绑前迟交付不得借新 active 状态重新排任务。

## 基础示例

### 基本使用

<demo src="../example/demos/BasicImages.zh-CN.tsx"></demo>

## 方向与布局

### 垂直轮播

<demo src="../example/demos/VerticalImages.zh-CN.tsx"></demo>

### 多图同屏

示例同时显示 2.5 项，可拖拽并切换“接受切换”和“循环”。当前索引显示父级接受的滑块索引（从 0 开始），请求索引记录切换请求，切换次数统计 `onChange` 通知。拒绝更新时，收到请求或 `onChange` 不表示受控值已更新；接受后可正反拖动，关闭循环后不会越过首尾边界。

<demo src="../example/demos/MultipleSlides.zh-CN.tsx"></demo>

### 居中当前滑块

<demo src="../example/demos/CenteredSlides.zh-CN.tsx"></demo>

### auto-sized

“反转顺序”以卡片宽度作为本示例的唯一 `key`，反转同一批卡片。当前索引按位置而非业务卡片身份解释：索引 1 从 220px 变成 180px，索引与 `onChange` 次数不变；向左拖到索引 2 后恢复顺序，当前位置对应 180px，向右拖回索引 1。重排本身不提交切换；任意插入排序、身份保持、持按中重排和物理触屏仍未覆盖。

活动第五项删除组合：选中新增第五项后关闭“增加末项”，父级当前索引仍为 4、切换次数不增加；显示层将越界索引限制到剩余第四项（索引 3）并居中。随后向左拖动才按四项循环到 0，回写受控值并增加一次 `onChange`。这里不自动修正父级受控值；业务若需要删除即重写索引，应自行更新 `value`。未覆盖任意重排或持按手势中删除。

“清空项目”临时移除所有卡片，空态导航禁用、拖动不发切换；解除后恢复此前配置的卡片，不自动切换。从初始索引 0 清空再恢复后，向右拖动可正常循环到末项。此流程未覆盖非零越界受控索引或清空途中仍按住指针。

从末项索引 3 清空再恢复时，父级当前索引保留原值、切换次数不增加；恢复后末项仍居中，随后向左拖动才循环到 0 并增加一次 `onChange`。空态不把受控父级值强制回写 0。此记录不覆盖活动末项删除、任意越界值或手势中清空。

“增加末项”追加 200px 第五项，不改变当前有效索引或增加 `onChange`；从首项向右拖到新增项，再向右拖回原末项后移除第五项，仍保持原末项和次数。此时向左拖可按恢复后的四项循环回首项。这里只覆盖移除非活动末项，未认证删除当前项、任意重排或手势途中增删。

先拖到末项，再开启“加宽卡片”（各项增加 80px）和“窄容器”（300px），当前受控值与 `onChange` 次数不因尺寸变化而增加；观察当前 340px 卡片重新居中，再向左拖动循环到首项。恢复开关后应继续居中。本段描述真实 `ResizeObserver` 响应已结束手势后的尺寸变化，不代表按住拖动期间改变尺寸。

示例中的项目宽度不同。拖动时当前项保持居中，首尾可以循环切换；当前索引显示已接受的滑块索引（从 0 开始），切换次数显示 `onChange` 通知次数。

<demo src="../example/demos/AutoWidthSlides.zh-CN.tsx"></demo>

## 切换控件与效果

### 切换箭头

通过 `showArrow` 控制切换箭头的显示时机，支持 `always`、`hover`、`never`。两端默认 `always`。

<demo src="../example/demos/NavigationArrows.zh-CN.tsx"></demo>

### 指示器样式与位置

所有指示器方案使用相同的三张本地幻灯片和当前页模型。点击任一方案的指示器或翻页箭头，其他方案同步切换。第一组比较 `dot`、`line`、`slider` 样式，第二组比较 `top`、`outer` 位置；窄屏下自动纵向排列。

<details>
<summary>配置说明与使用限制</summary>

#### 指示器类型

通过 `indicatorType` 设置指示器类型，支持 `dot`、`line`、`slider`。隐藏指示器请使用 `indicator={false}`。

</details>

<demo src="../example/demos/IndicatorComparison.zh-CN.tsx"></demo>

### 切换效果对比

在各预览中切换相邻项，比较淡入淡出、卡片与滑动效果；自动播放和输入方式不混入效果配置。

<details>
<summary>配置说明与使用限制</summary>

#### 淡入淡出效果

通过指示器按钮切换，非活动页透明且退出交互。各页重叠在同一网格位置，活动页占满视口宽度而不是分列。

#### 卡片效果

活动项恢复原始比例和不透明度，相邻项缩小、降低不透明度；上一页/下一页按钮支持原生键盘操作。

</details>

<demo src="../example/demos/EffectComparison.zh-CN.tsx"></demo>

### 自定义指示器

<demo src="../example/demos/PageIndicators.zh-CN.tsx"></demo>

## 播放与交互

### 禁止循环轮播

<demo src="../example/demos/NonLoopingImages.zh-CN.tsx"></demo>

### 开启自动播放

示例使用 2000ms 间隔，显示页码从 1 开始（API 索引从 0 开始）。开关支持停止与继续；焦点在轮播内部时自动暂停。

通过 `autoPlay` 开启自动播放。传入 `true` 使用默认间隔 3000ms；传入数字则作为间隔（毫秒）。

<demo src="../example/demos/PhotoAutoplay.zh-CN.tsx"></demo>

### 自动播放悬停暂停

<demo src="../example/demos/HoverPause.zh-CN.tsx"></demo>

### 悬停触发

<demo src="../example/demos/HoverImages.zh-CN.tsx"></demo>

### 鼠标滚轮控制

滚轮作用在轮播区域时切换页，不滚动外层页面；开启 `loop` 时从首项向前切换到末项。该能力不等同于触屏拖拽。

<demo src="../example/demos/WheelImages.zh-CN.tsx"></demo>

### 键盘控制

<demo src="../example/demos/KeyboardImages.zh-CN.tsx"></demo>

### 监听切换

<demo src="../example/demos/ImageChange.zh-CN.tsx"></demo>

### controlled

<demo src="../example/demos/ControlledPage.zh-CN.tsx"></demo>

### interactive-content

当前索引和变更次数展示受控模型。输入框内的方向键、Home/End 和鼠标拖选文字保留原生编辑，不切换轮播；拖动背景，或聚焦轮播容器后按方向键，才切换页面。返回原页面仍保留输入文字；示例不涉及外部保存或物理触屏文字选择。

<demo src="../example/demos/EditableSlides.zh-CN.tsx"></demo>

## 生命周期

### Scheduler lifecycle / 调度生命周期

变更内容、重新触发导航或卸载组件都会取消未完成的幻灯片位移。自动播放计时独立于 CSS 过渡。

<demo src="../example/demos/PlaybackLifecycle.zh-CN.tsx"></demo>

### 介绍

显示可以在屏幕上滚动和滑动的项目集合。两端均支持 `effect`、`centeredSlides`。
