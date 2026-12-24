页面顶部显示加载进度。

## 基础示例

### 基本使用

重复 `finish` 去重，`start` / `error` 取消旧任务；完成后服务卸载，下次调用重新挂载。`setDefaultOptions` 替换整份配置，`resetDefaultOptions` 清除所有已设置选项，SSR 下不建立 DOM 与计时器。

挂载到文档根节点后，主题变量按实际 DOM 祖先继承；放在内容内部的变量不会向上传到服务创建的容器。按需直接导入命令式服务时，请同时导入 `@maple-design/ui-react/loading-bar/style`（或使用全量样式 `@maple-design/ui-react/style`）。加载条从文档阅读起点增长，计时、进度和完成状态不因方向切换改变。

<demo src="../example/demos/LoadingBarDemo.zh-CN.tsx"></demo>
