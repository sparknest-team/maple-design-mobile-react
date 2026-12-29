import { useState, type ReactNode } from "react";
import { DemoSource } from "@sparknest/ui-doc-preview-react";
import {
  alarmPracticeRoute,
  approvalPracticeRoute,
  cardPracticeRoute,
  dashboardPracticeRoute,
  detailPracticeRoute,
  docsHref,
  formPracticeRoute,
  listPracticeRoute,
  practicesRoute,
  resultPracticeRoute,
  schedulePracticeRoute,
  strategyPracticeRoute,
  warehousePracticeRoute,
} from "./doc-routes";

import EnglishDashboard from "./practices/dashboard/ProjectDashboard.en-US";
import ChineseDashboard from "./practices/dashboard/ProjectDashboard.zh-CN";
import englishDashboardSource from "./practices/dashboard/ProjectDashboard.en-US.tsx?raw";
import chineseDashboardSource from "./practices/dashboard/ProjectDashboard.zh-CN.tsx?raw";
import englishDashboardGuide from "./practices/dashboard/guide.en-US.md?raw";
import chineseDashboardGuide from "./practices/dashboard/guide.zh-CN.md?raw";

import EnglishList from "./practices/list/ProjectList.en-US";
import ChineseList from "./practices/list/ProjectList.zh-CN";
import englishListSource from "./practices/list/ProjectList.en-US.tsx?raw";
import chineseListSource from "./practices/list/ProjectList.zh-CN.tsx?raw";
import englishListGuide from "./practices/list/guide.en-US.md?raw";
import chineseListGuide from "./practices/list/guide.zh-CN.md?raw";

import EnglishCards from "./practices/card/ProjectCards.en-US";
import ChineseCards from "./practices/card/ProjectCards.zh-CN";
import englishCardsSource from "./practices/card/ProjectCards.en-US.tsx?raw";
import chineseCardsSource from "./practices/card/ProjectCards.zh-CN.tsx?raw";
import englishCardsGuide from "./practices/card/guide.en-US.md?raw";
import chineseCardsGuide from "./practices/card/guide.zh-CN.md?raw";

import EnglishDetail from "./practices/detail/ProjectDetail.en-US";
import ChineseDetail from "./practices/detail/ProjectDetail.zh-CN";
import englishDetailSource from "./practices/detail/ProjectDetail.en-US.tsx?raw";
import chineseDetailSource from "./practices/detail/ProjectDetail.zh-CN.tsx?raw";
import englishDetailGuide from "./practices/detail/guide.en-US.md?raw";
import chineseDetailGuide from "./practices/detail/guide.zh-CN.md?raw";

import EnglishForm from "./practices/form/ProjectApplication.en-US";
import ChineseForm from "./practices/form/ProjectApplication.zh-CN";
import englishFormSource from "./practices/form/ProjectApplication.en-US.tsx?raw";
import chineseFormSource from "./practices/form/ProjectApplication.zh-CN.tsx?raw";
import englishFormGuide from "./practices/form/guide.en-US.md?raw";
import chineseFormGuide from "./practices/form/guide.zh-CN.md?raw";

import EnglishResult from "./practices/result/ProjectResult.en-US";
import ChineseResult from "./practices/result/ProjectResult.zh-CN";
import englishResultSource from "./practices/result/ProjectResult.en-US.tsx?raw";
import chineseResultSource from "./practices/result/ProjectResult.zh-CN.tsx?raw";
import englishResultGuide from "./practices/result/guide.en-US.md?raw";
import chineseResultGuide from "./practices/result/guide.zh-CN.md?raw";

import EnglishAlarm from "./practices/alarm/ProjectAlarm.en-US";
import ChineseAlarm from "./practices/alarm/ProjectAlarm.zh-CN";
import englishAlarmSource from "./practices/alarm/ProjectAlarm.en-US.tsx?raw";
import chineseAlarmSource from "./practices/alarm/ProjectAlarm.zh-CN.tsx?raw";
import englishAlarmGuide from "./practices/alarm/guide.en-US.md?raw";
import chineseAlarmGuide from "./practices/alarm/guide.zh-CN.md?raw";

