创建从上、下、左、右或中心出现的移动端模态容器。Popup 与 Cedar Drawer 共用模态表面控制逻辑，但保留移动端安全区和转场布局。

## 基础示例

### 基础用法

<demo src="../example/demos/DeliverySheetDemo.zh-CN.tsx"></demo>

## 位置与遮罩

### 弹出位置

通过 `safeAreaInsetLeft`、`safeAreaInsetRight` 为左右两侧增加安全区留白，默认均为 `false`。宿主边距与嵌套容器的用法见 [SafeArea](/zh-CN/components/safe-area/)。

<demo src="../example/demos/Placement.zh-CN.tsx"></demo>

### 遮罩样式

<demo src="../example/demos/OverlayStyle.zh-CN.tsx"></demo>

## 事件与动效

### 事件

<demo src="../example/demos/Events.zh-CN.tsx"></demo>

### 动效时长

动效覆写示例（变量放在实际挂载宿主）：

<demo src="../example/demos/Motion.zh-CN.tsx"></demo>

## 加载与等待

### 受控加载

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `loading` | 业务显式控制的加载状态 | `boolean` | `false` |

外部 `loading` 暂停关闭／切换操作；内部 `beforeClose` 守卫等待与它合并展示。

通过 `loading` 显式展示等待；普通事件返回值不参与加载。`beforeClose` 守卫按其契约管理内部等待状态。

<demo src="../example/demos/Loading.zh-CN.tsx"></demo>
