## 基础示例

### 基本列表

滚动到列表底部加载后一页。

<demo src="../example/demos/InfiniteScrollDemo.zh-CN.tsx"></demo>

## 内容与展示

### 错误与重试

第二次请求失败，重试成功后展示新增的数据。

<demo src="../example/demos/InfiniteScrollRetry.zh-CN.tsx"></demo>

## 自定义与插槽

### 自定义状态

为加载中与加载完成提供独立内容。

<demo src="../example/demos/InfiniteScrollCustom.zh-CN.tsx"></demo>

## 生命周期与边界

### 测量绑定生命周期

切换两个滚动容器，停用再激活检测器，观察每个状态周期的加载次数。

<demo src="../example/demos/InfiniteScrollBinding.zh-CN.tsx"></demo>

## 补充示例

### 替换滚动容器

切换滚动目标，或替换当前列表后滚到底部。替换时选择器保持不变，监听器会转移到新的列表。

<demo src="../example/demos/ReplaceTarget.zh-CN.tsx"></demo>
