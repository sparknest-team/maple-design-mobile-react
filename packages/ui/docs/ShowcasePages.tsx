import { useMemo, useState } from "react";
import { LocaleProvider } from "@maple-design/ui-react/locale-provider";
import { enUS, zhCN } from "@maple-design/ui-react/locale";
import navigation from "./component-navigation.json";
import { LocalizedExample } from "./ComponentExamples";
import {
  docsHref,
  practicePages,
  practicesRoute,
  showcaseAsyncRoute,
  showcaseComponentsRoute,
  showcaseCrossPlatformRoute,
  showcaseDataRoute,
  showcaseFormsRoute,
  showcaseLoadingRoute,
  showcaseRoute,
  showcaseStrengthsRoute,
  showcaseThemesRoute,
  showcaseTouchRoute,
} from "./doc-routes";

interface ScenarioSection {
  id: string;
  heading: { "zh-CN": string; "en-US": string };
  description: { "zh-CN": string; "en-US": string };
  demoBase: string;
}

interface ScenarioConfig {
  route: string;
  minutes: number;
  tags: string;
  title: { "zh-CN": string; "en-US": string };
  summary: { "zh-CN": string; "en-US": string };
  lead: { "zh-CN": string; "en-US": string };
  steps: { "zh-CN": readonly string[]; "en-US": readonly string[] };
  result: { "zh-CN": string; "en-US": string };
  sections: readonly ScenarioSection[];
}