import EnglishApproval from "./practices/approval/ProjectApproval.en-US";
import ChineseApproval from "./practices/approval/ProjectApproval.zh-CN";
import englishApprovalSource from "./practices/approval/ProjectApproval.en-US.tsx?raw";
import chineseApprovalSource from "./practices/approval/ProjectApproval.zh-CN.tsx?raw";
import englishApprovalGuide from "./practices/approval/guide.en-US.md?raw";
import chineseApprovalGuide from "./practices/approval/guide.zh-CN.md?raw";

import EnglishWarehouse from "./practices/warehouse/ProjectWarehouse.en-US";
import ChineseWarehouse from "./practices/warehouse/ProjectWarehouse.zh-CN";
import englishWarehouseSource from "./practices/warehouse/ProjectWarehouse.en-US.tsx?raw";
import chineseWarehouseSource from "./practices/warehouse/ProjectWarehouse.zh-CN.tsx?raw";
import englishWarehouseGuide from "./practices/warehouse/guide.en-US.md?raw";
import chineseWarehouseGuide from "./practices/warehouse/guide.zh-CN.md?raw";

import EnglishStrategy from "./practices/strategy/ProjectStrategy.en-US";
import ChineseStrategy from "./practices/strategy/ProjectStrategy.zh-CN";
import englishStrategySource from "./practices/strategy/ProjectStrategy.en-US.tsx?raw";
import chineseStrategySource from "./practices/strategy/ProjectStrategy.zh-CN.tsx?raw";
import englishStrategyGuide from "./practices/strategy/guide.en-US.md?raw";
import chineseStrategyGuide from "./practices/strategy/guide.zh-CN.md?raw";

import EnglishSchedule from "./practices/schedule/ProjectSchedule.en-US";
import ChineseSchedule from "./practices/schedule/ProjectSchedule.zh-CN";
import englishScheduleSource from "./practices/schedule/ProjectSchedule.en-US.tsx?raw";
import chineseScheduleSource from "./practices/schedule/ProjectSchedule.zh-CN.tsx?raw";
import englishScheduleGuide from "./practices/schedule/guide.en-US.md?raw";
import chineseScheduleGuide from "./practices/schedule/guide.zh-CN.md?raw";

type PracticeCategory = "base" | "domain";

interface LocaleExample {
  demo: any;
  guide: string;
  source: string;
  tag: string;
  title: string;
  summary: string;
  components: string[];
}

