图标以独立 SVG React 组件提供。推荐通过 Resolver 自动按需导入；需要统一尺寸、颜色或旋转时，使用 `Icon` 容器包裹图标。

按需引入只保留实际使用的图标组件与静态辅助函数，不需要加载全部图标。

## 基础示例

### 基础用法

图标默认继承文字大小和颜色。设置 `size={20}` 可固定为 20px。

<demo src="../example/demos/IconBasic.zh-CN.tsx"></demo>

## 外观与状态

### 图标尺寸与颜色

比较相同图标的尺寸和颜色，旋转/动画与点击行为另行展示。

<demo src="../example/demos/IconAppearance.zh-CN.tsx"></demo>

## 内容与展示

### 旋转与持续旋转

`rotate` 设置静态角度，`spin` 开启持续旋转动画，两者可以组合使用。

<demo src="../example/demos/IconMotion.zh-CN.tsx"></demo>

### 全部图标

两端使用同一套规范名称。搜索忽略首尾空格和大小写，清空后恢复全部图标。卡片放大展示图标，完整名称可换行；点击或按 Enter / Space 复制独立按需导入示例。复制使用浏览器 Clipboard API，需要安全上下文及剪贴板权限；失败时显示错误反馈。

<demo src="../example/demos/IconCatalogDemo.zh-CN.tsx"></demo>

## 自定义与插槽

### 自定义图标

在 `MpIcon` 内放入自定义 SVG 子元素，尺寸和颜色由 `Icon` 容器统一控制；关闭自定义图案后立即显示当前的注册图标。

<demo src="../example/demos/IconCustom.zh-CN.tsx"></demo>

## 交互与控制

### 点击事件

<demo src="../example/demos/IconButtonDemo.zh-CN.tsx"></demo>

### 动态名称

`name` 使用短横线名称（例如 `arrow-left`），只查找当前 `IconProvider` 已注册的图标，不会自动加载图标全集。点击“切换图标”查看名称与图形同步变化。传入 `children` 时优先显示子内容，`name` 不再决定图形。

<demo src="../example/demos/IconDemo.zh-CN.tsx"></demo>

## 生命周期与边界

### 名称切换与生命周期

此示例使用 React 19.2 `Activity`。隐藏时切换注册名称，恢复后直接显示最新图标，不重放旧动画；未注册名称显示为空。

<demo src="../example/demos/IconLifecycle.zh-CN.tsx"></demo>