const scenarios: readonly ScenarioConfig[] = [
  {
    route: showcaseLoadingRoute,
    minutes: 3,
    tags: "FieldDecorator · Select · Table · Upload",
    title: { "zh-CN": "加载与等待", "en-US": "Loading and waiting" },
    summary: {
      "zh-CN": "逐个比较表单输入、数据选择器、表格与文件上传的等待反馈与恢复体验。",
      "en-US": "Compare loading indicators, layout stability, and recovery across fields, selects, tables, and uploads.",
    },
    lead: {
      "zh-CN": "集中观察各组件在异步等待期间的指示器位置、尺寸稳定性与编辑态保留规则。所有等待均使用本地状态演示，不请求外部接口。",
      "en-US": "Inspect indicator placement, geometric stability, and input preservation during local asynchronous waits.",
    },
    steps: {
      "zh-CN": [
        "切换字段与选择器的加载开关，对照默认旋转指示器与底线进度态。",
        "观察移动表格与文件队列在加载和失败重试时的状态切换。",
      ],
      "en-US": [
        "Toggle field and selector loading states to compare inline spinners and progress bars.",
        "Inspect mobile table and upload states across loading and retry transitions.",
      ],
    },
    result: {
      "zh-CN": "等待期间控件几何零跳动，等待结束后完整保留已输入内容。",
      "en-US": "Control geometry remains stable while loading and preserves user input afterward.",
    },
    sections: [
      {
        id: "showcase-loading-fields",
        heading: { "zh-CN": "表单字段外壳加载态", "en-US": "Field shell loading indicators" },
        description: {
          "zh-CN": "切换加载指示器与禁用组合，观察前后缀与清除区域的稳定对齐。",
          "en-US": "Toggle loading indicators alongside prefix, suffix, and clear slots.",
        },
        demoBase: "../src/field-decorator/example/demos/FieldDecoratorLoading",
      },
      {
        id: "showcase-loading-select",
        heading: { "zh-CN": "选择器异步候选等待", "en-US": "Selector candidate loading" },
        description: {
          "zh-CN": "在远程过滤或懒加载选项时展示非阻塞加载反馈。",
          "en-US": "Display non-blocking loading feedback while fetching remote options.",
        },
        demoBase: "../src/select/example/demos/LoadingIndicator",
      },
      {
        id: "showcase-loading-table",
        heading: { "zh-CN": "移动表格数据刷新等待", "en-US": "Mobile table data loading" },
        description: {
          "zh-CN": "保持表头与列宽结构不变，平滑衔接数据刷新过程。",
          "en-US": "Preserve table headers and column widths across data refreshes.",
        },
        demoBase: "../src/table/example/demos/LoadingOrders",
      },
      {
        id: "showcase-loading-upload",
        heading: { "zh-CN": "文件上传状态与重试", "en-US": "Upload progress and retry states" },
        description: {
          "zh-CN": "区分上传中、成功与失败可重试状态，隔离单文件进度。",
          "en-US": "Distinguish uploading, completed, and retryable error states per file.",
        },
        demoBase: "../src/upload/example/demos/States",
      },
    ],
  },
  {
    route: showcaseCrossPlatformRoute,
    minutes: 2,
    tags: "Form · FieldDecorator · Select · Date · Time",
    title: { "zh-CN": "桌面与移动", "en-US": "Desktop and mobile" },
    summary: {
      "zh-CN": "同一份业务表单模型，桌面原位编辑，移动端底部 Popup 草稿确认。",
      "en-US": "One shared form model: inline popovers on desktop Cedar, draft-confirmed bottom sheets on mobile Maple.",
    },
    lead: {
      "zh-CN": "同一个巡检任务模型：桌面端 Cedar 在字段附近原位展开面板，移动端 Maple 的选择、日期与时间进入底部 Popup，区分临时草稿与已提交模型。",
      "en-US": "Using the same inspection model, desktop Cedar edits inline while mobile Maple opens bottom sheets that isolate draft edits from committed values.",
    },
    steps: {
      "zh-CN": [
        "打开部门、日期或时间字段进入底部 Popup，修改后先点击取消，核对外部模型未变。",
        "再次打开并点击确认，接着在下方对照五档尺寸与多种字段变体的跨控件几何对齐。",
      ],
      "en-US": [
        "Open department, date, or time in a bottom Popup, cancel first, and verify the committed model stays unchanged.",
        "Re-open and confirm, then compare the five size tiers and field variants below.",
      ],
    },
    result: {
      "zh-CN": "确认前草稿不污染提交值；跨输入、选择与日期字段保持严丝合缝的高度与基准线。",
      "en-US": "Unconfirmed drafts never pollute committed state, and all field families share unified heights and keylines.",
    },
    sections: [
      {
        id: "showcase-cross-platform-form",
        heading: { "zh-CN": "跨端同场景弹层确认模型", "en-US": "Cross-platform popup draft confirmation" },
        description: {
          "zh-CN": "普通文本保持直接输入；选择器与日期时间通过底部弹层提供触控友好的确认闭环。",
          "en-US": "Text inputs stay direct while selection and temporal fields use touch-friendly bottom-sheet confirmation.",
        },
        demoBase: "../src/form/example/demos/FormPlatformPresentation",
      },
      {
        id: "showcase-cross-platform-sizes",
        heading: { "zh-CN": "五档尺寸与外观变体对齐", "en-US": "Unified five-step control sizes and variants" },
        description: {
          "zh-CN": "一次切换尺寸与变体，横向对比 Input、Select、Date 等多族控件。",
          "en-US": "Switch sizes and variants once to compare Input, Select, Date, and button geometry side by side.",
        },
        demoBase: "../src/field-decorator/example/demos/ControlSizes",
      },
    ],
  },
  {
    route: showcaseFormsRoute,
    minutes: 3,
    tags: "Form · Input · Select · readPretty",
    title: { "zh-CN": "一致的表单体验", "en-US": "Consistent forms" },
    summary: {
      "zh-CN": "从必填校验、阅读／编辑切换，到确认失败保留草稿与重试闭环。",
      "en-US": "From required validation and read/edit switching to failed-submit draft preservation and retry.",
    },
    lead: {
      "zh-CN": "体验完整的移动业务单闭环：空值提交拦截、预览核对、模拟网络保存失败后保留草稿重试，以及同一组字段在阅读态与编辑态之间的无损切换。",
      "en-US": "Walk through a complete mobile form lifecycle: required validation, review, draft preservation on simulated failure, and lossless read/edit toggling.",
    },
    steps: {
      "zh-CN": [
        "先直接提交空表单查看必填校验，再填入演示数据进入确认提交环节。",
        "开启模拟失败观察草稿保留，重试成功后切换下方表单的阅读态与编辑方式。",
      ],
      "en-US": [
        "Submit the empty form to trigger validation, then fill sample data and proceed to confirmation.",
        "Simulate a save failure to verify draft retention, retry to commit, and toggle read/edit presentation below.",
      ],
    },
    result: {
      "zh-CN": "保存失败不丢失已填草稿；阅读态与编辑态共享同一字段层级与空文案继承。",
      "en-US": "Failed saves never lose user drafts, and reading/editing modes share field hierarchy and empty placeholders.",
    },
    sections: [
      {
        id: "showcase-forms-workflow",
        heading: { "zh-CN": "巡检任务单完整业务流程", "en-US": "End-to-end inspection task workflow" },
        description: {
          "zh-CN": "串联字段校验、确认预览、失败恢复与已提交记录列表。",
          "en-US": "Combines field validation, review preview, failure recovery, and committed submission history.",
        },
        demoBase: "../src/form/example/demos/InspectionTaskWorkflow",
      },
      {
        id: "showcase-forms-presentation",
        heading: { "zh-CN": "阅读态与编辑方式字段级继承", "en-US": "Field-level read and edit presentation" },
        description: {
          "zh-CN": "Form 统一控制阅读态或弹层编辑，单个 FormItem 或字段可按需局部覆盖。",
          "en-US": "Configure readPretty or popup editing at the Form level with per-field overrides.",
        },
        demoBase: "../src/form/example/demos/FormFieldPresentation",
      },
    ],
  },
  {
    route: showcaseThemesRoute,
    minutes: 2,
    tags: "Themes · ThemeProvider · Popup · StyleVars",
    title: { "zh-CN": "主题与品牌", "en-US": "Themes and branding" },
    summary: {
      "zh-CN": "内置品牌预设切换、亮暗模式与局部子树 CSS 变量覆盖。",
      "en-US": "Built-in brand presets, light/dark modes, and scoped ThemeProvider CSS variable overrides.",
    },
    lead: {
      "zh-CN": "比较默认青绿主题与 Firefly 品牌主题在同一业务表单上的表现，并验证局部 ThemeProvider 覆盖不会污染相邻区域且能自动透传给 Portal 弹层。",
      "en-US": "Compare the Default teal preset and Firefly brand preset on a live booking form, and verify scoped ThemeProvider overrides across portaled overlays.",
    },
    steps: {
      "zh-CN": [
        "从顶部导航栏主题菜单切换亮暗与 Firefly 品牌，打开表单内的选择弹层查看联动。",
        "在第二个示例中切换局部颜色，对比“定制按钮”与旁边的“默认按钮”。",
      ],
      "en-US": [
        "Switch light/dark and Firefly presets from the top navbar theme menu and open a field popup.",
        "Pick a local accent color in the second demo to compare the scoped button against the default button.",
      ],
    },
    result: {
      "zh-CN": "品牌切换自动覆盖字段与挂载到 body 的浮层；局部 styleVars 严格限定在目标子树内。",
      "en-US": "Brand presets propagate through portaled popups automatically while local styleVars stay strictly scoped.",
    },
    sections: [
      {
        id: "showcase-themes-brand",
        heading: { "zh-CN": "内置品牌主题表单预览", "en-US": "Built-in brand preset form preview" },
        description: {
          "zh-CN": "同一套交互表单在不同品牌预设与亮暗模式下的实时对照。",
          "en-US": "Live interactive form rendered across built-in brand presets and color schemes.",
        },
        demoBase: "../src/themes/example/ThemesDemo",
      },
      {
        id: "showcase-themes-local",
        heading: { "zh-CN": "局部主题与变量隔离覆盖", "en-US": "Scoped ThemeProvider overrides" },
        description: {
          "zh-CN": "通过嵌套 ThemeProvider 局部修改圆角和主色，不影响全局页面主题。",
          "en-US": "Override button color and corner radius locally without mutating the page theme.",
        },
        demoBase: "../src/themes/example/ThemeLocal",
      },
    ],
  },
  {
    route: showcaseAsyncRoute,
    minutes: 3,
    tags: "PeopleSelect · Select · Form · Async",
    title: { "zh-CN": "异步数据选择", "en-US": "Async selection" },
    summary: {
      "zh-CN": "仅凭业务 ID 回显人员资料、远程候选搜索与乱序异步校验竞态隔离。",
      "en-US": "ID-to-profile hydration, remote candidate search, and out-of-order async validation race protection.",
    },
    lead: {
      "zh-CN": "在真实业务中，选择器经常面临“初始只有人员/设备 ID 需要回显名称”、“边输边搜远程候选”以及“连续输入导致旧校验晚于新校验返回”三类异步挑战。",
      "en-US": "Real-world forms must hydrate labels from bare IDs, search remote candidates dynamically, and discard stale async validation responses.",
    },
    steps: {
      "zh-CN": [
        "观察 PeopleSelect 如何从初始人员 ID 解析头像与姓名，并在阅读态触发业务动作。",
        "刷新远程设备候选列表，随后在异步校验示例中手动按“先新后旧”顺序返回结果，验证过期结果被安全丢弃。",
      ],
      "en-US": [
        "Observe PeopleSelect resolving names and avatars from bare IDs and exposing reading-mode actions.",
        "Reload remote device options, then resolve async validations out of order to confirm stale responses are ignored.",
      ],
    },
    result: {
      "zh-CN": "已选值解析与搜索候选职责分离；迟到的旧请求绝不覆盖用户最新输入状态。",
      "en-US": "Selected-ID resolution is decoupled from candidate search, and stale async responses never overwrite newer edits.",
    },
    sections: [
      {
        id: "showcase-async-people",
        heading: { "zh-CN": "人员 ID 回显与注入业务服务", "en-US": "People ID hydration and injected services" },
        description: {
          "zh-CN": "将人员目录查询与已选 ID 解析解耦注入，编辑态与阅读态共享同一人员模型。",
          "en-US": "Inject directory search and ID lookup services cleanly across edit and readPretty states.",
        },
        demoBase: "../src/people-select/example/demos/InjectedServices",
      },
      {
        id: "showcase-async-select",
        heading: { "zh-CN": "异步设备列表加载与搜索", "en-US": "Asynchronous device candidate loading" },
        description: {
          "zh-CN": "按搜索关键字动态加载候选设备并保持已选项标签稳定。",
          "en-US": "Load device candidates dynamically by query while keeping committed labels intact.",
        },
        demoBase: "../src/select/example/demos/SelectAsyncDevices",
      },
      {
        id: "showcase-async-race",
        heading: { "zh-CN": "连续修改时的异步校验竞态防护", "en-US": "Out-of-order async validation race guard" },
        description: {
          "zh-CN": "手动控制队列返回先后顺序，验证过期校验结果不会回滚当前最新校验结论。",
          "en-US": "Resolve pending validation promises in reverse order to verify stale results are discarded.",
        },
        demoBase: "../src/form/example/demos/FormAsyncRace",
      },
    ],
  },
  {
    route: showcaseDataRoute,
    minutes: 2,
    tags: "Table · Pagination · Upload",
    title: { "zh-CN": "数据与文件", "en-US": "Data and files" },
    summary: {
      "zh-CN": "移动端结构化表格分页浏览、文件夹批量读取与剪贴板图片直传。",
      "en-US": "Mobile paginated data tables, directory file intake, and clipboard image pasting.",
    },
    lead: {
      "zh-CN": "在移动视口中清晰承载结构化订单表格与多渠道文件采集（目录选取与剪贴板粘贴读取），所有示例均在浏览器本地安全读取文件，不发起外部上传。",
      "en-US": "Present structured order tables on compact viewports alongside multi-channel local file intake (directory selection and clipboard paste).",
    },
    steps: {
      "zh-CN": [
        "在分页订单表格中切换页码并核对行数据对齐。",
        "尝试选择本地目录或粘贴剪贴板图片，观察文件列表与预览生成。",
      ],
      "en-US": [
        "Navigate pages in the mobile order table and inspect column alignment.",
        "Select a local folder or paste an image from the clipboard to inspect instant local file intake.",
      ],
    },
    result: {
      "zh-CN": "移动端表格横向滚动与分页节奏清晰；Upload 读取、校验与上传请求可按需独立组合。",
      "en-US": "Mobile tables stay legible across pages, and Upload decouples file reading from network transport.",
    },
    sections: [
      {
        id: "showcase-data-paginated",
        heading: { "zh-CN": "移动表格分页浏览", "en-US": "Paginated mobile order table" },
        description: {
          "zh-CN": "紧凑视口下的分页订单表格展示。",
          "en-US": "Structured order records with mobile pagination controls.",
        },
        demoBase: "../src/table/example/demos/PaginatedOrders",
      },
      {
        id: "showcase-data-basic",
        heading: { "zh-CN": "移动表格基础列结构", "en-US": "Foundational mobile table layout" },
        description: {
          "zh-CN": "清晰的列对齐、表头层级与水平溢出容错。",
          "en-US": "Clean column alignment, header hierarchy, and horizontal scroll containment.",
        },
        demoBase: "../src/table/example/demos/BasicOrders",
      },
      {
        id: "showcase-data-directory",
        heading: { "zh-CN": "目录级文件批量读取", "en-US": "Directory batch file intake" },
        description: {
          "zh-CN": "支持递归读取所选文件夹内的文件列表并展示相对路径。",
          "en-US": "Read files from a selected directory tree locally.",
        },
        demoBase: "../src/upload/example/demos/Directory",
      },
      {
        id: "showcase-data-clipboard",
        heading: { "zh-CN": "剪贴板图片直接粘贴接入", "en-US": "Clipboard image paste integration" },
        description: {
          "zh-CN": "结合独立上传状态逻辑读取剪贴板截图并立刻生成本地缩略图。",
          "en-US": "Capture pasted clipboard images into the upload queue with instant local previews.",
        },
        demoBase: "../src/upload/example/demos/ClipboardImages",
      },
    ],
  },
  {
    route: showcaseTouchRoute,
    minutes: 3,
    tags: "PullRefresh · SwipeCell · Dialog",
    title: { "zh-CN": "移动触控体验", "en-US": "Mobile touch interactions" },
    summary: {
      "zh-CN": "下拉刷新阻尼回弹、左滑／右滑操作抽屉与异步关闭前确认守卫。",
      "en-US": "Pull-to-refresh damping, swipe action drawers, and async beforeClose confirmation guards.",
    },
    lead: {
      "zh-CN": "桌面浏览器已自动启用触摸模拟，可直接按住鼠标左键拖拽体验下拉刷新与单元格侧滑操作，也可切换到右侧手机预览模式或移动真机测试。",
      "en-US": "Touch emulation is active on desktop browsers—drag with your primary mouse button (or use a touch screen) to test pull-to-refresh and swipeable rows.",
    },
    steps: {
      "zh-CN": [
        "按住列表向下拉动越过阈值后松手，观察刷新等待与列表恢复。",
        "向左或向右滑动单元格展开隐藏操作区，并在第三个示例中测试关闭前异步确认拦截。",
      ],
      "en-US": [
        "Drag the list downward past the threshold and release to trigger refresh and recovery.",
        "Swipe cells horizontally to reveal contextual actions, then test the async beforeClose confirmation guard.",
      ],
    },
    result: {
      "zh-CN": "手势跟手阻尼自然，异步确认拒绝时保持抽屉展开不误关。",
      "en-US": "Gestures track smoothly with physical damping, and rejected guards keep action drawers open safely.",
    },
    sections: [
      {
        id: "showcase-touch-refresh",
        heading: { "zh-CN": "下拉刷新：等待与恢复", "en-US": "PullRefresh: pull, wait, and recover" },
        description: {
          "zh-CN": "向下拉动触发异步数据刷新，完成后自动平顺回弹复位。",
          "en-US": "Pull downward to trigger an async refresh cycle and smooth snap-back.",
        },
        demoBase: "../src/pull-refresh/example/demos/PullRefreshList",
      },
      {
        id: "showcase-touch-swipe",
        heading: { "zh-CN": "滑动单元格：展开与收起", "en-US": "SwipeCell: contextual row actions" },
        description: {
          "zh-CN": "左滑或右滑呼出高频行级操作，节省移动端首屏横向空间。",
          "en-US": "Reveal row-level actions via horizontal swipe gestures without cluttering narrow screens.",
        },
        demoBase: "../src/swipe-cell/example/demos/SwipeCellDemo",
      },
      {
        id: "showcase-touch-guard",
        heading: { "zh-CN": "滑动操作异步关闭前确认", "en-US": "SwipeCell: async beforeClose confirmation" },
        description: {
          "zh-CN": "配合 beforeClose 守卫在删除或归档前二次确认，取消时保持操作区可见。",
          "en-US": "Guard destructive swipe actions with beforeClose confirmation before collapsing the row.",
        },
        demoBase: "../src/swipe-cell/example/demos/SwipeCellGuard",
      },
    ],
  },
];

