import { DemoSource } from "@sparknest/ui-doc-preview-react";
import { cardPracticeRoute, dashboardPracticeRoute, detailPracticeRoute, docsHref, formPracticeRoute, listPracticeRoute, practicesRoute, resultPracticeRoute } from "./doc-routes";
import EnglishForm from "./practices/form/ProjectApplication.en-US";
import ChineseForm from "./practices/form/ProjectApplication.zh-CN";
import englishFormSource from "./practices/form/ProjectApplication.en-US.tsx?raw";
import chineseFormSource from "./practices/form/ProjectApplication.zh-CN.tsx?raw";
import englishFormGuide from "./practices/form/guide.en-US.md?raw";
import chineseFormGuide from "./practices/form/guide.zh-CN.md?raw";
import EnglishList from "./practices/list/ProjectList.en-US";
import ChineseList from "./practices/list/ProjectList.zh-CN";
import englishListSource from "./practices/list/ProjectList.en-US.tsx?raw";
import chineseListSource from "./practices/list/ProjectList.zh-CN.tsx?raw";
import englishListGuide from "./practices/list/guide.en-US.md?raw";
import chineseListGuide from "./practices/list/guide.zh-CN.md?raw";

import EnglishDetail from "./practices/detail/ProjectDetail.en-US";
import ChineseDetail from "./practices/detail/ProjectDetail.zh-CN";
import englishDetailSource from "./practices/detail/ProjectDetail.en-US.tsx?raw";
import chineseDetailSource from "./practices/detail/ProjectDetail.zh-CN.tsx?raw";
import englishDetailGuide from "./practices/detail/guide.en-US.md?raw";
import chineseDetailGuide from "./practices/detail/guide.zh-CN.md?raw";

import EnglishCards from "./practices/card/ProjectCards.en-US";
import ChineseCards from "./practices/card/ProjectCards.zh-CN";
import englishCardsSource from "./practices/card/ProjectCards.en-US.tsx?raw";
import chineseCardsSource from "./practices/card/ProjectCards.zh-CN.tsx?raw";
import englishCardsGuide from "./practices/card/guide.en-US.md?raw";
import chineseCardsGuide from "./practices/card/guide.zh-CN.md?raw";

import EnglishResult from "./practices/result/ProjectResult.en-US";
import ChineseResult from "./practices/result/ProjectResult.zh-CN";
import englishResultSource from "./practices/result/ProjectResult.en-US.tsx?raw";
import chineseResultSource from "./practices/result/ProjectResult.zh-CN.tsx?raw";
import englishResultGuide from "./practices/result/guide.en-US.md?raw";
import chineseResultGuide from "./practices/result/guide.zh-CN.md?raw";

import EnglishDashboard from "./practices/dashboard/ProjectDashboard.en-US";
import ChineseDashboard from "./practices/dashboard/ProjectDashboard.zh-CN";
import englishDashboardSource from "./practices/dashboard/ProjectDashboard.en-US.tsx?raw";
import chineseDashboardSource from "./practices/dashboard/ProjectDashboard.zh-CN.tsx?raw";
import englishDashboardGuide from "./practices/dashboard/guide.en-US.md?raw";
import chineseDashboardGuide from "./practices/dashboard/guide.zh-CN.md?raw";

const examples = {
  [dashboardPracticeRoute]: {
    "en-US": { demo: EnglishDashboard, guide: englishDashboardGuide, source: englishDashboardSource, title: "Team dashboard" },
    "zh-CN": { demo: ChineseDashboard, guide: chineseDashboardGuide, source: chineseDashboardSource, title: "团队工作台" },
  },
  [formPracticeRoute]: {
    "en-US": { demo: EnglishForm, guide: englishFormGuide, source: englishFormSource, title: "Multi-step form" },
    "zh-CN": { demo: ChineseForm, guide: chineseFormGuide, source: chineseFormSource, title: "分步表单页" },
  },
  [listPracticeRoute]: {
    "en-US": { demo: EnglishList, guide: englishListGuide, source: englishListSource, title: "Project search list" },
    "zh-CN": { demo: ChineseList, guide: chineseListGuide, source: chineseListSource, title: "查询列表页" },
  },
  [detailPracticeRoute]: {
    "en-US": { demo: EnglishDetail, guide: englishDetailGuide, source: englishDetailSource, title: "Project details" },
    "zh-CN": { demo: ChineseDetail, guide: chineseDetailGuide, source: chineseDetailSource, title: "项目详情页" },
  },
  [cardPracticeRoute]: {
    "en-US": { demo: EnglishCards, guide: englishCardsGuide, source: englishCardsSource, title: "Project cards" },
    "zh-CN": { demo: ChineseCards, guide: chineseCardsGuide, source: chineseCardsSource, title: "项目卡片页" },
  },
  [resultPracticeRoute]: {
    "en-US": { demo: EnglishResult, guide: englishResultGuide, source: englishResultSource, title: "Results and recovery" },
    "zh-CN": { demo: ChineseResult, guide: chineseResultGuide, source: chineseResultSource, title: "结果与恢复" },
  },
};

export function PracticesPage({ english, route }: { english: boolean; route: string }) {
  const language = english ? "en-US" : "zh-CN";
  const path = Object.keys(examples).includes(route) ? route as keyof typeof examples : undefined;
  const example = path && examples[path][language];
  if (!example) return (
    <main className="guide-page ds-md-doc" lang={language}>
      <h1 className="ds-md-heading ds-md-h1">{english ? "Business scenarios" : "业务场景"}</h1>
      <ul>{Object.entries(examples).map(([url, details]) => (
        <li key={url}><a className="ds-md-link" data-docs-link href={docsHref(url, language)}>{details[language].title}</a></li>
      ))}</ul>
    </main>
  );

  const projectHref = (page: string, id: string) => docsHref(page, language) + "?" + new URLSearchParams({ project: id });
  const detailHref = (id: string) => projectHref(detailPracticeRoute, id);
  const routeKey = language + window.location.search;
  const Demo = example.demo;
  function renderExample() {
    switch (path) {
      case formPracticeRoute: {
        const FormDemo = examples[path][language].demo;
        return <FormDemo key={routeKey} resultHref={id => projectHref(resultPracticeRoute, id)} />;
      }
      case resultPracticeRoute: {
        const ResultDemo = examples[path][language].demo;
        return <ResultDemo key={routeKey} detailHref={detailHref} listHref={docsHref(listPracticeRoute, language)}
          formHref={docsHref(formPracticeRoute, language)} dashboardHref={docsHref(dashboardPracticeRoute, language)} />;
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
  const paragraphs = example.guide.trim().split(/\n\n/).slice(1);
  return (
    <main className="guide-page ds-md-doc" lang={language}>
      <h1 className="ds-md-heading ds-md-h1">{example.title}</h1>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>
        <a className="ds-md-link" data-docs-link href={docsHref(practicesRoute, language)}>{english ? "Business scenarios" : "业务场景"}</a>
        {Object.entries(examples).filter(([url]) => url !== path).map(([url, details]) => (
          <a key={url} className="ds-md-link" data-docs-link href={docsHref(url, language)}>{details[language].title}</a>
        ))}
      </div>
      {paragraphs.map(text => <p key={text}>{text}</p>)}
      <section className="example-card">
        {renderExample()}
        <DemoSource locale={language} source={example.source} collapsible />
      </section>
    </main>
  );
}
