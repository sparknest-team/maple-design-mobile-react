# 移动业务详情页

针对 4 步及以上的业务生命周期流转单，采用**纵向步骤条（`orientation="vertical"`）**配合单元格档案与审计时间线，完整展示节点描述而不截断一字。

## 推荐组件组合

| 职责 | 推荐组件 | 说明 |
| --- | --- | --- |
| 纵向分层页头 | `MpPageHeader` + `MpTag` | 标题行仅放单据名与状态签，单号与推进按钮分别下沉至内容区与 `footer` |
| 4 阶段纵向步骤条 | `MpCard` + `MpSteps` (`orientation="vertical"`) | 4 步以上或含时间/操作人副文案的详情流转一律采用纵向步骤条 |
| 移动端档案明细 | `MpCard` + `MpCell` | 左标题右数值纵向对齐，比多列 `Descriptions` 更契合手机窄屏阅读 |
| 核验清单与时间线 | `MpTabs` + `MpCheckbox` + `MpTimeline` | 收纳现场核验项与每次节点推进的审计流水 |

## 布局与交互最佳实践

1. **4 步及以上坚持纵向步骤条**：移动端横向空间有限，4 步流转改用 `orientation="vertical"` 后可同时承载节点完整名称与操作说明。
2. **注意 1-based 步骤绑定**：`MpSteps` 的 `modelValue` 从 `1` 开始计数，推进到末步签收态时同步切换 `status="finish"`。
