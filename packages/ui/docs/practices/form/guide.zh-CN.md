# 移动分步表单页

采用移动端默认上圆标下居中标题的 3 步水平步骤条（无需手动缩减业务文字），搭配水平单元格分隔线表单、草稿恢复与户外弱网原地重试。

## 推荐组件组合

| 职责 | 推荐组件 | 说明 |
| --- | --- | --- |
| 纵向页头与草稿操作 | `MpPageHeader` + `MpButton` | 完整展示“移动立项分步申请”标题，草稿按钮置于 `footer` 独立成行 |
| 3 步横向步骤条 | `MpSteps` | Maple 默认 `contentPlacement="bottom"` 等宽均分，3 步横向展示最清爽 |
| 移动端单元格表单 | `MpForm` (`layout="horizontal" itemDivider`) | 搭配 `variant="standard"` 输入框与 `MpPeopleSelect`，视觉对齐统一 |
| 弱网重试与流程弹窗 | `MpCell` + `MpAlert` + `MpPopup` | 第三步用 `MpCell` 汇总核对，同时可点击展开纵向完整流程说明弹层 |

## 布局与交互最佳实践

1. **横向分步表单不超过 3 步**：移动端横向步骤条控制在 2～3 步最清晰；需要补充详尽阶段说明时，可辅以底部纵向步骤弹层。
2. **统一单元格表单风格**：同一卡片内混合文本输入与选人弹层时，统一使用 `layout="horizontal" itemDivider` 与无外框 `variant="standard"`。