const strengthGroups: ReadonlyArray<{
  id: string;
  heading: { "zh-CN": string; "en-US": string };
  items: ReadonlyArray<{
    title: { "zh-CN": string; "en-US": string };
    summary: { "zh-CN": string; "en-US": string };
    targetRoute: string;
    related: ReadonlyArray<{ route: string; zh: string; en: string }>;
  }>;
}> = [
  {
    id: "strength-architecture",
    heading: { "zh-CN": "体系级特点", "en-US": "System architecture" },
    items: [
      {
        title: {
          "zh-CN": "桌面与移动共享同一套公共 API 与语义约定",
          "en-US": "Shared public APIs and semantics across desktop and mobile",
        },
        summary: {
          "zh-CN": "公共尺寸、变体、受控值绑定与四层主题变量与桌面端 Cedar React 对齐，端侧密度与弹层操作形态按触控原生适配。",
          "en-US": "Size tiers, variants, controlled value props, and four-layer tokens align with desktop Cedar React while adapting density and bottom sheets for touch.",
        },
        targetRoute: showcaseCrossPlatformRoute,
        related: [
          { route: "components/button", zh: "Button 按钮", en: "Button" },
          { route: "components/input", zh: "Input 输入框", en: "Input" },
          { route: "components/select", zh: "Select 选择框", en: "Select" },
          { route: "components/form", zh: "Form 表单", en: "Form" },
        ],
      },
      {
        title: {
          "zh-CN": "主题从品牌预设延伸到共享原型与局部覆盖",
          "en-US": "Layered theming from brand presets to shared archetypes and local scopes",
        },
        summary: {
          "zh-CN": "Foundation、System、Component、Internal 四层职责清晰，亮暗模式、OKLCH 种子生成与局部 ThemeProvider 可自由嵌套且自动透传至 Portal 浮层。",
          "en-US": "Four token layers combine built-in presets, OKLCH seed generation, and nested ThemeProvider scopes that propagate automatically into React Portals.",
        },
        targetRoute: "themes",
        related: [
          { route: "guide/design-tokens", zh: "设计变量", en: "Design Tokens" },
          { route: "components/theme-provider", zh: "ThemeProvider", en: "ThemeProvider" },
          { route: "components/button", zh: "Button 按钮", en: "Button" },
        ],
      },
      {
        title: {
          "zh-CN": "跨控件保持统一字段外壳与五档触控几何",
          "en-US": "Unified field shell and five-step touch geometry across controls",
        },
        summary: {
          "zh-CN": "Input、Select、Cascader、Date、Time 通过共享 FieldDecorator 统一高度（44–60px）、变体、前后缀与清除按钮布局。",
          "en-US": "Input, Select, Cascader, Date, and Time share FieldDecorator for consistent 44–60px touch heights, variants, affixes, and clear affordances.",
        },
        targetRoute: "components/field-decorator",
        related: [
          { route: "components/field-decorator", zh: "FieldDecorator 字段外壳", en: "FieldDecorator" },
          { route: "components/input", zh: "Input 输入框", en: "Input" },
          { route: "components/select", zh: "Select 选择框", en: "Select" },
          { route: "components/date", zh: "Date 日期字段", en: "Date" },
        ],
      },
      {
        title: {
          "zh-CN": "同一套表单字段无缝承接阅读态与编辑态",
          "en-US": "Single field tree for both reading and editing modes",
        },
        summary: {
          "zh-CN": "Form、FormItem 与字段三级继承 readPretty、editMode 与 emptyText，无需维护两套详情与表单 JSX。",
          "en-US": "Form, FormItem, and fields inherit readPretty, editMode, and emptyText across three levels without duplicating detail and edit JSX.",
        },
        targetRoute: showcaseFormsRoute,
        related: [
          { route: "components/form", zh: "Form 表单", en: "Form" },
          { route: "guide/empty-values", zh: "空值与阅读空文案", en: "Empty values" },
        ],
      },
      {
        title: {
          "zh-CN": "日期时间触发字段与内嵌滚轮面板解耦分层",
          "en-US": "Layered temporal trigger fields and standalone wheel panels",
        },
        summary: {
          "zh-CN": "Date / DateRange / Time / TimeRange 字段与 DatePicker / TimePicker 独立面板各司其职，单值、范围端点与快捷项契约一致。",
          "en-US": "Date, DateRange, Time, and TimeRange fields layer cleanly over standalone Picker panels for single values and bounded ranges.",
        },
        targetRoute: "components/date",
        related: [
          { route: "components/date", zh: "Date 日期字段", en: "Date" },
          { route: "components/date-range", zh: "DateRange 日期范围字段", en: "DateRange" },
          { route: "components/time", zh: "Time 时间字段", en: "Time" },
          { route: "components/time-range", zh: "TimeRange 时间范围字段", en: "TimeRange" },
        ],
      },
    ],
  },
  {
    id: "strength-interaction",
    heading: { "zh-CN": "交互、数据与异步生命周期", "en-US": "Interaction, data, and async lifecycles" },
    items: [
      {
        title: {
          "zh-CN": "移动端弹层编辑具备草稿隔离、确认提交与失败保留语义",
          "en-US": "Draft isolation, confirmed commits, and failure recovery in popup editors",
        },
        summary: {
          "zh-CN": "弹层内的临时滚动或点选不提前污染外部受控状态；异步确认被拒绝时保留当前输入供用户原地修正重试。",
          "en-US": "Temporary selections inside bottom sheets stay in draft state until confirmed, retaining user input in place when async saves reject.",
        },
        targetRoute: showcaseFormsRoute,
        related: [
          { route: "components/form", zh: "Form 表单", en: "Form" },
          { route: "guide/controlled-uncontrolled", zh: "受控与非受控", en: "Controlled & uncontrolled" },
        ],
      },
      {
        title: {
          "zh-CN": "远程候选搜索、已选 ID 回显与过期竞态自动隔离",
          "en-US": "Decoupled remote search, selected-ID hydration, and stale-request cancellation",
        },
        summary: {
          "zh-CN": "PeopleSelect、Select、AutoComplete 与 Form 异步校验均隔离过期响应与卸载任务，连续快速输入不闪烁、不回滚。",
          "en-US": "PeopleSelect, Select, AutoComplete, and Form async validators isolate stale responses and aborted lifecycles across rapid edits.",
        },
        targetRoute: showcaseAsyncRoute,
        related: [
          { route: "components/people-select", zh: "PeopleSelect 人员选择", en: "PeopleSelect" },
          { route: "components/select", zh: "Select 选择框", en: "Select" },
          { route: "components/auto-complete", zh: "AutoComplete 自动补全", en: "AutoComplete" },
        ],
      },
      {
        title: {
          "zh-CN": "数值格式化展示与底层 number 模型严格分离",
          "en-US": "Clean separation between formatted display strings and numeric models",
        },
        summary: {
          "zh-CN": "InputNumber 通过 formatter / parser、步长与精度边界协调显示文本与受控数值，并区分有效 0 与业务空标记。",
          "en-US": "InputNumber pairs formatter/parser display hooks with step and precision bounds while preserving valid 0 against empty sentinels.",
        },
        targetRoute: "components/input-number",
        related: [
          { route: "components/input-number", zh: "InputNumber 数字输入框", en: "InputNumber" },
          { route: "guide/empty-values", zh: "空值与阅读空文案", en: "Empty values" },
        ],
      },
      {
        title: {
          "zh-CN": "文件读取、前置守卫、手动队列与取消重试解耦接入",
          "en-US": "Composable file reading, before-hooks, manual queues, and retry handling",
        },
        summary: {
          "zh-CN": "Upload 支持仅读取本地／目录／剪贴板文件，也可按需接入自定义上传服务、单文件进度与失败重试。",
          "en-US": "Upload supports pure local/directory/clipboard reading as well as custom transport handlers with per-file progress and retry.",
        },
        targetRoute: showcaseDataRoute,
        related: [
          { route: "components/upload", zh: "Upload 文件上传", en: "Upload" },
          { route: "components/table", zh: "Table 表格", en: "Table" },
        ],
      },
    ],
  },
  {
    id: "strength-mobile",
    heading: { "zh-CN": "移动触控与现场工程保障", "en-US": "Mobile touch and field-ready engineering" },
    items: [
      {
        title: {
          "zh-CN": "侧滑抽屉、下拉刷新、无限滚动与分组索引全套触控原语",
          "en-US": "Native touch primitives: SwipeCell, PullRefresh, InfiniteScroll, and IndexBar",
        },
        summary: {
          "zh-CN": "针对单手拇指操作提供阻尼下拉、左右侧滑确认守卫、手写签字（Signature）与安全区（SafeArea）防叠加留白。",
          "en-US": "Built for one-handed mobile workflows with damped pull-to-refresh, guarded swipe actions, handwritten Signature, and nested SafeArea insets.",
        },
        targetRoute: showcaseTouchRoute,
        related: [
          { route: "components/pull-refresh", zh: "PullRefresh 下拉刷新", en: "PullRefresh" },
          { route: "components/swipe-cell", zh: "SwipeCell 滑动单元格", en: "SwipeCell" },
          { route: "components/safe-area", zh: "SafeArea 安全区", en: "SafeArea" },
          { route: "components/signature", zh: "Signature 签名", en: "Signature" },
        ],
      },
      {
        title: {
          "zh-CN": "11 套完整移动端行业场景样板与三级容器对齐契约",
          "en-US": "11 end-to-end mobile business templates and three-tier container alignment",
        },
        summary: {
          "zh-CN": "内置看板、列表、详情、分步表单、告警、审批、仓配、策略与排期 11 套纯 Maple 组件业务页，以及统一的 16px 基准线与 flush 贴边契约。",
          "en-US": "Ships 11 production-grade mobile page templates alongside a strict 16px keyline and explicit flush full-bleed container contract.",
        },
        targetRoute: practicesRoute,
        related: [
          { route: practicesRoute, zh: "业务场景总览", en: "Business scenarios" },
          { route: "guide/style/alignment", zh: "容器与表单对齐", en: "Container & Form Alignment" },
        ],
      },
    ],
  },
];

