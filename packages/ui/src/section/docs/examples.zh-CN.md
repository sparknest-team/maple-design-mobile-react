## 基础示例

### 普通分区

设置 `variant="plain"` 可隐藏标题分隔线。

<demo src="../example/demos/SectionPlain.zh-CN.tsx"></demo>

### 带线分区

`heading-line` 是默认外观，在标题后绘制装饰线，操作放入 `extra`。

<demo src="../example/demos/SectionLine.zh-CN.tsx"></demo>

### 描边分区与自定义标题

通过 `title` 和 `description` 提供自定义标题与说明。打开 `showMarker` 显示标题色条，用 `headingLevel` 指定标题层级。

<demo src="../example/demos/SectionOutline.zh-CN.tsx"></demo>

### 分区尺寸、标题层级与内容

标题、描述和正文可独立开关，也可切换风格、状态和色条位置。隐藏标题后，启用的色条会标记整个分区。尺寸控制布局间距，标题层级可选 `h1` 到 `h6`（默认为 `h4`）。

<demo src="../example/demos/SectionSizes.zh-CN.tsx"></demo>

### 行内表单分组

放在 `Form` 中时，`Section` 默认采用 `heading-line`。需要标题色条时显式传 `showMarker`。字段跟随 `inline` 布局横排，空间不足时换行。

<demo src="../example/demos/SectionInlineForm.zh-CN.tsx"></demo>

## 外观与状态

### 外观配置对比

<demo src="../example/demos/Appearance.zh-CN.tsx"></demo>

## 更多示例

### 切换描边与浅色分区

<demo src="../example/demos/SectionDemo.zh-CN.tsx"></demo>
