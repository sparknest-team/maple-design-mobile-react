指当前场景没有对应的数据内容，呈现出的一种状态。示例与 Cedar Design Web 保持一致，布局按移动端换行。

## 基础示例

### 基础用法

空状态组件的基本用法。不传 `description` 时使用国际化文案。

<demo src="../example/demos/EmptyBasic.zh-CN.tsx"></demo>

## 外观与状态

### 图片尺寸

通过 `imageSize` 控制图标尺寸，可选值为 `xs` `sm` `md` `lg` `xl`，也可传入数值。

<demo src="../example/demos/EmptySizes.zh-CN.tsx"></demo>

## 内容与展示

### 空态图形与补充操作

对比自定义图形和补充操作，观察替换默认内容与保留业务操作入口的区别。

<details>
<summary>配置说明与使用限制</summary>

#### 自定义图片和文案

通过 `image` 自定义图标、图片，或通过子节点修改文案。也可用 `imageUrl` 指定图片地址。

#### 操作按钮

刷新按钮只更新本地刷新次数和描述，不请求服务；真实业务请自行接入请求与结果状态。

通过 `extra` 添加操作按钮。

</details>

<demo src="../example/demos/EmptyDemo.zh-CN.tsx"></demo>

### 显示与隐藏

通过两个按钮分别隐藏和恢复图标、描述。两者同时隐藏不代表隐藏整个组件，也不影响 `extra` 区域。

通过 `showIcon`、`showDescription` 控制图标和描述是否显示。

<demo src="../example/demos/EmptyVisibility.zh-CN.tsx"></demo>
