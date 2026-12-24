单元格为列表中的单个展示项。`title` 显示主标题；提供子内容（`children`）时，子内容会覆盖 `title`。

## 基础示例

### 基本使用

<demo src="../example/demos/BasicCell.zh-CN.tsx"></demo>

## 内容与展示

### 图标、描述与分隔线

比较单元格的前置图标、补充描述和列表分隔，按信息层级选择组合。

<details>
<summary>配置说明与使用限制</summary>

#### 显示图标

示例通过 `iconContent` 传入 `<MIconFire />`，由 Resolver 自动按需导入，无需手动引入或注册。`icon="fire"` 是字符串名称 API，只查找应用已注册的图标；字符串不会触发 Resolver 自动导入。

#### 显示描述

左侧图标、标题与描述组成的文字块、右侧内容垂直居中。组件统一处理图标区域的间距和对齐，直接放入图标即可，无需添加内部样式类。

</details>

继承最近的 `dir="ltr|rtl"`，支持运行时切换与局部覆盖。图标、标签、值和扩展区继承阅读顺序，间距使用逻辑起止位置。显式设备安全区和物理位置约定不反转。

<demo src="../example/demos/CellContentComparison.zh-CN.tsx"></demo>

### 用作列表项

<demo src="../example/demos/CellList.zh-CN.tsx"></demo>

### 地址操作与独立固定按钮

在地址操作上按 Enter 或空格打开详情。勾选键盘选项后仅空格可激活，尾部按钮可独立切换固定状态。

<demo src="../example/demos/AddressCellDemo.zh-CN.tsx"></demo>