const examples: Record<string, { category: PracticeCategory; "en-US": LocaleExample; "zh-CN": LocaleExample }> = {
  [dashboardPracticeRoute]: {
    category: "base",
    "en-US": {
      demo: EnglishDashboard,
      guide: englishDashboardGuide,
      source: englishDashboardSource,
      tag: "KPI",
      title: "Operations dashboard",
      summary: "Notice bar, pull-to-refresh 2x2 KPI grid and quick task completion.",
      components: ["NoticeBar", "PullRefresh", "Statistic", "ProgressGroup"],
    },
    "zh-CN": {
      demo: ChineseDashboard,
      guide: chineseDashboardGuide,
      source: chineseDashboardSource,
      tag: "看板",
      title: "工作台看板",
      summary: "值班通知栏、下拉刷新 2×2 指标宫格与待办快捷处置。",
      components: ["NoticeBar", "PullRefresh", "Statistic", "ProgressGroup"],
    },
  },
  [listPracticeRoute]: {
    category: "base",
    "en-US": {
      demo: EnglishList,
      guide: englishListGuide,
      source: englishListSource,
      tag: "List",
      title: "Query list",
      summary: "Mobile search, status tabs, swipe-to-archive and bottom creation sheet.",
      components: ["Search", "Tabs", "SwipeCell", "Popup"],
    },
    "zh-CN": {
      demo: ChineseList,
      guide: chineseListGuide,
      source: chineseListSource,
      tag: "列表",
      title: "查询列表页",
      summary: "顶部搜索、状态标签切换、左滑快捷操作与底部筛选弹层。",
      components: ["Search", "Tabs", "SwipeCell", "Popup"],
    },
  },
  [cardPracticeRoute]: {
    category: "base",
    "en-US": {
      demo: EnglishCards,
      guide: englishCardsGuide,
      source: englishCardsSource,
      tag: "Cards",
      title: "Resource cards",
      summary: "Single-column device load cards with ActionSheet remote commands.",
      components: ["Search", "Card", "Progress", "ActionSheet"],
    },
    "zh-CN": {
      demo: ChineseCards,
      guide: chineseCardsGuide,
      source: chineseCardsSource,
      tag: "卡片",
      title: "资源卡片页",
      summary: "单列高可读场站/设备卡片、负载进度与 ActionSheet 快捷控制。",
      components: ["Search", "Card", "Progress", "ActionSheet"],
    },
  },
  [detailPracticeRoute]: {
    category: "base",
    "en-US": {
      demo: EnglishDetail,
      guide: englishDetailGuide,
      source: englishDetailSource,
      tag: "Detail",
      title: "Business detail",
      summary: "Vertical Cell sections, checklist/timeline tabs and SafeArea CTA.",
      components: ["Steps", "Section", "Cell", "Timeline", "SafeArea"],
    },
    "zh-CN": {
      demo: ChineseDetail,
      guide: chineseDetailGuide,
      source: chineseDetailSource,
      tag: "详情",
      title: "业务详情页",
      summary: "Section + Cell 纵向分组、核验清单/时间线切换与安全区底栏。",
      components: ["Steps", "Section", "Cell", "Timeline", "SafeArea"],
    },
  },
  [formPracticeRoute]: {
    category: "base",
    "en-US": {
      demo: EnglishForm,
      guide: englishFormGuide,
      source: englishFormSource,
      tag: "Form",
      title: "Multi-step project form",
      summary: "Short mobile steps, draft recovery and in-place retry on weak networks.",
      components: ["Steps", "Form", "PeopleSelect", "DateRange", "Result"],
    },
    "zh-CN": {
      demo: ChineseForm,
      guide: chineseFormGuide,
      source: chineseFormSource,
      tag: "表单",
      title: "分步表单页",
      summary: "移动端分步录入、人员与日期弹层选择、草稿恢复与提交重试。",
      components: ["Steps", "Form", "PeopleSelect", "DateRange", "Result"],
    },
  },
  [resultPracticeRoute]: {
    category: "base",
    "en-US": {
      demo: EnglishResult,
      guide: englishResultGuide,
      source: englishResultSource,
      tag: "Result",
      title: "Results and recovery",
      summary: "Receipt feedback, offline retry, 403 access request and empty states.",
      components: ["Tabs", "Result", "Empty", "Button"],
    },
    "zh-CN": {
      demo: ChineseResult,
      guide: chineseResultGuide,
      source: chineseResultSource,
      tag: "反馈",
      title: "结果与异常页",
      summary: "全屏操作结果、弱网失败重试、403 权限申请与空状态引导。",
      components: ["Tabs", "Result", "Empty", "Button"],
    },
  },
  [alarmPracticeRoute]: {
    category: "domain",
    "en-US": {
      demo: EnglishAlarm,
      guide: englishAlarmGuide,
      source: englishAlarmSource,
      tag: "Ops",
      title: "Alarms and tickets",
      summary: "Urgent P0 banner, swipe-to-accept, field photo upload and reassignment.",
      components: ["NoticeBar", "SwipeCell", "Popup", "Upload", "PeopleSelect", "Timeline"],
    },
    "zh-CN": {
      demo: ChineseAlarm,
      guide: chineseAlarmGuide,
      source: chineseAlarmSource,
      tag: "运维",
      title: "告警与工单运维",
      summary: "紧急告警提醒、左滑一键接单、Popup 现场拍照上报与转派。",
      components: ["NoticeBar", "SwipeCell", "Popup", "Upload", "PeopleSelect", "Timeline"],
    },
  },
  [approvalPracticeRoute]: {
    category: "domain",
    "en-US": {
      demo: EnglishApproval,
      guide: englishApprovalGuide,
      source: englishApprovalSource,
      tag: "Flow",
      title: "Approvals and workflows",
      summary: "Pending/processed tabs, popup summary review and mandatory reject note.",
      components: ["Tabs", "Popup", "Steps", "Cell", "Textarea"],
    },
    "zh-CN": {
      demo: ChineseApproval,
      guide: chineseApprovalGuide,
      source: chineseApprovalSource,
      tag: "流程",
      title: "审批与流程流转",
      summary: "待审/已审切换、单据详情弹层、流程步骤与一键通过/驳回。",
      components: ["Tabs", "Popup", "Steps", "Cell", "Textarea"],
    },
  },
  [warehousePracticeRoute]: {
    category: "domain",
    "en-US": {
      demo: EnglishWarehouse,
      guide: englishWarehouseGuide,
      source: englishWarehouseSource,
      tag: "WMS",
      title: "Warehouse and asset flow",
      summary: "Barcode/SN scan verification, outbound counts and exception sheet.",
      components: ["Search", "Statistic", "Cell", "ActionSheet"],
    },
    "zh-CN": {
      demo: ChineseWarehouse,
      guide: chineseWarehouseGuide,
      source: chineseWarehouseSource,
      tag: "资产",
      title: "仓配与资产流转",
      summary: "出入库任务单、模拟扫码录入 SN 码、数量核验与异常上报。",
      components: ["Search", "Statistic", "Cell", "ActionSheet"],
    },
  },
  [strategyPracticeRoute]: {
    category: "domain",
    "en-US": {
      demo: EnglishStrategy,
      guide: englishStrategyGuide,
      source: englishStrategySource,
      tag: "Policy",
      title: "Category tree and policy config",
      summary: "Cascader cluster selector, inline rule switches and slider tuning.",
      components: ["Cascader", "Switch", "Popup", "Slider"],
    },
    "zh-CN": {
      demo: ChineseStrategy,
      guide: chineseStrategyGuide,
      source: chineseStrategySource,
      tag: "配置",
      title: "树形分类与策略配置",
      summary: "Cascader 级联定位设备组、策略行内开关与阈值弹层微调。",
      components: ["Cascader", "Switch", "Popup", "Slider"],
    },
  },
  [schedulePracticeRoute]: {
    category: "domain",
    "en-US": {
      demo: EnglishSchedule,
      guide: englishScheduleGuide,
      source: englishScheduleSource,
      tag: "Shift",
      title: "Inspection scheduling",
      summary: "Daily shift switcher, station checklist and handwritten Signature.",
      components: ["RadioGroup", "Checkbox", "Popup", "Signature"],
    },
    "zh-CN": {
      demo: ChineseSchedule,
      guide: chineseScheduleGuide,
      source: chineseScheduleSource,
      tag: "排期",
      title: "巡检计划与排期",
      summary: "班次日期快切、今日巡检点位打卡核验与 Signature 手写签字交接。",
      components: ["RadioGroup", "Checkbox", "Popup", "Signature"],
    },
  },
};

