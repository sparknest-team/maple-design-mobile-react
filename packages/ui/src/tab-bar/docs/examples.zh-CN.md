## 基础示例

### 基础用法

用键盘或触摸切换导航项目。

<demo src="../example/demos/TabBarBasic.zh-CN.tsx"></demo>

## 外观与内容

### 胶囊指示器

为当前项目显示胶囊背景。

<demo src="../example/demos/TabBarDemo.zh-CN.tsx"></demo>

### 显示徽标

切换胶囊指示器，对照圆点和计数徽标。

<demo src="../example/demos/TabBarBadges.zh-CN.tsx"></demo>

### 自定义颜色

为选中项使用警告色。

<demo src="../example/demos/TabBarColors.zh-CN.tsx"></demo>

### 浮动操作按钮

在奇数和偶数项中对比浮动按钮位置。

<demo src="../example/demos/TabBarFab.zh-CN.tsx"></demo>

### 自定义选中标签

通过 active 加粗选中标签。

<demo src="../example/demos/TabBarLabels.zh-CN.tsx"></demo>

## 值模型与交互

### 按名称匹配

通过字符串名称匹配当前导航项。

<demo src="../example/demos/TabBarNames.zh-CN.tsx"></demo>

### 点击与值变化

点击当前项与其他项，比较收到的事件。

<demo src="../example/demos/TabBarEvents.zh-CN.tsx"></demo>

### 非受控选择

默认值初始化选中项，后续更改默认值不覆盖用户选择。

<demo src="../example/demos/TabBarUncontrolled.zh-CN.tsx"></demo>

### 稳定键与选中值

保持 name 和 key 稳定，实测重排后保留选中。

<demo src="../example/demos/TabBarKeys.zh-CN.tsx"></demo>

## 异步切换

### 异步切换守卫

先点慢速，再点快速，观察 1.2 秒和 0.25 秒的异步检查依次返回时的选中项。

<demo src="../example/demos/TabBarGuard.zh-CN.tsx"></demo>

## 加载与等待

### 受控加载

显式加载期间停用标签，结束后继续操作。

<demo src="../example/demos/TabBarLoading.zh-CN.tsx"></demo>
