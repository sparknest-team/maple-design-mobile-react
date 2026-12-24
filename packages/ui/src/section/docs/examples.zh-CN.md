将标题、说明、操作和正文组织为一个分区。适合详情页、抽屉和卡片内部。表单外的分区间距由父布局控制。放入 Form 后，分区自动跨整行并处理字段间距；父表单采用 inline 布局时，组内字段横排且允许换行。

## 基础示例

### 普通分区

设置 `variant="plain"` 可隐藏标题分隔线。

<demo src="../example/demos/SectionPlain.zh-CN.tsx"></demo>

### 带线分区

`heading-line` 是默认外观。

`heading-line` 在标题后绘制装饰线，操作放入 `extra` 属性。

<demo src="../example/demos/SectionLine.zh-CN.tsx"></demo>

### 描边分区与自定义标题

通过 `title` 和 `description` 提供分区标题与说明。打开 `showMarker` 显示标题色条，用 `headingLevel` 指定标题层级。

<demo src="../example/demos/SectionOutline.zh-CN.tsx"></demo>

### 行内表单分组

放在 Form 中时，Section 默认采用 `heading-line`。需要标题色条时显式传 `showMarker`。字段跟随 inline 布局横排，空间不足时换行。需要分隔相邻分区时，可在页面中使用 Divider。

<demo src="../example/demos/SectionInlineForm.zh-CN.tsx"></demo>

## 外观与状态

### 外观配置对比

选择一个对比维度后，同屏展示它的全部可选值；其余配置和内容保持一致。

<demo src="../example/demos/Appearance.zh-CN.tsx"></demo>

### 分区尺寸、标题层级与内容

标题、描述和正文可独立开关，也可切换风格、状态和色条位置。隐藏标题后，启用的色条会标记整个分区。尺寸控制布局间距，标题层级可选 `h1` 到 `h6`，Section 默认为 `h4`。预览会显示当前组合，以及标题和说明各自的字号与上方间距。关闭「显示描述」会收起描述及其上方间距。关闭「显示正文」后，子内容为空，正文容器和它的间距会一起移除。标题与色条的间距固定为 12px，可在分区上覆盖 `--mp-section-marker-gap`。单行标题旁的色条与字号等高，并垂直居中。标题换行时，色条每多一行增加一个行高。

<demo src="../example/demos/SectionSizes.zh-CN.tsx"></demo>
