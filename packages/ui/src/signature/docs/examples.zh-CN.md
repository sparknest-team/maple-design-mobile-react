## 基础示例

### 基本使用

<demo src="../example/demos/SignatureBasic.zh-CN.tsx"></demo>

### 自定义笔迹

<demo src="../example/demos/SignatureCustom.zh-CN.tsx"></demo>

### 书写生命周期

<demo src="../example/demos/SignatureLifecycle.zh-CN.tsx"></demo>

## 外观与状态

### 外观配置对比

<demo src="../example/demos/Appearance.zh-CN.tsx"></demo>

## 导出图片

### 预览和清空

用手指签名，然后预览 PNG 或 JPEG。清空后可以重新签名。

<demo src="../example/demos/SignatureDemo.zh-CN.tsx"></demo>

## 自定义与插槽

### 笔迹颜色与粗细

对比通过 strokeStyle 设置的蓝色笔迹，以及继承 CSS color 的红色笔迹。

<demo src="../example/demos/SignatureStrokeStyle.zh-CN.tsx"></demo>

## 书写会话

### 重置或暂停当前笔画

示例使用 React 19.2 的 Activity。结束回调只报告交互结束，点击预览可查看当前图像。

选择一秒后暂停，开始书写并等待暂停。可在恢复前清空签名，恢复后预览可确认画布为空。

<demo src="../example/demos/SignatureSession.zh-CN.tsx"></demo>
