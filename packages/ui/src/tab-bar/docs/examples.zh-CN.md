在页面底部显示导航和关键操作。

## 基础示例

### 基本使用

<demo src="../example/demos/TabBarBasic.zh-CN.tsx"></demo>

## 外观与内容

### 胶囊指示器

设置 `variant="pill"`，为选中图标显示胶囊背景；默认 `standard` 仅改变选中颜色。

<demo src="../example/demos/TabBarDemo.zh-CN.tsx"></demo>

### 徽标提示

TabBar 徽标默认使用 xs 尺寸并向图标右上方外侧展开；通过 `badge` 对象可覆盖 `size`、`position`、`offsetX`、`offsetY`。标准与胶囊样式均支持红点、数字和 `max` 上限。

<demo src="../example/demos/TabBarBadges.zh-CN.tsx"></demo>

### 自定义颜色

<demo src="../example/demos/TabBarColors.zh-CN.tsx"></demo>

### 悬浮按钮

悬浮按钮用于发布、拍摄或新建等主要操作。点击加号打开发布框，不切换当前导航。

导航项为偶数时按钮居中，为奇数时靠右；下方单独切换导航项数量来观察布局。

<demo src="../example/demos/TabBarFab.zh-CN.tsx"></demo>

### 自定义选中标签

通过子项函数 `children` 的 `active` 参数加粗选中标签。

继承最近的 `dir="ltr|rtl"`，支持运行时切换与局部覆盖。导航项随阅读方向排列，选中值与项目顺序保持不变。自动留出的浮动按钮空间位于阅读终点；中心按钮仍居中。Badge 显式命名的位置保持物理角落。

<demo src="../example/demos/TabBarLabels.zh-CN.tsx"></demo>

## 值模型与交互

### 通过名称匹配

<demo src="../example/demos/TabBarNames.zh-CN.tsx"></demo>

### 点击与值变更事件

分别点击当前项和其他项，对比点击通知与值变更通知；受控和非受控值模型另行展示。

<demo src="../example/demos/TabBarEvents.zh-CN.tsx"></demo>

### 非受控初始选中

<demo src="../example/demos/TabBarUncontrolled.zh-CN.tsx"></demo>

### 稳定 key 与选中保持

`key` 保留节点身份，`name` 匹配选中项。两者使用同一个稳定标识，不要使用数组索引作为 key。

<demo src="../example/demos/TabBarKeys.zh-CN.tsx"></demo>

## 异步切换

### 异步切换与拦截

<demo src="../example/demos/TabBarGuard.zh-CN.tsx"></demo>

## 加载与等待

### 受控加载

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `loading` | 业务显式控制的加载状态 | `boolean` | `false` |

外部 `loading` 暂停标签切换；内部 `beforeChange` 守卫等待与它合并展示。

通过 `loading` 显式展示等待；普通事件返回值不参与加载。`beforeChange` 守卫按其契约管理内部等待状态。

<demo src="../example/demos/TabBarLoading.zh-CN.tsx"></demo>
