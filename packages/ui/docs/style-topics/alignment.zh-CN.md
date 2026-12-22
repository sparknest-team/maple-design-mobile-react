## 核心原则：三级边距职责与统一刻度

Maple（移动端）与 Cedar（桌面端）共享同一套跨端容器内边距刻度、三级边距职责与容器显式 `flush` 贴边契约，禁止在流式布局层与表面容器层同时叠加水平内边距：

| 层级 | 代表组件 | 默认水平内边距（`md`） | 职责说明 |
| --- | --- | --- | --- |
| 表面容器层 | `Card`、`Section(outline / tonal)`、`List`、`Cell`、`Collapse` | `16px`（`--mp-sys-space-6`） | 提供独立背景、描边或整行交互热区，遵循五档刻度：`xs: 8px`、`sm: 12px`、`md: 16px`、`lg: 20px`、`xl: 24px` |
| 纯流式布局层 | `Form`、`Section(plain / heading-line)`、`PageHeader` | `0px` | 无卡片描边或底色，左右 `padding-inline: 0`，对称贴合父容器内容边界 |
| 字段内控件层 | `Input(standard)`、`readPretty`、`editMode="popup / click / dblclick"` | 文本起点 `0px` | 无边框输入、只读与延迟编辑态的文本左边缘与标签基准线一致；悬停胶囊在组件自身内部外扩 |

## 场景一：独立表面容器统一 `16px` 基准线

当 `Card`、`Section(variant="outline" | "tonal")`、`List`、`Cell`、`Collapse` 在页面中纵向并列摆放时，默认 `md` 档位的标题、正文起点、内缩分割线与右侧尾部操作统一对齐在 `16px`（`--mp-sys-space-6` / `--c-sys-space-6`），消除历史 `12px`、`13px`、`16px`、`20px` 混用带来的锯齿感。

## 场景二：无边框分区 `Section(plain)` 左右严格对称

`Section(variant="plain" | "heading-line")` 属于纯流式布局分组而非卡片表面，头部与正文区两侧均为 `0px` 水平内边距，由外层页面容器或 `Card` 统一控制留白，确保标题右侧 `extra` 操作按钮与下方表单项右侧控件完全平齐。

## 场景三：表单 Cell 模式与延迟编辑态对齐

- **移动端 `Form`（`layout="horizontal"` + `itemDivider`）**：`Form` 本身不内置左右外边距，放入 `16px` 页面容器或 `Card` 后与 `Cell` 共享同一条 `16px` 基准线；`editMode="popup"` 的触发区 `.mp-field-presentation__reference` 水平内边距为 `0`，与 `Input(variant="standard")` 和 `readPretty` 文字起点完全一致。
- **桌面端 Cedar `editMode="click" | "dblclick"`**：`.c-field-presentation__reference` 在保持外层浮层锚点 `.c-field-presentation__reference-group` 几何宽度不变的前提下，通过 `margin-inline: -8px; padding: 0 8px` 将悬停胶囊向文字外侧扩展，文字起点锁定在 `0px`，切换编辑态时零跳动。

## 场景四：容器内嵌 `Cell` / 无边框 `List` 的显式 `flush` 方案

当自带 `16px` 内边距与整行交互反馈的 `Cell` 或无边框 `List(bordered={false})` 放进外层带内边距的容器时，**不能简单将子项设为 `padding-inline: 0`**（会导致水波纹与悬停底色被父容器 `16px` `padding` 截断），也**不采用跨组件 CSS 负外边距抵消**（避免中间自定义包装节点破坏选择器层级并造成组件间紧耦合）。

全库所有带正文内边距的容器统一提供 **`flush`** 属性，只清零容器正文区（Body）内边距，保留标题栏与页脚原有的 `16px` 内边距；内部 `Cell` 或 `List` 保持自身 `16px` 内边距不变，实现 100% 满宽水波纹与 `16px` 文字基准线对齐：

| 容器组件 | `flush` 行为与父子覆盖规则 |
| --- | --- |
| `Card` | 清零正文区内边距及无页头/无页脚时的首尾空隙，保留标题与页脚内边距 |
| `Section` | 清零正文区内边距，保留标题区内边距（`plain` / `heading-line` 本身为 `0`，开启后保持 `0`） |
| `Collapse` / `Collapse.Item` | 清零展开内容区内边距；`Collapse.Item` 默认继承父级 `flush`，支持 `flush={true \| false}` 单独覆盖 |
| `Tabs` / `TabPane` / `TabItem` | 清零面板内容区默认内边距；`TabPane` / `TabItem` 默认继承父级 `flush`，支持 `flush={true \| false}` 单独覆盖 |
| `Dialog` | 常规模式（非 `simple`）下清零正文内容区内边距，保留标题与底部操作栏内边距 |

```tsx
{/* 1. Card 内嵌整行 Cell */}
<Card title="账户与安全" flush>
  <Cell title="修改手机号" extra="138****8888" border clickable ripple />
  <Cell title="登录设备管理" clickable ripple />
</Card>

{/* 2. Collapse 全局开启 flush，单个纯文本面板通过 flush={false} 保留内边距 */}
<Collapse defaultValue={["devices", "notice"]} flush>
  <Collapse.Item name="devices" title="已绑定终端（贴边列表）">
    <Cell title="iPhone 16 Pro" border clickable ripple />
    <Cell title="Pad 巡检终端" clickable ripple />
  </Collapse.Item>
  <Collapse.Item name="notice" title="安全说明（常规正文）" flush={false}>
    更换主设备后将在 24 小时内限制大额资产调拨操作。
  </Collapse.Item>
</Collapse>

{/* 3. Tabs 单个列表页签开启 flush */}
<Tabs defaultValue="list">
  <Tabs.TabPane name="list" title="待办清单" flush>
    <Cell title="虹桥站冬季巡检" border clickable ripple />
    <Cell title="嘉定仓电芯复核" border clickable ripple />
  </Tabs.TabPane>
  <Tabs.TabPane name="summary" title="统计概览">
    常规文本页签保留默认面板上下内边距。
  </Tabs.TabPane>
</Tabs>
```

## 后续组件改动必检清单

1. 带描边或底色的表面容器必须遵循 `xs(8px) / sm(12px) / md(16px) / lg(20px) / xl(24px)` 水平内边距刻度。
2. 带正文内边距的容器必须提供 `flush?: boolean` 清零正文内边距（复合面板如 `Collapse` / `Tabs` 须支持父级统一开启与子项布尔覆盖）；严禁编写跨组件负外边距选择器抵消父容器 `padding`。
3. 无边框流式包装组件不得添加单侧或隐式水平内边距。
4. 表单原位编辑胶囊必须在组件自身锚点内使用负 `margin-inline` + 等量 `padding-inline` 向外扩展热区，严禁推移 `0px` 文字基准线。
