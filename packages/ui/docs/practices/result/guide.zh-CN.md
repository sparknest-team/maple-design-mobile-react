# 结果与异常页

针对移动端 4 个及以上长状态切换标签，使用可横向平滑滚动的 `MpTabs`（`variant="capsule"`）替代挤在一行的分段单选框，清晰呈现成功回执、弱网暂存、403 越权拦截与 500 故障自愈。

## 推荐组件组合

| 职责 | 推荐组件 | 说明 |
| --- | --- | --- |
| 多状态胶囊切换 | `MpTabs` (`variant="capsule"`) | 4 个以上带中文全称的状态切换天然支持横向滚动，绝不挤压折行 |
| 状态视觉与核心结论 | `MpResult` | 区分 `success`、`warning`、`403` 与 `500`，配合精炼副标题说明原因 |
| 回执明细与通栏动作 | `MpCell` + `MpButton` (`block`) | 移动端底部操作采用上下堆叠的通栏按钮（`block`），方便大拇指点击 |

## 布局与交互最佳实践

1. **4+ 长标签优先用胶囊 Tabs**：在 375px 手机屏上，4 个四字选项放进 `RadioGroup` 极易拥挤，使用 `MpTabs variant="capsule"` 更从容。
2. **移动端通栏按钮主次分明**：主恢复按钮置顶并设为 `status="primary" variant="default" block`，辅助跳转按钮置于下方设为 `variant="outline" block`。
