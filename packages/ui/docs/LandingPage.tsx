import { Button } from "../src/button";
import { Space } from "../src/space";
import brandLogo from "./brand-logo.png";
import { docsHref, quickstartRoute } from "./doc-routes";

const features = [
  {
    name: { "zh-CN": "双端同构", "en-US": "One architecture" },
    description: {
      "zh-CN": "与 Cedar 对齐组件结构、公共 API 与行为约定，跨端开发沿用熟悉的组件模型。",
      "en-US":
        "Aligned component structure, public APIs and behavior conventions make familiar patterns reusable across platforms.",
    },
  },
  {
    name: { "zh-CN": "统一 API", "en-US": "Consistent APIs" },
    description: {
      "zh-CN": "相同能力保持一致的属性、回调与类型语义，减少桌面与移动之间的切换成本。",
      "en-US": "Shared capabilities follow consistent prop, callback and type semantics across desktop and mobile.",
    },
  },
  {
    name: { "zh-CN": "统一主题", "en-US": "Shared theme language" },
    description: {
      "zh-CN": "使用语义 Token 管理颜色、间距与状态，支持品牌定制和亮暗主题。",
      "en-US":
        "Semantic tokens define colors, spacing and states, with brand customization and light and dark themes.",
    },
  },
  {
    name: { "zh-CN": "移动端体验", "en-US": "Made for touch" },
    description: {
      "zh-CN": "针对触控操作、移动布局与全屏浮层优化交互，让同构能力适配移动场景。",
      "en-US":
        "Touch interactions, mobile layouts and fullscreen overlays adapt shared capabilities to mobile use.",
    },
  },
  {
    name: { "zh-CN": "按需组合", "en-US": "Import what you use" },
    description: {
      "zh-CN": "组件、图标与样式支持按需引入，配套解析器和 CSS 预设。",
      "en-US": "Import components, icons and styles on demand, with resolvers and CSS presets.",
    },
  },
  {
    name: { "zh-CN": "类型与文档", "en-US": "Types and documentation" },
    description: {
      "zh-CN": "基于 React 18 / 19 与 TypeScript，提供严格类型提示、中英文文档与组件示例。",
      "en-US":
        "Built with React 18 / 19 and TypeScript, with strict type definitions, bilingual documentation and component examples.",
    },
  },
] as const;

const teamMembers = [
  {
    initial: "孟",
    name: { "zh-CN": "孟帅", "en-US": "Shuai Meng" },
    title: { "zh-CN": "项目维护者", "en-US": "Maintainer" },
    description: { "zh-CN": "Maple Design Mobile 贡献者", "en-US": "Maple Design Mobile contributor" },
  },
  {
    initial: "吴",
    name: { "zh-CN": "吴甲明", "en-US": "Jiaming Wu" },
    title: { "zh-CN": "项目维护者", "en-US": "Maintainer" },
    description: { "zh-CN": "Maple Design Mobile 贡献者", "en-US": "Maple Design Mobile contributor" },
  },
] as const;

export default function LandingPage({
  english,
  onStart,
}: {
  english: boolean;
  onStart?: (href: string) => void;
}) {
  const language = english ? "en-US" : "zh-CN";
  const startHref = docsHref(quickstartRoute, language);
  const companionHref = `https://cedar.show/react/${language}/`;

  return (
    <main className="maple-landing" lang={language}>
      <div className="maple-doc-index">
        <div className="maple-doc-index__layout">
          <div className="maple-doc-index__main-container">
            <div className="maple-doc-index__logo-container">
              <div className="maple-doc-index__logo-background-mask" />
              <img className="maple-doc-index__logo" src={brandLogo} alt="" />
            </div>
            <div className="maple-doc-index__info-container">
              <p className="maple-doc-index__eyebrow">
                {english ? "CEDAR × MAPLE · DUAL-PLATFORM" : "CEDAR × MAPLE · 双端同构"}
              </p>
              <p className="maple-doc-index__product">Maple Design Mobile React</p>
              <h1 className="maple-doc-index__title">
                {english
                  ? "One design language,\nfrom desktop to mobile."
                  : "同一套设计语言，\n从桌面到移动。"}
              </h1>
              <div className="maple-doc-index__description">
                {english
                  ? "Maple React (@maple-design/ui-react) is the mobile counterpart to Cedar React. Both libraries align component APIs, interaction semantics and design tokens so familiar React patterns carry across platforms with layouts and touch interactions tailored to mobile."
                  : "Maple React（@maple-design/ui-react）是 Cedar React 的移动端同构组件库。两端对齐组件 API、交互语义与设计 Token，让已有的 React 组件使用经验延续到另一端，同时为触控场景提供合适的布局与交互。"}
              </div>
              <Space size="lg" wrap>
                <Button
                  className="maple-doc-index__link-button"
                  status="primary"
                  style={{ lineHeight: 1.2 }}
                  onClick={() => {
                    if (onStart) onStart(startHref);
                    else window.location.assign(startHref);
                  }}
                >
                  {english ? "Get Started" : "快速开始"}
                </Button>
                <a
                  className="maple-doc-index__companion-link"
                  href={companionHref}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {english ? "Explore Cedar for Desktop ↗" : "探索桌面端 Cedar ↗"}
                </a>
              </Space>
            </div>
          </div>

          <section className="maple-doc-index__pair">
            <div>
              <h2>
                {english
                  ? "Cedar × Maple. Two platforms, one architecture."
                  : "Cedar × Maple，同构的两端。"}
              </h2>
              <p>
                {english
                  ? "Cedar for desktop. Maple for mobile. Shared API conventions and theme language, with interactions tailored to each platform."
                  : "桌面端用 Cedar，移动端用 Maple。共享 API 约定与主题语言，保留各自的交互体验。"}
              </p>
            </div>
            <div className="maple-doc-index__platforms">
              <a href={companionHref} target="_blank" rel="noopener noreferrer">
                <span>01 / DESKTOP</span>
                <strong>Cedar ↗</strong>
              </a>
              <div aria-current="page">
                <span>02 / MOBILE</span>
                <strong>Maple</strong>
              </div>
            </div>
          </section>

          <div className="maple-doc-index__features">
            {features.map((feature) => (
              <div key={feature.name[language]} className="maple-doc-index__feature">
                <div className="maple-doc-index__feature-name">{feature.name[language]}</div>
                <div className="maple-doc-index__feature-description">{feature.description[language]}</div>
              </div>
            ))}
          </div>

          <div className="maple-doc-index__team-members">
            <div className="maple-doc-index__team-members-title">
              {english ? "Contributors" : "贡献者"}
            </div>
            <div className="maple-doc-index__team-members-container">
              {teamMembers.map((member) => (
                <div key={member.name[language]} className="maple-doc-index__team-member">
                  <div
                    className="maple-doc-index__team-member-avatar maple-doc-index__team-member-avatar--placeholder"
                    aria-hidden="true"
                  >
                    {member.initial}
                  </div>
                  <div className="maple-doc-index__team-member-name">{member.name[language]}</div>
                  <div className="maple-doc-index__team-member-title">{member.title[language]}</div>
                  <div className="maple-doc-index__team-member-description">{member.description[language]}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="maple-doc-index__footer">
            <div className="maple-doc-index__license">
              {english
                ? "Released under the MIT License. You can use and share freely."
                : "组件库基于 MIT 协议，您可以自由地使用和分享"}
            </div>
            <div className="maple-doc-index__copyright">
              {english
                ? "Copyright © 2026 Shuai Meng, Jiaming Wu"
                : "Copyright © 2026 孟帅、吴甲明"}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
