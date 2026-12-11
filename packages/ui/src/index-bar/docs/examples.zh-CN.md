## 基础示例

### 基本使用

点击索引栏时，会自动跳转到对应的 `IndexAnchor` 锚点位置。

<demo src="../example/demos/IndexBarDemo.zh-CN.tsx"></demo>

## 生命周期与边界

### 停用、卸载与保留命令

保留句柄后重命名锚点并跳转。卸载后旧句柄保持安静。

<demo src="../example/demos/IndexBarLifecycle.zh-CN.tsx"></demo>

### 恢复活动索引

选择 B，隐藏车站目录后再显示，目录会回到 B。点击和变更通知次数保持原值。示例使用 React 19.2 的 Activity。

<demo src="../example/demos/IndexBarRestore.zh-CN.tsx"></demo>

## 阅读方向

### 逻辑终点

切换 RTL，观察索引栏移动到阅读终点，字母顺序不变。

<demo src="../example/demos/IndexBarDirection.zh-CN.tsx"></demo>
