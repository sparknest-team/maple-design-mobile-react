# React 源码覆盖盘点

盘点日期：2026-12-09。

以 Vue 当前工作区 `maple-vue.ts` 的非内部公开注册入口为基准，共 **99 个入口组**。每组均已找到 React 源码入口、根入口引用和显式 package exports 子路径。ButtonGroup、InputPassword 等子组件归入所属入口组，不额外计数。

本表记录源码、测试及文档示例的现存证据。完整行为验收、真实浏览器和边界场景的状态逐项维护在[重写进度](REWRITE-PROGRESS.md)。

## 当前验证

- 2026-12-09 Tabs 修复后整库复验通过，共 290 个测试文件、2,837 项。React 18 和 19 全量独立消费及生产双语参考文件已核对。[验证记录](VALIDATION.md#december-9-recheck-after-the-tabs-fieldset-fix)

- 2026-12-09 整库质量检查通过，共 289 个测试文件、2,826 项。React 18 和 19 的独立安装包及生产文档文件已复验。[验证记录](VALIDATION.md#december-9-workspace-and-package-recheck)

- 2026-12-08 InputNumber 在解析、格式化后复核当前编辑。回调同步换值、锁定或卸载字段时取消旧编辑。直接清空的 `emptyValue` 同步换值、锁定或卸载字段时也取消旧提交。 InputNumber 与 Form 专项 190 项通过。

- 2026-12-08 Textarea 直输时，自定义截断同步换值、锁定或卸载文本域会取消旧编辑。直接清空的 `emptyValue` 同步换值、锁定或卸载文本域时也取消旧提交。 Textarea、Input、Form 和 Mention 专项 516 项通过。

- 2026-12-08 Input 直输中的自定义截断若同步换值、锁定或卸载字段，取消旧编辑。直接清空的 `emptyValue` 同步换值、锁定或卸载字段时也取消旧提交。 输入、按钮、表单和关联选择器专项 632 项通过。

- 2026-12-08 整库 289 个文件、2,788 项测试通过。React 18.3.1、19.2.0 独立安装、双语示例编译和生产参考文件比对见[验证记录](VALIDATION.md)。

- 2026-12-08 Select 直输的标准输入与自定义触发器均保留原生 `aria-activedescendant` 覆盖。JavaScript 的 `null` 清除属性，`undefined` 恢复内部活动项，列表关联保留。Select 专项 113 项通过。

- 2026-12-08 Select 直输的 `emptyValue` 同步替换选值、锁定或卸载字段时，取消当前清空及其通知。Select 专项 111 项通过。

- 2026-12-08 单日期字段应用 `Date.setPropsDefaults()` 的日历配置，显式 props 优先，独立 `DatePicker` 自行管理默认值。日期与时间共 37 个测试文件、479 项通过。

- 2026-12-08 Date 和 DateRange 的嵌套面板配置明确区分字段状态与面板展示。直输和弹窗均保留范围模式及已选端点，合法的外观、滚轮和日历视口设置继续生效。日期和时间相关 478 项回归通过。

- 2026-12-08 Mention 直输遵循原生 `fieldset` 禁用，关闭候选、取消尚未完成的请求并保留文字。覆盖单行、原子文本域、重新启用和首个 `legend` 例外。Mention、Input 与 Textarea 共 30 个文件、387 项回归通过。

- 2026-12-08 DateRange 补齐中英文字符串模型示例，生产页验证分离显示和提交格式、隐藏年份时保留闰年、网页复制以及双标签页的独立语言。日期和时间相关 476 项回归通过。

- 2026-12-08 Cascader 的直输菜单遵循原生 `fieldset` 禁用。阻止旧节点提交和禁用后发起子节点请求；已发出的请求返回时菜单保持关闭。相关 17 个文件、128 项回归通过。

- 2026-12-08 AutoComplete 的直输候选遵循原生 `fieldset` 禁用。旧候选不能提交，重新启用后可用方向键打开，首个 `legend` 仍可操作。AutoComplete 与 Select 共 157 项回归通过。

- 2026-12-08 直输 Select 在原生 `fieldset` 禁用时关闭外置菜单，并在状态更新前阻止旧选项提交。普通输入、自定义触发、首个 `legend` 和重新启用通过，Select 专项 108 项通过。

- 2026-12-08 Date 和 DateRange 的字段声明使用公开弹窗选项类型。打开状态、生命周期回调和参考节点由字段控制，现有 JavaScript 调用仍会过滤不适用的嵌套选项。日期字段专项 59 项通过。

- 2026-12-08 弹窗字段清空在 `emptyValue` 回调同步换值或锁定时保留新状态。Time、TimeRange、Select 和 DateRange 的四项回归通过，分别覆盖待确认草稿、即时提交和关闭状态下的清空入口。

- 2026-12-08 Time 单值弹窗和 TimeRange 共用确认页脚。“此刻”只改草稿，异步校验拒绝后可用同一草稿重试。中英文 390px 构建页实测只有确认后才回填当前时间，时间字段和选择器 169 项测试通过。

- 2026-12-08 TimeRange 弹窗的时间顺序提示固定在滚动区外，“此刻”与确认同处页脚。中英文 390px 构建页分别实测按时间单位和按端点分组，覆盖无效草稿、修正后恢复确认及提交。

- 2026-12-08 Drag 重置后恢复调用方的初始位置。下一次触摸尚未移动时，`resize()` 保留手势起点，松手仍按当前吸附轴定位。Drag 和 Fab 共 22 项回归通过，公开 ESM 和 CommonJS 子入口也验证了重置、窗口尺寸变化和吸附组合。

- 2026-12-08 日期直输清空在空值函数同步换值、锁定端点或卸载字段时取消旧操作。整库 288 个文件、2,705 项通过。公开 ESM 和 CommonJS 子入口及 React 18.3.1、19.2.0 独立消费通过。

- 2026-12-08 Slider 遵循原生 fieldset 禁用并结束进行中的拖动，首个 legend 内仍可操作。公开 ESM、CommonJS 子入口与 React 18.3.1、19.2.0 独立安装消费通过。整库 288 个文件、2,691 项通过。

- 2026-12-08 Time 和 TimeRange 直输遵循原生 fieldset 禁用、丢弃未提交的时间草稿，保留首个 legend 例外。公开 ESM、CommonJS 子入口和 React 18.3.1、19.2.0 独立安装消费通过。整库 288 个文件、2,689 项通过。

- 2026-12-08 直输 Date 和 DateRange 遵循原生 fieldset 禁用，关闭日历并丢弃日历或文本草稿。首个 legend 例外、公开 ESM 与 CommonJS 子入口及 React 18.3.1、19.2.0 独立消费通过。整库 288 个文件、2,686 项通过。

- 2026-12-08 Drag 跟随从控件开始的触点，其他手指不会抢占手势。已拖动控件按当前吸附轴处理轻触松手并保留普通点击。中英文生产页吸附和源码复制、公开 ESM 与 CommonJS、React 18.3.1 与 19.2.0 独立消费通过。整库 288 个文件、2,683 项通过。

- 2026-12-08 DateRange 弹层的日期端点在原生 fieldset 禁用时退出 Tab 顺序，恢复启用后可以用键盘打开。公开 ESM、CommonJS 子入口和 React 18.3.1、19.2.0 独立消费通过。整库 288 个文件、2,681 项通过。

- 2026-12-08 共享延迟编辑层遵循引用控件所在的原生 fieldset。禁用时不能由实例方法打开，已打开的弹层丢弃草稿，并取消等待中的提交。Input 三项回归、公开 ESM 与 CommonJS 子入口、整库 288 个文件的 2,680 项测试，以及 React 18.3.1、19.2.0 独立安装消费通过。

- 2026-12-08 Button 在点击捕获回调中同步再次触发时只执行一次激活和表单提交，InputPassword 的显示按钮遵循原生 fieldset 禁用及首个 legend 例外。Button、Input 和 Form 专项 36 个文件、405 项通过，整库 288 个文件、2,677 项通过。公开 ESM、CommonJS 子入口和 React 18.3.1、19.2.0 独立安装消费通过。

- 2026-12-08 Date 与 DateRange 的日历和滚轮换日保留已有时刻的毫秒。反选范围时验证两端保留各自的时分秒和毫秒，夏令时缺失的当地时刻保留原草稿。日期时间专项 37 个文件、455 项，整库 288 个文件、2,675 项与 React 18.3.1、19.2.0 独立安装消费通过。

- 2026-12-08 修复系统时区与组件指定时区的夏令时切换不同步时产生的一小时偏差。日期时间专项 37 个文件、452 项通过，包含 Date 的显示、手输确认、回调时间戳和 Date、时区偏移格式与日历时间约束。整库 288 个文件、2,672 项与 React 18.3.1、19.2.0 独立安装消费通过。

- 2026-12-08 Date 和时间戳在本地及显式时区的重复小时内保留原偏移。显式时区解析缓存改存时间戳，防止系统时区改变后读到错误的实际时刻。日期时间专项 37 个文件、451 项通过，整库 288 个文件、2,671 项和 React 18.3.1、19.2.0 独立安装消费通过。

- 2026-12-08 日期时间选项修复后，验证省略 timeZone 时的整小时和半小时夏令时切换。 日期时间专项 448 项及 ESM 快捷选项通过。 整库 288 个文件、2,668 项和 React 18.3.1、19.2.0 安装消费通过。
- 2026-12-08 Cascader 自定义请求参数变化后，Node 26.13.1 专项 17 个文件、127 项通过，双标签页并行验证旧回调、缓存失效和最新子项。 整库 287 个文件、2,659 项和 React 18.3.1、19.2.0 安装消费通过。
- 2026-12-08 Cascader 同键替换后的子项加载修复后，专项 17 个文件、126 项、整库 287 个文件和 2,658 项通过。中英文双标签页交互与网页复制检查、React 18.3.1 和 19.2.0 独立安装消费通过。
- 2026-12-08 Table 全部展开范围对齐后，Table 专项 20 个文件、119 项通过，整库 287 个文件、2,657 项通过。React 18.3.1 和 19.2.0 独立安装消费通过。
- 2026-12-08 Carousel 暂停与恢复修复后，整库 287 个文件、2,656 项测试通过。React 18.3.1 和 19.2.0 独立安装消费通过。
- 2026-12-08 Signature 暂停清空修复后，专项 12 项通过，整库 287 个文件、2,655 项通过。React 18.3.1 和 19.2.0 独立安装消费通过。
- 2026-12-08 复核 99 个 Vue 注册目录及 1,030 个 React 导出条件目标。通过 React 18.3.1、19.2.0 的 ESM 和 CommonJS 实测 HighlighterProvider、Button 和 Input。
- 2026-12-08 Trigger、Tooltip 和 Popover 的锚点切换修复后，整库 287 个文件、2,654 项测试通过。React 18.3.1 和 19.2.0 独立安装消费通过。
- 2026-12-08 Menu 实例状态修复后，整库 287 个文件、2,651 项测试通过。React 18.3.1 和 19.2.0 独立安装消费通过。
- 2026-12-08 Popup 实例状态修复后，Popup 和 ActionSheet 专项 5 个文件、44 项通过，整库 287 个文件、2,649 项通过。React 18.3.1 和 19.2.0 独立安装消费通过。
- 2026-12-08 Search 实例方法修复后，Search 专项 3 个文件、39 项测试通过，整库 287 个文件、2,648 项通过。React 18.3.1 和 19.2.0 独立安装消费通过。
- 2026-12-08 PeopleSelect 联系操作修复后，整库 287 个文件、2,647 项测试通过，React 18.3.1 和 19.2.0 独立安装消费通过。
- 2026-12-08 Upload 传输回调修复后，整库 287 个文件、2,644 项测试通过，React 18.3.1 和 19.2.0 独立安装消费通过。
- 2026-12-08 Watermark 图片回退修复后，整库 287 个文件、2,642 项测试通过，React 18.3.1 和 19.2.0 独立安装消费通过。
- 2026-12-08 异步候选错误恢复修复后，构建完成后复跑整库 287 个文件、2,640 项测试通过，React 18.3.1 和 19.2.0 独立安装消费通过。
- 2026-12-08 InputTag 动态最短长度修复后，整库 287 个文件、2,634 项测试通过，React 18.3.1 和 19.2.0 独立安装消费通过。
- 2026-12-08 Mention 重开查询修复后，整库 287 个文件、2,633 项测试通过，React 18.3.1 和 19.2.0 独立安装消费通过。
- 2026-12-08 AutoComplete 重开查询修复后，整库 287 个文件、2,630 项测试通过，React 18.3.1 和 19.2.0 独立安装消费通过。
- 2026-12-08 Cascader 跨根表单反馈修复后，整库 287 个文件、2,626 项测试通过，React 18.3.1 和 19.2.0 独立安装消费通过。
- 2026-12-08 Transfer 与 Mention 跨根反馈复验后，整库 287 个测试文件、2,624 项测试通过。React 18.3.1 与 19.2.0 独立消费分别编译 1,738 和 1,762 份预览示例，以及各 24 份额外 Markdown 示例。
- 2026-12-07 整合复验通过 `pnpm test packages/ui/src/`，共 281 个测试文件、2,535 项组件测试。类型、库与文档构建、React 18.3.1 和 19.2.0 独立安装包消费通过。生产文档生成 198 个中英文直达入口。
- 2026-12-08 完整 `pnpm quality` 基线通过，共 284 个测试文件、2,576 项测试。补齐 IndexBar 恢复后复跑全库测试，284 个文件、2,580 项通过。最终 Oxlint、类型、库和文档构建及 React 18、19 独立安装包消费通过。
- 2026-12-08 InputTag 跨根表单反馈修复后，完整 `pnpm quality` 通过，共 287 个测试文件、2,611 项测试。最新库与文档构建、React 18 和 React 19 独立安装包消费通过。
- 2026-12-08 图片组受控索引修复后，Oxlint、包边界、样式来源和类型检查通过，整库 287 个测试文件、2,614 项测试通过。库与文档构建、React 18 和 React 19 独立安装包消费通过。
- 2026-12-08 VerificationCode、Upload 与 Rate 跨根表单反馈修复后，整库 287 个测试文件、2,617 项测试通过。包边界、样式来源、类型、库与文档构建及 React 18、19 独立安装包消费通过。
- React 19.2.0 独立安装包消费覆盖 1,764 份预览示例与 24 份额外 Markdown 示例，111 个 JavaScript 入口的 ESM / CommonJS 导出一致。
- 构建和包消费门禁检查运行时入口、根/子路径别名、声明、CSS、独立示例及消费者构建。
- Chromium 实测 106 个组件页各自的中英文版本，1744 处组件示例复制与 TSX 逐字一致。布局与反馈页另核对 250 处，并验证中英文手动复制回退。
- 2026-12-08 双标签页复核最新生产目录，每种语言覆盖 101 个组件页面、883 处复制示例，与页面代码及对应语言的 TSX 一致。
- 声明符号复核覆盖根入口和 99 个注册入口。Vue 专用默认入口、`install` 和指令 `vLoading` 按各框架的公开入口记录；同名业务导出齐备。
- 2026-12-09 React 18.3.1 独立消费检查通过，覆盖 920 个打包导出目标、1,842 份预览示例与 103 份 Markdown 示例。另有 30 份预览使用 React 19.2 Activity，由 React 19 门禁检查。
- 本表由 React 构建清单、源码、package exports、测试文件和语言文档逐项交叉盘点；Vue 仅作为本次对照快照，不参与 React 构建或 CI。
- 2026-12-09 对照当前 Vue 注册表核对 99 组的 React 根入口、显式按需导出和盘点表中的源码及测试链接。93 组提供独立 CSS 入口，Context、HighlighterProvider、Lazy、Locale、LocaleProvider 和 Themes 提供各自的公开 JS 入口。

## 入口组明细

| 入口组 | 源码入口 | 测试文件 | 文档 中/英 | 示例 中/英 | 消费别名断言 |
| --- | --- | --- | --- | --- | --- |
| `action-sheet` | [已接入](../packages/ui/src/action-sheet/index.ts) | [1](../packages/ui/src/action-sheet/__tests__/action-sheet.test.tsx) | 有/有 | 4/4 | 有 |
| `affix` | [已接入](../packages/ui/src/affix/index.ts) | [1](../packages/ui/src/affix/__tests__/affix.test.tsx) | 有/有 | 4/4 | 有 |
| `alert` | [已接入](../packages/ui/src/alert/index.ts) | [1](../packages/ui/src/alert/__tests__/alert.test.tsx) | 有/有 | 8/8 | 有 |
| `auto-complete` | [已接入](../packages/ui/src/auto-complete/index.ts) | [7](../packages/ui/src/auto-complete/__tests__/composition-and-position.test.tsx) | 有/有 | 14/14 | 有 |
| `avatar` | [已接入](../packages/ui/src/avatar/index.ts) | [2](../packages/ui/src/avatar/__tests__/avatar.test.tsx) | 有/有 | 12/12 | 有 |
| `back-top` | [已接入](../packages/ui/src/back-top/index.ts) | [1](../packages/ui/src/back-top/__tests__/back-top.test.tsx) | 有/有 | 6/6 | 有 |
| `badge` | [已接入](../packages/ui/src/badge/index.ts) | [1](../packages/ui/src/badge/__tests__/badge.test.tsx) | 有/有 | 9/9 | 有 |
| `breadcrumb` | [已接入](../packages/ui/src/breadcrumb/index.ts) | [1](../packages/ui/src/breadcrumb/__tests__/breadcrumb.test.tsx) | 有/有 | 7/7 | 有 |
| `button` | [已接入](../packages/ui/src/button/index.ts) | [1](../packages/ui/src/button/__tests__/button.test.tsx) | 有/有 | 15/15 | 有 |
| `card` | [已接入](../packages/ui/src/card/index.ts) | [2](../packages/ui/src/card/__tests__/card.test.tsx) | 有/有 | 13/13 | 有 |
| `carousel` | [已接入](../packages/ui/src/carousel/index.ts) | [6](../packages/ui/src/carousel/__tests__/carousel.test.tsx) | 有/有 | 21/21 | 有 |
| `cascader` | [已接入](../packages/ui/src/cascader/index.ts) | [17](../packages/ui/src/cascader/__tests__/direct-search.test.tsx) | 有/有 | 14/14 | 有 |
| `cell` | [已接入](../packages/ui/src/cell/index.ts) | [1](../packages/ui/src/cell/__tests__/cell.test.tsx) | 有/有 | 3/3 | 有 |
| `checkbox` | [已接入](../packages/ui/src/checkbox/index.ts) | [4](../packages/ui/src/checkbox/__tests__/checkbox.test.tsx) | 有/有 | 11/11 | 有 |
| `code` | [已接入](../packages/ui/src/code/index.ts) | [1](../packages/ui/src/code/__tests__/code.test.tsx) | 有/有 | 3/3 | 有 |
| `col` | [已接入](../packages/ui/src/col/index.ts) | [1](../packages/ui/src/row/__tests__/row-col.test.tsx) | 有/有 | 4/4 | 有 |
| `collapse` | [已接入](../packages/ui/src/collapse/index.ts) | [1](../packages/ui/src/collapse/__tests__/collapse.test.tsx) | 有/有 | 13/13 | 有 |
| `context` | [已接入](../packages/ui/src/context/index.ts) | [1](../packages/ui/src/context/__tests__/context.test.tsx) | 有/有 | 1/1 | 有 |
| `count-to` | [已接入](../packages/ui/src/count-to/index.ts) | [1](../packages/ui/src/count-to/__tests__/count-to.test.tsx) | 有/有 | 7/7 | 有 |
| `countdown` | [已接入](../packages/ui/src/countdown/index.ts) | [1](../packages/ui/src/countdown/__tests__/countdown.test.tsx) | 有/有 | 4/4 | 有 |
| `date` | [已接入](../packages/ui/src/date/index.ts) | [18](../packages/ui/src/date/__tests__/actions.test.tsx) | 有/有 | 18/18 | 有 |
| `date-range` | [已接入](../packages/ui/src/date-range/index.ts) | [1](../packages/ui/src/date-range/__tests__/zoned-range.test.tsx) | 有/有 | 20/20 | 有 |
| `dialog` | [已接入](../packages/ui/src/dialog/index.ts) | [3](../packages/ui/src/dialog/__tests__/actions.test.tsx) | 有/有 | 19/19 | 有 |
| `divider` | [已接入](../packages/ui/src/divider/index.ts) | [1](../packages/ui/src/divider/__tests__/divider.test.tsx) | 有/有 | 8/8 | 有 |
| `drag` | [已接入](../packages/ui/src/drag/index.ts) | [3](../packages/ui/src/drag/__tests__/drag.test.tsx) | 有/有 | 8/8 | 有 |
| `ellipsis` | [已接入](../packages/ui/src/ellipsis/index.ts) | [1](../packages/ui/src/ellipsis/__tests__/ellipsis.test.tsx) | 有/有 | 5/5 | 有 |
| `empty` | [已接入](../packages/ui/src/empty/index.ts) | [1](../packages/ui/src/empty/__tests__/empty.test.tsx) | 有/有 | 4/4 | 有 |
| `fab` | [已接入](../packages/ui/src/fab/index.ts) | [1](../packages/ui/src/fab/__tests__/fab.test.tsx) | 有/有 | 10/10 | 有 |
| `field-decorator` | [已接入](../packages/ui/src/field-decorator/index.ts) | [1](../packages/ui/src/field-decorator/__tests__/field.test.tsx) | 有/有 | 4/4 | 有 |
| `floating-panel` | [已接入](../packages/ui/src/floating-panel/index.ts) | [1](../packages/ui/src/floating-panel/__tests__/floating-panel.test.tsx) | 有/有 | 2/2 | 有 |
| `form` | [已接入](../packages/ui/src/form/index.ts) | [18](../packages/ui/src/form/__tests__/selection-reference-status.test.tsx) | 有/有 | 32/32 | 有 |
| `form-details` | [已接入](../packages/ui/src/form-details/index.ts) | [1](../packages/ui/src/form-details/__tests__/details.test.tsx) | 有/有 | 2/2 | 有 |
| `grid` | [已接入](../packages/ui/src/grid/index.ts) | [1](../packages/ui/src/grid/__tests__/grid.test.tsx) | 有/有 | 6/6 | 有 |
| `highlighter-provider` | [已接入](../packages/ui/src/highlighter-provider/index.ts) | [1](../packages/ui/src/code/__tests__/code.test.tsx) | 有/有 | 1/1 | 有 |
| `hover` | [已接入](../packages/ui/src/hover/index.ts) | [1](../packages/ui/src/hover/__tests__/hover.test.tsx) | 有/有 | 3/3 | 有 |
| `icon` | [已接入](../packages/ui/src/icon/index.ts) | [1](../packages/ui/src/icon/__tests__/icon.test.tsx) | 有/有 | 9/9 | 有 |
| `image` | [已接入](../packages/ui/src/image/index.ts) | [6](../packages/ui/src/image/__tests__/gallery.test.tsx) | 有/有 | 23/23 | 有 |
| `index-bar` | [已接入](../packages/ui/src/index-bar/index.ts) | [1](../packages/ui/src/index-bar/__tests__/navigation.test.tsx) | 有/有 | 4/4 | 有 |
| `infinite-scroll` | [已接入](../packages/ui/src/infinite-scroll/index.ts) | [1](../packages/ui/src/infinite-scroll/__tests__/infinite-scroll.test.tsx) | 有/有 | 4/4 | 有 |
| `input` | [已接入](../packages/ui/src/input/index.ts) | [5](../packages/ui/src/input/__tests__/shadow-editor-description.test.tsx) | 有/有 | 25/25 | 有 |
| `input-number` | [已接入](../packages/ui/src/input-number/index.ts) | [5](../packages/ui/src/input-number/__tests__/clear.test.tsx) | 有/有 | 9/9 | 有 |
| `input-tag` | [已接入](../packages/ui/src/input-tag/index.ts) | [6](../packages/ui/src/input-tag/__tests__/search.test.tsx) | 有/有 | 11/11 | 有 |
| `lazy` | [已接入](../packages/ui/src/lazy/index.ts) | [1](../packages/ui/src/lazy/__tests__/lazy.test.tsx) | 有/有 | 2/2 | 有 |
| `link` | [已接入](../packages/ui/src/link/index.ts) | [1](../packages/ui/src/link/__tests__/link.test.tsx) | 有/有 | 9/9 | 有 |
| `list` | [已接入](../packages/ui/src/list/index.ts) | [4](../packages/ui/src/list/__tests__/list.test.tsx) | 有/有 | 6/6 | 有 |
| `loading` | [已接入](../packages/ui/src/loading/index.ts) | [1](../packages/ui/src/loading/__tests__/loading.test.tsx) | 有/有 | 4/4 | 有 |
| `loading-bar` | [已接入](../packages/ui/src/loading-bar/index.ts) | [1](../packages/ui/src/loading-bar/__tests__/service.test.ts) | 有/有 | 1/1 | 有 |
| `locale` | [已接入](../packages/ui/src/locale/index.ts) | [1](../packages/ui/src/locale/__tests__/locale.test.tsx) | 有/有 | 1/1 | 有 |
| `locale-provider` | [已接入](../packages/ui/src/locale-provider/index.ts) | [1](../packages/ui/src/locale-provider/__tests__/provider.test.tsx) | 有/有 | 1/1 | 有 |
| `mention` | [已接入](../packages/ui/src/mention/index.ts) | [11](../packages/ui/src/mention/__tests__/presentation.test.tsx) | 有/有 | 12/12 | 有 |
| `menu` | [已接入](../packages/ui/src/menu/index.ts) | [1](../packages/ui/src/menu/__tests__/menu.test.tsx) | 有/有 | 16/16 | 有 |
| `message` | [已接入](../packages/ui/src/message/index.ts) | [3](../packages/ui/src/message/__tests__/hydration.test.tsx) | 有/有 | 10/10 | 有 |
| `nav-menu` | [已接入](../packages/ui/src/nav-menu/index.ts) | [3](../packages/ui/src/nav-menu/__tests__/hydration.test.tsx) | 有/有 | 5/5 | 有 |
| `notice-bar` | [已接入](../packages/ui/src/notice-bar/index.ts) | [1](../packages/ui/src/notice-bar/__tests__/notice-bar.test.tsx) | 有/有 | 4/4 | 有 |
| `number-keyboard` | [已接入](../packages/ui/src/number-keyboard/index.ts) | [1](../packages/ui/src/number-keyboard/__tests__/keyboard.test.tsx) | 有/有 | 1/1 | 有 |
| `overlay` | [已接入](../packages/ui/src/overlay/index.ts) | [1](../packages/ui/src/overlay/__tests__/overlay.test.tsx) | 有/有 | 3/3 | 有 |
| `page-header` | [已接入](../packages/ui/src/page-header/index.ts) | [1](../packages/ui/src/page-header/__tests__/page-header.test.tsx) | 有/有 | 3/3 | 有 |
| `pagination` | [已接入](../packages/ui/src/pagination/index.ts) | [6](../packages/ui/src/pagination/__tests__/buttons.test.tsx) | 有/有 | 11/11 | 有 |
| `paper` | [已接入](../packages/ui/src/paper/index.ts) | [1](../packages/ui/src/paper/__tests__/paper.test.tsx) | 有/有 | 5/5 | 有 |
| `people-select` | [已接入](../packages/ui/src/people-select/index.ts) | [1](../packages/ui/src/people-select/__tests__/people-select.test.tsx) | 有/有 | 8/8 | 有 |
| `picker` | [已接入](../packages/ui/src/picker/index.ts) | [5](../packages/ui/src/picker/__tests__/column.test.tsx) | 有/有 | 12/12 | 有 |
| `popover` | [已接入](../packages/ui/src/popover/index.ts) | [2](../packages/ui/src/popover/__tests__/lifecycle.test.tsx) | 有/有 | 8/8 | 有 |
| `popup` | [已接入](../packages/ui/src/popup/index.ts) | [4](../packages/ui/src/popup/__tests__/modal-focus.test.tsx) | 有/有 | 10/10 | 有 |
| `progress` | [已接入](../packages/ui/src/progress/index.ts) | [1](../packages/ui/src/progress/__tests__/progress.test.tsx) | 有/有 | 8/8 | 有 |
| `progress-group` | [已接入](../packages/ui/src/progress-group/index.ts) | [1](../packages/ui/src/progress-group/__tests__/progress-group.test.tsx) | 有/有 | 7/7 | 有 |
| `pull-refresh` | [已接入](../packages/ui/src/pull-refresh/index.ts) | [1](../packages/ui/src/pull-refresh/__tests__/refresh.test.tsx) | 有/有 | 2/2 | 有 |
| `radio` | [已接入](../packages/ui/src/radio/index.ts) | [1](../packages/ui/src/radio/__tests__/radio.test.tsx) | 有/有 | 11/11 | 有 |
| `rate` | [已接入](../packages/ui/src/rate/index.ts) | [1](../packages/ui/src/rate/__tests__/rate.test.tsx) | 有/有 | 11/11 | 有 |
| `result` | [已接入](../packages/ui/src/result/index.ts) | [1](../packages/ui/src/result/__tests__/result.test.tsx) | 有/有 | 4/4 | 有 |
| `ripple` | [已接入](../packages/ui/src/ripple/index.ts) | [1](../packages/ui/src/ripple/__tests__/ripple.test.tsx) | 有/有 | 1/1 | 有 |
| `row` | [已接入](../packages/ui/src/row/index.ts) | [1](../packages/ui/src/row/__tests__/row-col.test.tsx) | 有/有 | 7/7 | 有 |
| `safe-area` | [已接入](../packages/ui/src/safe-area/index.ts) | [1](../packages/ui/src/safe-area/__tests__/safe-area.test.tsx) | 有/有 | 4/4 | 有 |
| `search` | [已接入](../packages/ui/src/search/index.ts) | [3](../packages/ui/src/search/__tests__/control.test.tsx) | 有/有 | 12/12 | 有 |
| `section` | [已接入](../packages/ui/src/section/index.ts) | [1](../packages/ui/src/section/__tests__/section.test.tsx) | 有/有 | 5/5 | 有 |
| `select` | [已接入](../packages/ui/src/select/index.ts) | [10](../packages/ui/src/select/__tests__/popup-draft.test.tsx) | 有/有 | 31/31 | 有 |
| `signature` | [已接入](../packages/ui/src/signature/index.ts) | [1](../packages/ui/src/signature/__tests__/signature.test.tsx) | 有/有 | 3/3 | 有 |
| `skeleton` | [已接入](../packages/ui/src/skeleton/index.ts) | [1](../packages/ui/src/skeleton/__tests__/skeleton.test.tsx) | 有/有 | 5/5 | 有 |
| `slider` | [已接入](../packages/ui/src/slider/index.ts) | [2](../packages/ui/src/slider/__tests__/slider.test.tsx) | 有/有 | 16/16 | 有 |
| `space` | [已接入](../packages/ui/src/space/index.ts) | [2](../packages/ui/src/space/__tests__/layout-feedback.test.tsx) | 有/有 | 10/10 | 有 |
| `split-button` | [已接入](../packages/ui/src/split-button/index.ts) | [1](../packages/ui/src/split-button/__tests__/split-button.test.tsx) | 有/有 | 9/9 | 有 |
| `statistic` | [已接入](../packages/ui/src/statistic/index.ts) | [1](../packages/ui/src/statistic/__tests__/statistic.test.tsx) | 有/有 | 7/7 | 有 |
| `steps` | [已接入](../packages/ui/src/steps/index.ts) | [1](../packages/ui/src/steps/__tests__/steps.test.tsx) | 有/有 | 5/5 | 有 |
| `swipe-cell` | [已接入](../packages/ui/src/swipe-cell/index.ts) | [1](../packages/ui/src/swipe-cell/__tests__/swipe.test.tsx) | 有/有 | 4/4 | 有 |
| `switch` | [已接入](../packages/ui/src/switch/index.ts) | [2](../packages/ui/src/switch/__tests__/presentation.test.tsx) | 有/有 | 9/9 | 有 |
| `tab-bar` | [已接入](../packages/ui/src/tab-bar/index.ts) | [1](../packages/ui/src/tab-bar/__tests__/selection.test.tsx) | 有/有 | 12/12 | 有 |
| `table` | [已接入](../packages/ui/src/table/index.ts) | [20](../packages/ui/src/table/__tests__/Table.test.tsx) | 有/有 | 26/26 | 有 |
| `tabs` | [已接入](../packages/ui/src/tabs/index.ts) | [1](../packages/ui/src/tabs/__tests__/tabs.test.tsx) | 有/有 | 12/12 | 有 |
| `tag` | [已接入](../packages/ui/src/tag/index.ts) | [1](../packages/ui/src/tag/__tests__/feedback.test.tsx) | 有/有 | 8/8 | 有 |
| `textarea` | [已接入](../packages/ui/src/textarea/index.ts) | [3](../packages/ui/src/textarea/__tests__/native.test.tsx) | 有/有 | 12/12 | 有 |
| `theme-provider` | [已接入](../packages/ui/src/theme-provider/index.ts) | [1](../packages/ui/src/theme-provider/__tests__/scope.test.tsx) | 有/有 | 3/3 | 有 |
| `themes` | [已接入](../packages/ui/src/themes/index.ts) | [2](../packages/ui/src/themes/__tests__/conversion.test.tsx) | 有/有 | 5/5 | 有 |
| `time` | [已接入](../packages/ui/src/time/index.ts) | [15](../packages/ui/src/time/__tests__/ampm.test.ts) | 有/有 | 15/15 | 有 |
| `time-range` | [已接入](../packages/ui/src/time-range/index.ts) | [2](../packages/ui/src/time-range/__tests__/field.test.tsx) | 有/有 | 18/18 | 有 |
| `timeline` | [已接入](../packages/ui/src/timeline/index.ts) | [1](../packages/ui/src/timeline/__tests__/timeline.test.tsx) | 有/有 | 8/8 | 有 |
| `tooltip` | [已接入](../packages/ui/src/tooltip/index.ts) | [1](../packages/ui/src/tooltip/__tests__/tooltip.test.tsx) | 有/有 | 9/9 | 有 |
| `trigger` | [已接入](../packages/ui/src/trigger/index.ts) | [7](../packages/ui/src/trigger/__tests__/external-reference.test.tsx) | 有/有 | 6/6 | 有 |
| `upload` | [已接入](../packages/ui/src/upload/index.ts) | [13](../packages/ui/src/upload/__tests__/activity.test.tsx) | 有/有 | 24/24 | 有 |
| `verification-code` | [已接入](../packages/ui/src/verification-code/index.ts) | [2](../packages/ui/src/verification-code/__tests__/direct.test.tsx) | 有/有 | 8/8 | 有 |
| `watermark` | [已接入](../packages/ui/src/watermark/index.ts) | [1](../packages/ui/src/watermark/__tests__/watermark.test.tsx) | 有/有 | 7/7 | 有 |

## 计数说明

- 入口组包括配置和语言等非可视模块，不能与文档菜单数、JS 导出值数或子组件数直接相加。
- 跨目录共用测试按实际导入定位：Col 位于 Row 测试中；Cedar TimeRange 位于 Time 家族测试中；Maple HighlighterProvider 位于 Code 集成测试中。
- 示例只计组件目录中有明确 zh-CN / en-US 后缀的 TSX 文件。这里的文件存在记录与网页复制验收分别维护。
- 未参加组件注册的公开子路径随其所属入口验证构建和包消费。组件注册组数按 Vue 当前注册表统计。
