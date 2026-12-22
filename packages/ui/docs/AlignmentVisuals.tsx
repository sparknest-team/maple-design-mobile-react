import img01 from "./assets/alignment/01-maple-cell-in-card-solution.png";
import img02 from "./assets/alignment/02-maple-form-cell-mode-mismatch.png";
import img03 from "./assets/alignment/03-maple-standalone-containers.png";
import img04 from "./assets/alignment/04-maple-section-plain-asymmetry.png";
import img05 from "./assets/alignment/05-cedar-click-edit-vs-readpretty.png";
import img06 from "./assets/alignment/06-cedar-containers-and-nested-list.png";

const scenarios = [
  {
    id: "nested-bleed",
    src: img01,
    zhTitle: "场景对照 1：Card 开启 flush 内嵌 Cell 与满宽水波纹",
    enTitle: "Scenario 1: Explicit Card flush & Full-Width Ripple for Nested Cell",
    zhCaption: "对比未开 flush 双重缩进（32px）、仅设 padding: 0（水波纹被父级截断）与开启 <Card flush>（满宽水波纹 + 16px 文字基准线 + 零跨组件耦合）。",
    enCaption: "Compares double indent without flush (32px), naive padding: 0 (clipped ripple), and explicit <Card flush> (full-width ripple + 16px text keyline + zero coupling).",
  },
  {
    id: "form-cell-mode",
    src: img02,
    zhTitle: "场景对照 2：表单 Cell 模式与 editMode=\"popup\" 零内缩对齐",
    enTitle: "Scenario 2: Form Cell Mode & Zero-Inset editMode=\"popup\"",
    zhCaption: "Form 作为纯流式布局层配合外层 16px 容器与 Cell 对齐，且弹窗触发区水平 padding 归零以对齐 Input(standard) 与 readPretty。",
    enCaption: "Form acts as a pure flow wrapper aligned to Cell at 16px, while popup triggers use 0px inline padding to match Input(standard) and readPretty.",
  },
  {
    id: "standalone-containers",
    src: img03,
    zhTitle: "场景对照 3：独立表面容器统一 16px 横向基准线",
    enTitle: "Scenario 3: Unified 16px Keyline Across Standalone Surface Containers",
    zhCaption: "Card、Section(outline)、Cell、List(md) 与 Collapse 默认档位统一锁定在 16px 垂直基准线上。",
    enCaption: "Card, Section(outline), Cell, List(md), and Collapse share a single 16px default horizontal inset.",
  },
  {
    id: "section-plain",
    src: img04,
    zhTitle: "场景对照 4：Section(plain) 无边框分组左右对称 0px",
    enTitle: "Scenario 4: Symmetric 0px Inline Edges on Section(plain)",
    zhCaption: "移除 plain 变体历史右侧 12px 内缩，使标题右侧操作区与下方表单项右侧控件完全平齐。",
    enCaption: "Removes the legacy 12px trailing inset on plain sections so header actions align flush with form controls below.",
  },
  {
    id: "cedar-click-edit",
    src: img05,
    zhTitle: "场景对照 5：Cedar 原位点击编辑（click / dblclick）负边距胶囊",
    enTitle: "Scenario 5: Cedar Click-Edit Negative-Bleed Hover Capsule",
    zhCaption: "通过 margin-inline: -8px 与 padding: 0 8px 让悬停胶囊向外扩展，保证值文本与 readPretty 只读行锁定在 0px 基准线。",
    enCaption: "Expands the hover capsule outward via margin-inline: -8px and padding: 0 8px so text stays locked to the 0px readPretty keyline.",
  },
  {
    id: "cedar-containers",
    src: img06,
    zhTitle: "场景对照 6：Cedar 独立容器对齐与 Card 开启 flush 内嵌无边框 List",
    enTitle: "Scenario 6: Cedar Standalone Containers & Card flush with Borderless List",
    zhCaption: "桌面端 Collapse、List(md)、Card 统一 16px 基准线，且开启 <Card flush> 后无边框 List 通栏贴边对齐 16px。",
    enCaption: "Unifies desktop Collapse, List(md), and Card at 16px while <Card flush> lets borderless List rows span edge-to-edge.",
  },
] as const;

export function AlignmentVisuals({ english }: { english: boolean }) {
  return (
    <section className="example-card" aria-labelledby="alignment-visual-scenarios">
      <h2 id="alignment-visual-scenarios" className="ds-md-heading ds-md-h2">
        {english ? "Visual Scenario Comparisons (Before vs. After)" : "设计场景视觉对照（修复前 vs 统一对齐后）"}
      </h2>
      <div style={{ display: "grid", gap: 24 }}>
        {scenarios.map((item) => (
          <figure key={item.id} style={{ margin: 0 }}>
            <h3 className="ds-md-heading ds-md-h3" style={{ marginTop: 0 }}>
              {english ? item.enTitle : item.zhTitle}
            </h3>
            <img
              src={item.src}
              alt={english ? item.enTitle : item.zhTitle}
              loading="lazy"
              style={{
                width: "100%",
                display: "block",
                borderRadius: 8,
                border: "1px solid var(--site-line, #e5e6eb)",
              }}
            />
            <figcaption style={{ marginTop: 8, fontSize: 13.5, color: "var(--site-muted, #4e5969)" }}>
              {english ? item.enCaption : item.zhCaption}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
