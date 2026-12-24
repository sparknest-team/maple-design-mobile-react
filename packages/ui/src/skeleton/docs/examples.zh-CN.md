显示一些带过渡效果的占位元素，优化加载过程。

## 基础示例

### 基本使用

<demo src="../example/demos/SkeletonBasic.zh-CN.tsx"></demo>

## 内容与展示

### 骨架内容形态对比

比较标题/文本行与头像/卡片形态，按最终内容轮廓选择占位布局；动画和全屏加载另行展示。

<demo src="../example/demos/SkeletonShapes.zh-CN.tsx"></demo>

### 动画

内置动效遵循 `prefers-reduced-motion: reduce`：保留内容与状态反馈，关闭装饰性动画。自定义动画需由调用方适配该偏好。

内置 Skeleton 占位及独立 Line、Shape 为装饰内容，默认 `aria-hidden="true"`；根节点通过 `aria-busy` 表示等待。自定义 `template` 和加载结束后的业务内容保持可访问，可按需提供业务状态文案。

<demo src="../example/demos/SkeletonAnimation.zh-CN.tsx"></demo>

### 全屏模式

点击后展示两秒再恢复，这是示例中的定时逻辑；组件本身不请求数据，也不会自动结束加载。实际业务应由请求结果控制 `loading`。

<demo src="../example/demos/SkeletonFullscreen.zh-CN.tsx"></demo>

## 自定义与插槽

### 自定义模板

<demo src="../example/demos/SkeletonDemo.zh-CN.tsx"></demo>
