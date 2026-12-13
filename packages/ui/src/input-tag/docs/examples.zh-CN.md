## 基础示例

### 基础用法

标签输入框的基本用法。

<demo src="../example/demos/InputTagBasic.zh-CN.tsx"></demo>

## 外观与状态

### 外观配置对比

<demo src="../example/demos/Appearance.zh-CN.tsx"></demo>

### 标签输入尺寸与状态

比较尺寸和禁用/只读/错误外观，操作可编辑实例观察标签布局。

<demo src="../example/demos/InputTagAppearanceStates.zh-CN.tsx"></demo>

## 内容与展示

### 最多展示标签数量

保留完整值，只减少展示的标签数量。

<demo src="../example/demos/InputTagMaxVisible.zh-CN.tsx"></demo>

## 数据与选项

### 搜索并选择标签

方向键和 Enter 选择候选。没有匹配项时，可以创建新标签。

<demo src="../example/demos/InputTagSearchCreate.zh-CN.tsx"></demo>

### 自定义已选内容

分别使用 formatLabel 和 renderLabel。

<demo src="../example/demos/InputTagCustomLabel.zh-CN.tsx"></demo>

## 加载与等待

### 受控加载

切换加载状态，观察原生输入的繁忙状态。

<demo src="../example/demos/InputTagLoadingState.zh-CN.tsx"></demo>

### 粘贴链接并获取标题

用示例数据模拟标题返回，验证等待和恢复过程。

<demo src="../example/demos/LinkTitle.zh-CN.tsx"></demo>

### 原始值反显

使用 `fallbackOption` 同步读取业务维护的展示数据，点击按钮模拟标题到达。

<demo src="../example/demos/InputTagFallbackLabels.zh-CN.tsx"></demo>

### 保存后异步反显

异步补齐保存编号对应的名称。

<demo src="../example/demos/AsyncFallbackRestore.zh-CN.tsx"></demo>

## 更多示例

### 添加和编辑标签

在同一个字段中体验直接输入和弹层草稿。

<demo src="../example/demos/InputTagDemo.zh-CN.tsx"></demo>

### 调整最短搜索长度

<demo src="../example/demos/SearchLength.zh-CN.tsx"></demo>

### 搜索失败后继续输入

<demo src="../example/demos/SearchRecovery.zh-CN.tsx"></demo>
