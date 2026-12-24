给页面或局部区域添加文字、图片水印。组件会自动响应属性和主题变化，无需手动刷新。

## 基础示例

### 文字水印

示例支持切换深浅背景、显示状态和水印文字；`font.color` 在深色底使用半透明白色，在浅色底使用半透明黑色。修改文字或颜色会重新生成水印。水印不拦截指针操作，内容按钮支持点击和 Enter；隐藏后重新显示只保留一层水印。

<demo src="../example/demos/WatermarkText.zh-CN.tsx"></demo>

## 内容与展示

### 多行文本

<demo src="../example/demos/WatermarkMultiline.zh-CN.tsx"></demo>

### 图片水印

“本地图片失败”使用无效的 data URL，触发 `source="image"` 错误通知并回退为 `FALLBACK 201` 文字。激活“恢复图片”后恢复原图，错误记录保留，水印层仍只有一层。

<demo src="../example/demos/WatermarkFallback.zh-CN.tsx"></demo>

### 全屏

全屏水印固定覆盖视口，不拦截指针操作；退出后回到局部容器，子内容保持原位。重复切换不会累积水印层，卸载会移除该实例的水印。

<demo src="../example/demos/WatermarkFullscreen.zh-CN.tsx"></demo>

## 自定义与插槽

### 水印间距、偏移与旋转

比较水印重复间距、起始偏移和旋转角度；图片加载与全屏定位保持独立。

<demo src="../example/demos/WatermarkGeometry.zh-CN.tsx"></demo>