function renderInline(text: string): ReactNode[] {
  return text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g).map((part, index) => {
    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code key={index} className="ds-md-code">
          {part.slice(1, -1)}
        </code>
      );
    }
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={index}>{part.slice(2, -2)}</strong>;
    }
    return part;
  });
}

function renderGuideBlocks(markdown: string) {
  const blocks = markdown.trim().split(/\n\n+/).slice(1);
  return blocks.map((block, index) => {
    const trimmed = block.trim();
    if (trimmed.startsWith("```demo")) {
      return null;
    }
    if (trimmed.startsWith("## ")) {
      return (
        <h2 key={index} id={`practice-section-${index}`} className="ds-md-heading ds-md-h2">
          {trimmed.slice(3)}
        </h2>
      );
    }
    if (trimmed.startsWith("|")) {
      const rows = trimmed
        .split("\n")
        .map((row) => row.trim())
        .filter((row) => row.startsWith("|") && !/^\|[\s-|]+\|$/.test(row))
        .map((row) =>
          row
            .slice(1, -1)
            .split("|")
            .map((cell) => cell.trim()),
        );
      const [head, ...body] = rows;
      if (!head) return null;
      return (
        <div key={index} className="component-api-table">
          <table className="ds-md-table">
            <thead>
              <tr>
                {head.map((cell, cellIndex) => (
                  <th key={cellIndex}>{renderInline(cell)}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {body.map((row, rowIndex) => (
                <tr key={rowIndex}>
                  {row.map((cell, cellIndex) => (
                    <td key={cellIndex}>{renderInline(cell)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    }
    if (/^\d+\.\s/.test(trimmed)) {
      const items = trimmed.split("\n").map((line) => line.replace(/^\d+\.\s+/, ""));
      return (
        <ol key={index}>
          {items.map((item, itemIndex) => (
            <li key={itemIndex}>{renderInline(item)}</li>
          ))}
        </ol>
      );
    }
    if (trimmed.startsWith("- ")) {
      const items = trimmed.split("\n").map((line) => line.replace(/^\s*-\s+/, ""));
      return (
        <ul key={index}>
          {items.map((item, itemIndex) => (
            <li key={itemIndex}>{renderInline(item)}</li>
          ))}
        </ul>
      );
    }
    return <p key={index}>{renderInline(trimmed)}</p>;
  });
}

export function PracticesOutline({
  english,
  route,
  activeId,
}: {
  english: boolean;
  route: string;
  activeId?: string;
}) {
  const language = english ? "en-US" : "zh-CN";
  const example = Object.hasOwn(examples, route) ? examples[route][language] : undefined;
  if (!example) return null;
  const headings = example.guide
    .trim()
    .split(/\n\n+/)
    .slice(1)
    .flatMap((block, index) => {
      const trimmed = block.trim();
      return trimmed.startsWith("## ") ? [{ id: `practice-section-${index}`, title: trimmed.slice(3) }] : [];
    });
  if (!headings.length) return null;
  return (
    <>
      <p className="toc-title">{english ? "On this page" : "本页目录"}</p>
      {headings.map(heading => (
        <a key={heading.id} href={"#" + heading.id} className={activeId === heading.id ? "active" : undefined}>
          {heading.title}
        </a>
      ))}
    </>
  );
}

export function PracticesPage({ english, route }: { english: boolean; route: string }) {
  const language = english ? "en-US" : "zh-CN";
  const [filter, setFilter] = useState<"all" | PracticeCategory>("all");
  const path = Object.hasOwn(examples, route) ? route : undefined;
  const example = path ? examples[path][language] : undefined;

  if (!example || !path) {
    const entries = Object.entries(examples).filter(([, item]) => filter === "all" || item.category === filter);
    return (
      <main className="ds-md-doc" lang={language}>
        <h1 className="ds-md-heading ds-md-h1">
          {english ? "Mobile Business Scenarios & Best Practices" : "移动端业务场景与最佳实践"}
        </h1>
        <p>
          {english
            ? "Touch-native mobile workflows distilled from real field-operations, approval, warehouse, policy, and inspection pages. Every example uses Maple components exclusively."
            : "面向现场运维、移动审批、仓配作业与日常管理的 11 类高频移动端页面范式，与桌面端 Cedar 保持业务分类一致，交互全部基于 Maple 触控原生组件实现。"}
        </p>
        <div style={{ marginBottom: 16, display: "flex", gap: 8, flexWrap: "wrap" }}>
          {([
            { value: "all", label: english ? "All (11)" : "全部 (11)" },
            { value: "base", label: english ? "Core Base (6)" : "通用基础 (6)" },
            { value: "domain", label: english ? "Operations (5)" : "核心业务 (5)" },
          ] as const).map((tab) => (
            <button
              key={tab.value}
              type="button"
              className="drawer-tool-pill"
              aria-pressed={filter === tab.value}
              onClick={() => setFilter(tab.value)}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
            gap: 16,
            marginBottom: 24,
          }}
        >
          {entries.map(([url, details]) => {
            const item = details[language];
            return (
              <div
                key={url}
                style={{
                  border: "1px solid var(--mp-sys-color-border-default, rgba(128,128,128,0.22))",
                  borderRadius: 12,
                  padding: 16,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  gap: 12,
                }}
              >
                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, marginBottom: 8 }}>
                    <a className="ds-md-link" data-docs-link href={docsHref(url, language)} style={{ fontWeight: 600, fontSize: 16 }}>
                      {item.title}
                    </a>
                    <span style={{ fontSize: 12, opacity: 0.72 }}>
                      {item.tag}
                    </span>
                  </div>
                  <p style={{ margin: 0, fontSize: 13, opacity: 0.85 }}>{item.summary}</p>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                  {item.components.map((comp) => (
                    <code key={comp} className="ds-md-code" style={{ fontSize: 12 }}>
                      {comp}
                    </code>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
        <h2 className="ds-md-heading ds-md-h2">
          {english ? "Mobile design principles" : "移动端核心设计准则"}
        </h2>
        <ol>
          <li>
            {english
              ? renderInline("**Replace desktop chrome with touch gestures**: Use `PullRefresh` for data reload, `SwipeCell` for row actions, bottom `Popup` / `ActionSheet` for contextual drawers, and `Cascader` instead of side-by-side directory trees.")
              : renderInline("**用触控组件替代桌面布局**：列表刷新用 `PullRefresh`，快捷行操作用 `SwipeCell` 左滑，上下文筛选与处置用底部 `Popup` / `ActionSheet`，高频创建入口用 `Fab`，层级选择用 `Cascader` / `Picker` 替代左侧树。")}
          </li>
          <li>
            {english
              ? renderInline("**Single-column readability & thumb-zone CTAs**: Organize record attributes vertically with `Section` + `Cell`, and anchor primary actions inside `SafeArea` at the bottom.")
              : renderInline("**单列高可读与拇指热区**：移动端严禁照搬多列宽表与密集内联表单，资料展示按 `Section` + `Cell` 纵向分组，主操作下沉至底部并配合 `SafeArea` 留白。")}
          </li>
          <li>
            {english
              ? renderInline("**Field-ready capabilities**: Combine `Upload` for photo evidence, `Signature` for inspection sign-offs, `PeopleSelect` for reassignments, and barcode/SN verification.")
              : renderInline("**现场作业能力闭环**：结合 `Upload`（现场拍照凭证）、`Signature`（巡检交接手写签字）、`PeopleSelect`（指派转办）与快捷扫码录入，贴合真实一线移动工作流。")}
          </li>
        </ol>
      </main>
    );
  }

  const projectHref = (page: string, id: string) => docsHref(page, language) + "?" + new URLSearchParams({ project: id });
  const detailHref = (id: string) => projectHref(detailPracticeRoute, id);
  const routeKey = language + window.location.search;
  const Demo = example.demo;

  function renderExample() {
    switch (path) {
      case formPracticeRoute: {
        const FormDemo = examples[path][language].demo;
        return (
          <FormDemo
            key={routeKey}
            detailHref={detailHref}
            resultHref={(id: string) => projectHref(resultPracticeRoute, id)}
          />
        );
      }
      case resultPracticeRoute: {
        const ResultDemo = examples[path][language].demo;
        return (
          <ResultDemo
            key={routeKey}
            detailHref={detailHref}
            listHref={docsHref(listPracticeRoute, language)}
            formHref={docsHref(formPracticeRoute, language)}
            dashboardHref={docsHref(dashboardPracticeRoute, language)}
          />
        );
      }
      case detailPracticeRoute: {
        const DetailDemo = examples[path][language].demo;
        return <DetailDemo key={routeKey} listHref={docsHref(listPracticeRoute, language)} />;
      }
      case dashboardPracticeRoute:
      case cardPracticeRoute:
      case listPracticeRoute: {
        const LinkedDemo = examples[path][language].demo;
        return <LinkedDemo key={routeKey} detailHref={detailHref} />;
      }
      default:
        return <Demo key={routeKey} />;
    }
  }

  return (
    <main className="ds-md-doc" lang={language}>
      <h1 className="ds-md-heading ds-md-h1">{example.title}</h1>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginBottom: 16 }}>
        <a className="ds-md-link" data-docs-link href={docsHref(practicesRoute, language)}>
          {english ? "All Scenarios" : "全部场景"}
        </a>
        {Object.entries(examples)
          .filter(([url]) => url !== path)
          .map(([url, details]) => (
            <a key={url} className="ds-md-link" data-docs-link href={docsHref(url, language)}>
              {details[language].title}
            </a>
          ))}
      </div>
      {renderGuideBlocks(example.guide)}
      <section className="example-card">
        {renderExample()}
        <DemoSource locale={language} source={example.source} collapsible />
      </section>
    </main>
  );
}
