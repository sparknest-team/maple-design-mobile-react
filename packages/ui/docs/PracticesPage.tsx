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
      title: "Mobile Operations Board",
      summary: "Pull-to-refresh mobile ops board with NoticeBar alerts, 2x2 KPI grid, and one-tap dispatch.",
      components: ["PullRefresh", "NoticeBar", "Statistic", "ProgressGroup"],
    },
    "zh-CN": {
      demo: ChineseDashboard,
      guide: chineseDashboardGuide,
      source: chineseDashboardSource,
      title: "移动工作台看板",
      summary: "下拉刷新移动值班看板，集成滚动通知栏、2x2 指标卡与待办快捷接单。",
      components: ["PullRefresh", "NoticeBar", "Statistic", "ProgressGroup"],
    },
  },
  [listPracticeRoute]: {
    category: "base",
    "en-US": {
      demo: EnglishList,
      guide: englishListGuide,
      source: englishListSource,
      title: "Mobile Search List",
      summary: "Touch-first station list with Search bar, SwipeCell actions, and bottom Popup editing.",
      components: ["Search", "SwipeCell", "Popup", "Empty"],
    },
    "zh-CN": {
      demo: ChineseList,
      guide: chineseListGuide,
      source: chineseListSource,
      title: "移动查询列表页",
      summary: "顶部搜索加状态胶囊过滤，配合左滑快捷操作与底部半屏弹层原位编辑。",
      components: ["Search", "SwipeCell", "Popup", "Empty"],
    },
  },
  [cardPracticeRoute]: {
    category: "base",
    "en-US": {
      demo: EnglishCards,
      guide: englishCardsGuide,
      source: englishCardsSource,
      title: "Mobile Resource Cards",
      summary: "Single-column equipment cards with live load bars, dispatch switches, and telemetry sheet.",
      components: ["Card", "Progress", "Switch", "Popup"],
    },
    "zh-CN": {
      demo: ChineseCards,
      guide: chineseCardsGuide,
      source: chineseCardsSource,
      title: "移动资源卡片页",
      summary: "单列高可读设备卡片流，承载功率水位、在线并网开关与底部遥测弹层。",
      components: ["Card", "Progress", "Switch", "Popup"],
    },
  },
  [detailPracticeRoute]: {
    category: "base",
    "en-US": {
      demo: EnglishDetail,
      guide: englishDetailGuide,
      source: englishDetailSource,
      title: "Mobile Business Detail",
      summary: "Full-title vertical PageHeader, vertical 4-stage Steps, Cell metadata, and audit Timeline.",
      components: ["PageHeader", "Steps", "Cell", "Timeline"],
    },
    "zh-CN": {
      demo: ChineseDetail,
      guide: chineseDetailGuide,
      source: chineseDetailSource,
      title: "移动业务详情页",
      summary: "完整标题纵向页头、4 阶段纵向步骤条、单元格档案与审计时间线留痕。",
      components: ["PageHeader", "Steps", "Cell", "Timeline"],
    },
  },
  [formPracticeRoute]: {
    category: "base",
    "en-US": {
      demo: EnglishForm,
      guide: englishFormGuide,
      source: englishFormSource,
      title: "Mobile Step Form",
      summary: "3-step bottom-labelled horizontal Steps, horizontal cell Form, draft recovery, and weak-network retry.",
      components: ["Steps", "Form", "PeopleSelect", "Result"],
    },
    "zh-CN": {
      demo: ChineseForm,
      guide: chineseFormGuide,
      source: chineseFormSource,
      title: "移动分步表单页",
      summary: "3 步上圆标下居中标题步骤条、水平分隔线表单、草稿恢复与弱网原地重试。",
      components: ["Steps", "Form", "PeopleSelect", "Result"],
    },
  },
  [resultPracticeRoute]: {
    category: "base",
    "en-US": {
      demo: EnglishResult,
      guide: englishResultGuide,
      source: englishResultSource,
      title: "Mobile Results & Recovery",
      summary: "Scrollable capsule Tabs switching between receipts, degraded rollout, 403 access, and 500 retry.",
      components: ["Tabs", "Result", "Cell", "Button"],
    },
    "zh-CN": {
      demo: ChineseResult,
      guide: chineseResultGuide,
      source: chineseResultSource,
      title: "结果与异常页",
      summary: "可横向滚动胶囊页签切换成功回执、弱网降级、403 权限申请与 500 故障自愈。",
      components: ["Tabs", "Result", "Cell", "Button"],
    },
  },
  [alarmPracticeRoute]: {
    category: "domain",
    "en-US": {
      demo: EnglishAlarm,
      guide: englishAlarmGuide,
      source: englishAlarmSource,
      title: "Field Incident Dispatch",
      summary: "On-site P0/P1 alarm feed with ActionSheet quick triage and bottom Popup repair log closure.",
      components: ["NoticeBar", "ActionSheet", "Popup", "Timeline"],
    },
    "zh-CN": {
      demo: ChineseAlarm,
      guide: chineseAlarmGuide,
      source: chineseAlarmSource,
      title: "移动告警与现场排障",
      summary: "一线工程师掌上告警流，结合 ActionSheet 快速接单与底部弹层排障结单。",
      components: ["NoticeBar", "ActionSheet", "Popup", "Timeline"],
    },
  },
  [approvalPracticeRoute]: {
    category: "domain",
    "en-US": {
      demo: EnglishApproval,
      guide: englishApprovalGuide,
      source: englishApprovalSource,
      title: "Mobile Approvals",
      summary: "Thumb-friendly approval cards with vertical sign-off Steps, rejection Popup, and SafeArea actions.",
      components: ["Tabs", "Steps", "Popup", "SafeArea"],
    },
    "zh-CN": {
      demo: ChineseApproval,
      guide: chineseApprovalGuide,
      source: chineseApprovalSource,
      title: "移动审批与流程流转",
      summary: "单手友好的移动签批工作台，采用纵向审批步骤条、驳回意见弹层与安全区主操作。",
      components: ["Tabs", "Steps", "Popup", "SafeArea"],
    },
  },
  [warehousePracticeRoute]: {
    category: "domain",
    "en-US": {
      demo: EnglishWarehouse,
      guide: englishWarehouseGuide,
      source: englishWarehouseSource,
      title: "Depot Asset Handover",
      summary: "Mobile spare-parts stock check, simulated barcode scan inbound, and Popup outbound transfer.",
      components: ["Statistic", "Progress", "SwipeCell", "Popup"],
    },
    "zh-CN": {
      demo: ChineseWarehouse,
      guide: chineseWarehouseGuide,
      source: chineseWarehouseSource,
      title: "移动仓配与扫码流转",
      summary: "掌上备件与电池仓位盘点，支持模拟扫码快捷入库与底部弹层领料调拨。",
      components: ["Statistic", "Progress", "SwipeCell", "Popup"],
    },
  },
  [strategyPracticeRoute]: {
    category: "domain",
    "en-US": {
      demo: EnglishStrategy,
      guide: englishStrategyGuide,
      source: englishStrategySource,
      title: "Cluster Policy Tuning",
      summary: "Replaces desktop sidebar trees with mobile Cascader scope selection and Slider Popup tuning.",
      components: ["Cascader", "Switch", "Slider", "Popup"],
    },
    "zh-CN": {
      demo: ChineseStrategy,
      guide: chineseStrategyGuide,
      source: chineseStrategySource,
      title: "移动分类与策略微调",
      summary: "以 Cascader 级联选择器替代桌面左树，配合行内开关与滑块弹层微调集群阈值。",
      components: ["Cascader", "Switch", "Slider", "Popup"],
    },
  },
  [schedulePracticeRoute]: {
    category: "domain",
    "en-US": {
      demo: EnglishSchedule,
      guide: englishScheduleGuide,
      source: englishScheduleSource,
      title: "Field Shift Execution",
      summary: "On-site shift checklist with touch checkboxes and handwritten Signature pad sign-off.",
      components: ["RadioGroup", "Checkbox", "Signature", "Popup"],
    },
    "zh-CN": {
      demo: ChineseSchedule,
      guide: chineseScheduleGuide,
      source: chineseScheduleSource,
      title: "现场巡检排班与签字",
      summary: "现场工程师按班次到站逐项勾选安全核验单，并通过 Signature 手写电子签名归档。",
      components: ["RadioGroup", "Checkbox", "Signature", "Popup"],
    },
  },
};