const hiddenCatalogIds = new Set(["themes", "theme-provider", "locale", "locale-provider", "color", "typography"]);

export function ShowcaseOutline({
  route,
  english,
  activeId,
}: {
  route: string;
  english: boolean;
  activeId?: string;
}) {
  if (route === showcaseRoute) {
    const items = [
      { id: "presentation-plan", title: english ? "Presentation route" : "演示路线规划" },
      { id: "scenario-library", title: english ? "Interactive scenarios" : "场景与验证专题" },
      { id: "showcase-closing", title: english ? "Next steps" : "延伸探索" },
    ];
    return (
      <>
        <p className="toc-title">{english ? "On this page" : "本页目录"}</p>
        {items.map((item) => (
          <a key={item.id} href={`#${item.id}`} className={activeId === item.id ? "active" : undefined}>
            {item.title}
          </a>
        ))}
      </>
    );
  }

  if (route === showcaseStrengthsRoute) {
    const locale = english ? "en-US" : "zh-CN";
    return (
      <>
        <p className="toc-title">{english ? "On this page" : "本页目录"}</p>
        {strengthGroups.map((group) => (
          <a key={group.id} href={`#${group.id}`} className={activeId === group.id ? "active" : undefined}>
            {group.heading[locale]}
          </a>
        ))}
      </>
    );
  }

  if (route === showcaseComponentsRoute) {
    return (
      <>
        <p className="toc-title">{english ? "On this page" : "本页目录"}</p>
        {navigation.groups.map((group) => (
          <a
            key={group.id}
            href={`#catalog-group-${group.id}`}
            className={activeId === `catalog-group-${group.id}` ? "active" : undefined}
          >
            {english ? group.en : group.label}
          </a>
        ))}
      </>
    );
  }

  const scenario = scenarios.find((item) => item.route === route);
  if (!scenario) return null;
  const locale = english ? "en-US" : "zh-CN";
  return (
    <>
      <p className="toc-title">{english ? "On this page" : "本页目录"}</p>
      {scenario.sections.map((sec) => (
        <a key={sec.id} href={`#${sec.id}`} className={activeId === sec.id ? "active" : undefined}>
          {sec.heading[locale]}
        </a>
      ))}
    </>
  );
}

