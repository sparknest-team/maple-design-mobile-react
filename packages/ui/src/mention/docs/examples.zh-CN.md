用于在输入中提及某人或某事，常用于发布、聊天或评论功能。

## 基础示例

### 基础用法

用于在输入中提及某人或某事，常用于发布、聊天或评论功能。

<demo src="../example/demos/PlainTeamMention.zh-CN.tsx"></demo>

### 原子提及与值反显

启用 `atomic` 后，选中的提及作为整体编辑和删除。模型使用 `@[编码后的 ID]` 保存身份，业务通过同步 `fallbackOption` 提供未出现在当前候选项中的名称；组件不发起反显请求。原子项的 value 支持字符串、有限数字和布尔值，保留类型；对象值不支持。普通文本中的 `@[` 和反斜线会转义；`atomic` 默认关闭，现有普通文本不会自动解析为实体。

例如字符串 ID `shuai.meng` 保存为 `@[shuai.meng]`；数字 `0` 保存为 `@[!n:0]`，与字符串 `@[0]` 区分。非 `@` 前缀也会编码，例如 `##` 提及 `topic` 保存为 `@[%23%23|topic]`。展示依次使用当前 `options`、`fallbackOption`、组件内已选项缓存，最后显示原值。缓存由当前组件实例维护，编辑态与阅读态共用，移除提及后清除；初始化时尚未取得名称的数据仍需业务通过候选或 fallback 提供。业务负责请求和持久化数据。

本地候选同时匹配 `value` 和 `label`，大小写不敏感。例如输入 `@xiaoming` 或 `@小明` 都能找到同一候选；选择后显示 `@小明`，模型保存 `@[xiaoming]`。原子模式下没有候选时，如果 `fallbackOption` 对输入的 ID 返回对象，按回车也可以创建提及；未确认的普通文字不会自动转换。远程候选由业务根据输入查询，组件不会对返回结果重复执行本地过滤；请求期间输入框和候选下拉均显示加载状态，过期结果不会覆盖最新结果。

<demo src="../example/demos/MentionDemo.zh-CN.tsx"></demo>

确认提及后会自动添加空格；后面已有空白字符时不会重复添加。空格会保存在 value 中。提及文字使用主色文字色，不显示背景。

## 外观与状态

### 外观配置对比

选择一个对比维度后，同屏展示它的全部可选值；其余配置和内容保持一致。

<demo src="../example/demos/Appearance.zh-CN.tsx"></demo>

## 数据与选项

### 候选筛选与异步搜索

本地传入数组时，输入 `@小` 或 `@xiaoming` 会按姓名或账号筛选。异步示例把关键词交给业务函数查询，请求期间下拉显示 loading；快速将 `@xi` 改为 `@lisi`，只显示最新关键词的结果。示例使用模拟数据，实际接口可将 `signal` 传给 `fetch`。

<demo src="../example/demos/SearchMentionCandidates.zh-CN.tsx"></demo>

禁用或只读时暂停请求。请求失败时，`onLoadError` 返回原始错误；过期请求不会覆盖新结果。编辑器关闭时也可用 `refresh()` 重试当前查询。

### 异步搜索与阅读态反显

输入 `@xiaoming` 并选择小明，再搜索 `@lisi`。切换阅读态后，已选人员的姓名仍然可见；再次切回编辑态，模型中的 ID 保持不变。示例用模拟请求提供候选，并用 `fallbackOption` 反显初始化的 ID。

<demo src="../example/demos/ReadAsyncMentions.zh-CN.tsx"></demo>

### 保存后异步反显

示例在内存中模拟保存模型，重新挂载组件后异步获取姓名。加载期间显示 ID，数据返回后通过同步 `fallbackOption` 反显姓名，保存值不变。实际业务需要自行保存模型并根据 ID 请求展示数据。

<demo src="../example/demos/RestoreMentionLabels.zh-CN.tsx"></demo>

## 自定义与插槽

### 自定义触发字符

指定 `prefix` 来自定义触发字符。默认为 `@`，可以自定义为任意字符。

<demo src="../example/demos/MentionWithPrefixes.zh-CN.tsx"></demo>

## 生命周期与边界

### 镜像重定位生命周期

<demo src="../example/demos/MentionMirrorLayout.zh-CN.tsx"></demo>

停用或卸载 Mention 后，保留的输入、弹层事件及 focus / blur 调用不再生效；重新激活后会重新测量输入位置。禁用时不接受输入或 focus，活动实例仍允许调用 blur。

## 加载与等待

### 受控加载

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `loading` | 业务显式控制的加载状态 | `boolean` | `false` |

通过 `loading` 显式展示等待；普通事件返回值不参与加载。`beforeCommit` 守卫按其契约管理内部等待状态。

<demo src="../example/demos/MentionManualLoading.zh-CN.tsx"></demo>