function renderInline(text: string): ReactNode[] {
  return text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g).map((part, index) => {
    if (part.startsWith("`") && part.endsWith("`")) {
      return <code key={index}>{part.slice(1, -1)}</code>;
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
      const items = trimmed.split("\n").map((line) => line.replace(/^-\s+/, ""));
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
        <h1 className="ds-md-heading ds-md-h1">{english ? "Mobile Business Scenarios & Best Practices" : "移动端业务场景与最佳实践"}</h1>
        <p>
          {english
            ? "11 touch-first mobile page patterns (6 core base patterns + 5 field operations workflows) built with concise Maple React components—preserving full business copy without artificial truncation."
            : "提炼自一线巡检、移动值班与掌上运维的 11 类高频页面范式（6 类通用基础场景 + 5 类核心业务场景），完整保留业务语义文案，充分发挥触控手势、级联弹层与纵向/上下结构步骤条优势。"}
        </p>
        <div style={{ marginBottom: 16, display: "flex", gap: 8, flexWrap: "wrap" }}>
          {([
            { value: "all", label: english ? "All Scenarios (11)" : "全部场景 (11)" },
            { value: "base", label: english ? "Core Base (6)" : "通用基础场景 (6)" },
            { value: "domain", label: english ? "Field Workflows (5)" : "核心业务场景 (5)" },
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
                      {details.category === "base" ? (english ? "Base" : "通用基础") : (english ? "Field" : "核心业务")}
                    </span>
                  </div>
                  <p style={{ margin: 0, fontSize: 13, opacity: 0.85 }}>{item.summary}</p>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                  {item.components.map((comp) => (
                    <code key={comp} style={{ fontSize: 12 }}>
                      {comp}
                    </code>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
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
        return <FormDemo key={routeKey} resultHref={(id: string) => projectHref(resultPracticeRoute, id)} />;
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