export function ShowcasePage({ route, english }: { route: string; english: boolean }) {
  const locale = english ? "en-US" : "zh-CN";
  const [plan, setPlan] = useState<"quick" | "standard" | "deep">("deep");
  const [query, setQuery] = useState("");
  const [selectedGroup, setSelectedGroup] = useState("all");

  const visibleComponents = useMemo(
    () => navigation.components.filter((item) => !hiddenCatalogIds.has(item.id)),
    [],
  );

  if (route === showcaseRoute) {
    const planOptions = [
      { id: "quick" as const, count: 3, label: english ? "5 min · Core highlights (3)" : "5 分钟 · 核心亮点 (3)" },
      { id: "standard" as const, count: 5, label: english ? "10 min · End-to-end flows (5)" : "10 分钟 · 业务闭环 (5)" },
      { id: "deep" as const, count: 7, label: english ? "15 min · Full walkthrough (7)" : "15 分钟 · 全面体验 (7)" },
    ];
    const limit = planOptions.find((item) => item.id === plan)?.count ?? 7;
    const filteredScenarios = scenarios.slice(0, limit).filter((item) => {
      const term = query.trim().toLowerCase();
      if (!term) return true;
      return `${item.title[locale]} ${item.summary[locale]} ${item.tags} ${item.result[locale]}`
        .toLowerCase()
        .includes(term);
    });

    return (
      <main className="ds-md-doc" lang={locale}>
        <div className="showcase-hub">
          <section className="showcase-hub__hero">
            <p className="showcase-hub__eyebrow">CEDAR × MAPLE / LIVE SHOWCASE</p>
            <h1>{english ? "Features and scenarios" : "特色与场景"}</h1>
            <p className="showcase-hub__lead">
              {english
                ? "One design language, from single fields to complete mobile workflows."
                : "同一套设计语言，从一个字段到完整移动业务流程。"}
            </p>
            <p>
              {english
                ? "Explore how Maple React solves real mobile engineering problems across cross-platform forms, brand theming, async data hydration, and touch gestures—each backed by live interactive demos and standalone TSX source."
                : "从跨端表单、品牌主题、异步数据回显到移动手势，直观体验 Maple React 如何解决真实移动端问题。每个专题均附带操作步骤、预期结果与可独立运行的 TSX 源码。"}
            </p>
            <div className="showcase-hub__actions">
              <a className="ds-md-link" data-docs-link href={docsHref(showcaseStrengthsRoute, locale)}>
                {english ? "Core features →" : "体系特色 →"}
              </a>
              <a className="ds-md-link" data-docs-link href={docsHref(practicesRoute, locale)}>
                {english ? "Best practices (11 pages) →" : "业务场景样板（11 套）→"}
              </a>
              <a className="ds-md-link" data-docs-link href={docsHref(showcaseComponentsRoute, locale)}>
                {english ? "Component comparisons →" : "逐组件能力对照 →"}
              </a>
            </div>
            <dl className="showcase-hub__metrics">
              <div>
                <dt>{english ? "Components" : "组件入口"}</dt>
                <dd>{visibleComponents.length}</dd>
              </div>
              <div>
                <dt>{english ? "Categories" : "能力分类"}</dt>
                <dd>{navigation.groups.length}</dd>
              </div>
              <div>
                <dt>{english ? "Live topics" : "场景专题"}</dt>
                <dd>{scenarios.length}</dd>
              </div>
              <div>
                <dt>{english ? "Page templates" : "业务样板"}</dt>
                <dd>{practicePages.length}</dd>
              </div>
            </dl>
          </section>

          <section className="showcase-hub__plan" aria-labelledby="presentation-plan">
            <p className="showcase-hub__eyebrow">PRESENTATION ROUTE</p>
            <h2 id="presentation-plan" className="ds-md-heading ds-md-h2" style={{ borderBottom: 0, marginTop: 6 }}>
              {english ? "Choose a walkthrough pace" : "选择体验路线"}
            </h2>
            <p>
              {english
                ? "Pick a time budget and step through each interactive scenario card below."
                : "按时间预算选择体验深度，依次点开下方专题卡片实际操作并对照源码。"}
            </p>
            <div className="showcase-hub__plans" role="group" aria-label={english ? "Walkthrough duration" : "演示时长"}>
              {planOptions.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  className="drawer-tool-pill"
                  aria-pressed={plan === option.id}
                  onClick={() => setPlan(option.id)}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </section>

          <section aria-labelledby="scenario-library">
            <div className="showcase-hub__section-title">
              <h2 id="scenario-library" className="ds-md-heading ds-md-h2" style={{ borderBottom: 0, margin: 0 }}>
                {english ? "Interactive scenarios" : "场景与验证专题"}
              </h2>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label={english ? "Filter scenarios" : "筛选场景"}
                placeholder={english ? "Filter by Popup, Form, Theme, Table..." : "搜索如：Popup、表单、主题、Table"}
                style={{
                  minHeight: 38,
                  padding: "6px 12px",
                  borderRadius: 8,
                  border: "1px solid var(--site-line)",
                  background: "var(--site-bg)",
                  color: "var(--site-text)",
                  font: "inherit",
                }}
              />
            </div>

            <div className="showcase-hub__grid">
              {filteredScenarios.map((item, idx) => (
                <article key={item.route} className="showcase-hub__card">
                  <div className="showcase-hub__card-top">
                    <span>
                      0{idx + 1} · {item.minutes} {english ? "min" : "分钟"}
                    </span>
                    <span className="showcase-hub__tags">{item.tags}</span>
                  </div>
                  <h3 style={{ margin: "12px 0 8px", fontSize: 19 }}>
                    <a className="ds-md-link" data-docs-link href={docsHref(item.route, locale)}>
                      {item.title[locale]} →
                    </a>
                  </h3>
                  <p style={{ margin: "0 0 12px" }}>{item.summary[locale]}</p>
                  <ol style={{ paddingInlineStart: 20, margin: "12px 0" }}>
                    {item.steps[locale].map((step) => (
                      <li key={step}>{step}</li>
                    ))}
                  </ol>
                  <div className="showcase-hub__result">
                    <strong>{english ? "Observable outcome" : "可验证结果"}</strong>
                    <p>{item.result[locale]}</p>
                  </div>
                  <a className="ds-md-link" data-docs-link href={docsHref(item.route, locale)}>
                    {english ? "Open live scenario & TSX source →" : "打开交互场景与 TSX 源码 →"}
                  </a>
                </article>
              ))}
            </div>
          </section>

          <section id="showcase-closing" className="showcase-hub__closing">
            <h2 className="ds-md-heading ds-md-h2" style={{ borderBottom: 0, marginTop: 0 }}>
              {english ? "Inspect the full component catalog" : "继续查看逐组件对照与业务样板"}
            </h2>
            <p>
              {english
                ? "Browse all 7 component categories side by side or explore the 11 full-page mobile operations templates."
                : "按 7 大组件分类逐项查阅跨端同构能力，或直接进入 11 套完整移动端业务页面样板。"}
            </p>
            <div className="showcase-hub__actions" style={{ marginBottom: 0 }}>
              <a className="ds-md-link" data-docs-link href={docsHref(showcaseComponentsRoute, locale)}>
                {english ? "Component comparisons →" : "查看逐组件对照 →"}
              </a>
              <a className="ds-md-link" data-docs-link href={docsHref(practicesRoute, locale)}>
                {english ? "11 Mobile business templates →" : "查看 11 套业务场景样板 →"}
              </a>
            </div>
          </section>
        </div>
      </main>
    );
  }

  if (route === showcaseStrengthsRoute) {
    return (
      <main className="ds-md-doc" lang={locale}>
        <h1 className="ds-md-heading ds-md-h1">{english ? "Core features" : "体系特色"}</h1>
        <p>
          {english
            ? "Maple React's design strengths appear both in individual controls and in cross-component contracts—spanning dual-platform alignment with Cedar React, four-layer theming, read/edit form inheritance, race-safe async data flows, and native mobile touch mechanics."
            : "Maple React 的特点既体现在单个移动端组件，也体现在跨组件的一致约定与业务闭环中——覆盖双端同构契约、四层主题系统、表单阅读与编辑继承、异步竞态隔离与原生触控手势。"}
        </p>
        {strengthGroups.map((group) => (
          <section key={group.id} id={group.id} className="example-group">
            <h2 className="ds-md-heading ds-md-h2">{group.heading[locale]}</h2>
            {group.items.map((item) => (
              <div key={item.title[locale]} style={{ marginBottom: 24 }}>
                <h3 className="ds-md-heading ds-md-h3">{item.title[locale]}</h3>
                <p>{item.summary[locale]}</p>
                <p>
                  <a className="ds-md-link" data-docs-link href={docsHref(item.targetRoute, locale)}>
                    {english ? "Open interactive demo →" : "打开对应交互示例 →"}
                  </a>
                  {" · "}
                  <span>{english ? "Related: " : "相关章节："}</span>
                  {item.related.map((rel, relIdx) => (
                    <span key={rel.route}>
                      {relIdx > 0 ? (english ? ", " : "、") : ""}
                      <a className="ds-md-link" data-docs-link href={docsHref(rel.route, locale)}>
                        {english ? rel.en : rel.zh}
                      </a>
                    </span>
                  ))}
                </p>
              </div>
            ))}
          </section>
        ))}
      </main>
    );
  }

  if (route === showcaseComponentsRoute) {
    const term = query.trim().toLowerCase();
    const filteredGroups = navigation.groups
      .filter((grp) => selectedGroup === "all" || grp.id === selectedGroup)
      .map((grp) => ({
        ...grp,
        items: visibleComponents.filter(
          (comp) =>
            comp.group === grp.id &&
            (!term || `${comp.id} ${comp.name}`.toLowerCase().includes(term)),
        ),
      }))
      .filter((grp) => grp.items.length > 0);

    return (
      <main className="ds-md-doc" lang={locale}>
        <h1 className="ds-md-heading ds-md-h1">
          {english ? "Component comparisons" : "逐组件对照"}
        </h1>
        <p>
          {english
            ? "Browse all Maple React components organized by the seven shared Cedar × Maple capability categories, with direct links to live interactive demos and CSS variable contracts."
            : "按与桌面端 Cedar 统一对齐的 7 大组件分类浏览全部 Maple React 移动端组件，直达各组件的实时交互示例、API 属性表与公开 CSS 变量契约。"}
        </p>

        <div className="comparison-summary">
          <span>
            <strong>{visibleComponents.length}</strong>
            {english ? "Component entries" : "个公开组件入口"}
          </span>
          <span>
            <strong>{navigation.groups.length}</strong>
            {english ? "Capability categories" : "大能力分类"}
          </span>
          <span>
            <strong>100%</strong>
            {english ? "Bilingual TSX demos & CSS variable docs" : "双语 TSX 示例与 CSS 变量契约覆盖"}
          </span>
        </div>

        <div className="comparison-filters" role="search" aria-label={english ? "Filter component catalog" : "筛选组件目录"}>
          <label>
            {english ? "Search component" : "搜索组件名称或 ID"}
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={english ? "e.g. Select, DateRange, SwipeCell..." : "例如 Select、日期、滑动单元格..."}
            />
          </label>
          <label>
            {english ? "Category" : "组件分类"}
            <select value={selectedGroup} onChange={(e) => setSelectedGroup(e.target.value)}>
              <option value="all">{english ? "All categories" : "全部分类"}</option>
              {navigation.groups.map((grp) => (
                <option key={grp.id} value={grp.id}>
                  {english ? grp.en : grp.label}
                </option>
              ))}
            </select>
          </label>
        </div>

        {filteredGroups.map((grp) => (
          <section key={grp.id} id={`catalog-group-${grp.id}`} className="example-group">
            <h2 className="ds-md-heading ds-md-h2">{english ? grp.en : grp.label}</h2>
            <div className="showcase-hub__grid">
              {grp.items.map((comp) => {
                const pascal = comp.id
                  .split("-")
                  .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
                  .join("");
                const displayTitle = english ? pascal : comp.name;
                return (
                  <article key={comp.id} className="comparison-card" style={{ margin: 0 }}>
                    <header>
                      <div>
                        <span style={{ fontSize: 12, color: "var(--site-muted)" }}>
                          {english ? grp.en : grp.label}
                        </span>
                        <h2>
                          <a
                            className="ds-md-link"
                            data-docs-link
                            href={docsHref(`components/${comp.id}`, locale)}
                          >
                            {displayTitle} ↗
                          </a>
                        </h2>
                      </div>
                      <code className="ds-md-code">{`@maple-design/ui-react/${comp.id}`}</code>
                    </header>
                    <div className="comparison-demo-links">
                      <a
                        className="ds-md-link"
                        data-docs-link
                        href={docsHref(`components/${comp.id}`, locale)}
                      >
                        {english ? "Live demos" : "交互示例"}
                      </a>
                      <a
                        className="ds-md-link"
                        data-docs-link
                        href={`${docsHref(`components/${comp.id}`, locale)}#api`}
                      >
                        {english ? "Props & API" : "API 与类型"}
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        ))}
      </main>
    );
  }

  const scenario = scenarios.find((item) => item.route === route) ?? scenarios[0];
  return (
    <main className="ds-md-doc" lang={locale}>
      <h1 className="ds-md-heading ds-md-h1">{scenario.title[locale]}</h1>
      <p>{scenario.lead[locale]}</p>
      <ol>
        {scenario.steps[locale].map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
      <LocaleProvider locale={locale} messages={{ "en-US": enUS, "zh-CN": zhCN }}>
        {scenario.sections.map((sec) => (
          <section key={sec.id} className="example-group">
            <h2 id={sec.id} className="ds-md-heading ds-md-h2">
              {sec.heading[locale]}
            </h2>
            <p>{sec.description[locale]}</p>
            <div className="example-card">
              <LocalizedExample path={`${sec.demoBase}.${locale}.tsx`} locale={locale} />
            </div>
          </section>
        ))}
      </LocaleProvider>
      <p>
        <a className="guide-link" data-docs-link href={docsHref(showcaseRoute, locale)}>
          {english ? "← Back to Features and scenarios overview" : "← 返回特色与场景总览"}
        </a>
      </p>
    </main>
  );
}
