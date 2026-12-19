import { sourceImports } from "./package-boundary-check.mjs";
import { standaloneSource } from "../../packages/ui/docs/standalone-source.ts";
import { glob, readdir, readFile, access, mkdtemp, writeFile, rm } from "node:fs/promises";
import { execFileSync } from "node:child_process";
import path from "node:path";
import { tmpdir } from "node:os";
import { symlink, mkdir } from "node:fs/promises";
import { createRequire } from "node:module";
import { API, ModuleKind } from "typescript/sync";
import { build } from "vite";
import uiBuild from "../../packages/ui/ui-build.config.mjs";
const componentAliases = [
  ["action-sheet", "ActionSheet"],
  ["affix", "Affix"],
  ["alert", "Alert"],
  ["auto-complete", "AutoComplete"],
  ["avatar", "Avatar AvatarGroup"],
  ["back-top", "BackTop"],
  ["badge", "Badge"],
  ["breadcrumb", "Breadcrumb BreadcrumbItem"],
  ["button", "Button ButtonGroup"],
  ["card", "Card"],
  ["carousel", "Carousel CarouselItem"],
  ["cascader", "Cascader CascaderPanel"],
  ["cell", "Cell"],
  ["checkbox", "Checkbox CheckboxGroup"],
  ["code", "Code"],
  ["col", "Col"],
  ["collapse", "Collapse CollapseItem"],
  ["context", "Context"],
  ["count-to", "CountTo"],
  ["countdown", "Countdown"],
  ["date", "Date DatePicker"],
  ["date-range", "DateRange DateRangePicker"],
  ["dialog", "Dialog"],
  ["divider", "Divider"],
  ["drag", "Drag"],
  ["ellipsis", "Ellipsis"],
  ["empty", "Empty"],
  ["fab", "Fab"],
  ["field-decorator", "FieldDecorator"],
  ["floating-panel", "FloatingPanel"],
  ["form", "Form FormItem"],
  ["form-details", "FormDetails"],
  ["grid", "Grid GridItem"],
  ["highlighter-provider", "HighlighterProvider"],
  ["hover", "Hover HoverOverlay"],
  ["icon", "Icon"],
  ["image", "Image ImagePreviewAction ImagePreview ImagePreviewGroup"],
  ["index-bar", "IndexAnchor IndexBar"],
  ["infinite-scroll", "InfiniteScroll"],
  ["input", "Input InputGroup InputGroupLabel InputPassword"],
  ["input-number", "InputNumber"],
  ["input-tag", "InputTag"],
  ["lazy", "Lazy"],
  ["link", "Link"],
  ["list", "List ListItem"],
  ["loading", "Loading"],
  ["loading-bar", "LoadingBar"],
  ["locale", "Locale"],
  ["locale-provider", "LocaleProvider"],
  ["mention", "Mention"],
  ["menu", "Menu MenuOption"],
  ["message", "Message"],
  ["nav-menu", "NavMenu NavMenuItem"],
  ["notice-bar", "NoticeBar"],
  ["number-keyboard", "NumberKeyboard"],
  ["overlay", "Overlay"],
  ["page-header", "PageHeader"],
  ["pagination", "Pagination"],
  ["paper", "Paper"],
  ["people-select", "PeopleSelect"],
  ["picker", "Picker"],
  ["popover", "Popover"],
  ["popup", "Popup"],
  ["progress", "Progress"],
  ["progress-group", "ProgressGroup"],
  ["pull-refresh", "PullRefresh"],
  ["radio", "Radio RadioGroup"],
  ["rate", "Rate"],
  ["result", "Result"],
  ["ripple", "Ripple"],
  ["row", "Row"],
  ["safe-area", "SafeArea"],
  ["search", "Search"],
  ["section", "Section"],
  ["select", "Optgroup Option Select"],
  ["signature", "Signature"],
  ["skeleton", "Skeleton SkeletonLine SkeletonShape"],
  ["slider", "Slider"],
  ["space", "Space"],
  ["split-button", "SplitButton"],
  ["statistic", "Statistic"],
  ["steps", "Step Steps"],
  ["swipe-cell", "SwipeCell"],
  ["switch", "Switch"],
  ["tab-bar", "TabBar TabBarItem"],
  ["table", "TableColumn Table Tbody Td Th Thead Tr"],
  ["tabs", "TabItem TabNav TabPane Tabs TabsItems TabsNavs"],
  ["tag", "Tag"],
  ["textarea", "Textarea"],
  ["theme-provider", "ThemeProvider"],
  ["themes", "Themes"],
  ["time", "Time TimePicker"],
  ["time-range", "TimeRange TimeRangePicker"],
  ["timeline", "Timeline TimelineItem"],
  ["tooltip", "Tooltip"],
  ["trigger", "Trigger"],
  ["upload", "Upload"],
  ["verification-code", "VerificationCode"],
  ["watermark", "Watermark"],
];
const folder = path.resolve("packages/ui");
const pkg = JSON.parse(
  await readFile(path.join(folder, "package.json"), "utf8"),
);
const dualEntries = [];
const exportTargets = new Set();
for (const [entry, target] of Object.entries(pkg.exports)) {
  if (typeof target === "string") {
    exportTargets.add(target);
    continue;
  }
  if ("require" in target) {
    const { import: esm, require: cjs } = target;
    if ("types" in target || !esm?.types?.endsWith(".d.ts") || !cjs?.types?.endsWith(".d.cts")) {
      throw new Error(`Missing format-specific declarations for ${entry}`);
    }
    dualEntries.push(pkg.name + entry.slice(1));
    for (const file of [esm.types, esm.default, cjs.types, cjs.default])
      exportTargets.add(file);
  } else {
    for (const file of Object.values(target)) exportTargets.add(file);
  }
}
const runtimeEntries = dualEntries.filter(entry => !entry.endsWith("/style"));
for (const file of exportTargets) await access(path.join(folder, file));
if (
  pkg.dependencies &&
  Object.values(pkg.dependencies).some((v) => v.startsWith("workspace:"))
)
  throw new Error("Unpublished workspace dependency");
const require = createRequire(import.meta.url);
const library = require(path.join(folder, "es/index.cjs"));
if (
  !library.Button ||
  !library.ButtonGroup ||
  !library.Input ||
  !library.InputPassword ||
  !library.InputGroup
)
  throw new Error("Missing CJS exports");
const { renderToString } = require("react-dom/server");
const { createElement } = require("react");
const imageEntry = require(path.join(folder, "es/image/index.cjs"));
if (!imageEntry.ImagePreview || !library.ImagePreviewAction) throw new Error("Image preview exports missing");
const previewHtml = renderToString(createElement(imageEntry.ImagePreview, {
  defaultOpen: true, popupContainer: false, src: "map.svg", previewedImgProps: { alt: "Route map" },
}));
if (!previewHtml.includes('alt="Route map"') || !previewHtml.includes('data-image-preview-stage'))
  throw new Error("Inline image preview SSR failed");
const ssr = renderToString(
  createElement(
    library.ButtonGroup,
    null,
    createElement(library.Button, { loading: true }, "SSR"),
  ),
);
const inputSsr = renderToString(
  createElement(library.Input, {
    defaultValue: "SSR input",
    placeholder: "Name",
  }),
);
const tagSsr = renderToString(createElement(library.Tag, { checkable: true, defaultValue: false }, "Draft"));
const alertSsr = renderToString(createElement(library.Alert, { status: "warning", message: "Notice" }));
if (!tagSsr.includes('aria-checked="false"') || !alertSsr.includes('role="alert"') || !alertSsr.includes("Notice"))
  throw new Error("Tag or Alert SSR output is missing");
if (!inputSsr.includes("SSR input")) throw new Error("Input SSR failed");
if (!ssr.includes('aria-busy="true"')) throw new Error("Node SSR failed");
const detailsSSR = renderToString(createElement(library.FormDetails, {errorMessage:"Invalid", extraMessage:"Limit"}));
if (!detailsSSR.includes('role="alert"') || !detailsSSR.includes("Limit")) throw new Error("FormDetails SSR failed");
for (const status of library.resultStatuses) {
  const html = renderToString(createElement(library.Result, {status}));
  if (!html.includes("result__" + status) || !html.includes("<svg")) throw new Error("Result SSR failed for " + status);
}
const resultSSR = renderToString(createElement(library.Result, {status:"500", title:"Server error"}));
if (!resultSSR.includes("Server error") || !resultSSR.includes("<clipPath") || !resultSSR.includes('aria-hidden="true"')) throw new Error("Result SSR failed");
const linkSSR = renderToString(createElement(library.Link, {href:"/guide", loading:true}, "Guide"));
if (!linkSSR.includes('role="link"') || !linkSSR.includes('aria-busy="true"') || linkSSR.includes('href=')) throw new Error("Link SSR failed");
for (const component of ["input", "textarea"]) {
  const fieldCss = await readFile(path.join(folder, "es", component, "style.css"), "utf8");
  for (const selector of [".mp-field-presentation__panel", ".mp-button--status-primary", ".mp-button__loading", ".mp-loading__circle-block"]) {
    if (!fieldCss.includes(selector)) throw new Error(component + " stylesheet is missing " + selector);
  }
  const editorPanel = /\.mp-popup\s+\.mp-field-presentation__panel\s*\{([^}]+)\}/.exec(fieldCss)?.[1] ?? "";
  for (const edge of ["left", "right", "bottom"]) {
    if (!editorPanel.includes("--mp-safe-area-" + edge))
      throw new Error(component + " field editor is missing the " + edge + " safe-area inset");
  }
}
const css = await readFile(path.join(folder, "es/style.css"), "utf8");
const utilitiesCss = await readFile(path.join(folder, "es/utilities/style.css"), "utf8");
for (const selector of [".mp-primary", ".mp-bg-info", ".mp-text-4", ".mp-fill-2", ".mp-color-border-3", ".mp-bg-0"]) {
  if (!css.includes(selector + " {") || !utilitiesCss.includes(selector + " {"))
    throw new Error("Missing semantic utility in full or standalone stylesheet: " + selector);
}
if (!utilitiesCss.includes("--mp-primary-6:") || utilitiesCss.includes(".mp-button__loading"))
  throw new Error("Standalone utility stylesheet must include theme tokens and exclude component rules");
const splitCss = await readFile(path.join(folder, "es/split-button/style.css"), "utf8");
for (const sheet of [css, splitCss]) {
  const bordered = ":is(.mp-button--variant-outline, .mp-button--variant-standard)";
  for (const selector of [
    ".mp-button-group--horizontal:dir(ltr) > " + bordered + " + " + bordered,
    ".mp-button-group--horizontal:dir(ltr) > .mp-button--variant-text + .mp-button--variant-text > .mp-button__border",
  ]) {
    if (!sheet.includes(selector)) throw new Error("SplitButton stylesheet is missing " + selector);
  }
}

const alertCss = await readFile(path.join(folder, "es/alert/style.css"), "utf8");
for (const stylesheet of [css, alertCss]) {
  if (!stylesheet.includes(".mp-alert--status-info,") ||
      !stylesheet.includes(".mp-alert--variant-default {") ||
      !stylesheet.includes(".mp-alert--variant-standard,") ||
      /\.mp-alert--standard\.mp-alert--\w+--variant-/.test(stylesheet)) {
    throw new Error("Alert variants must compile independently of other variant selectors");
  }
}

const toolbarTokens = ["toolbar-height", "toolbar-padding", "title-text-color", "title-font-size"];
const dateThemes = {
  date: [...toolbarTokens, "picker-body-height", "picker-body-padding", "picker-font-size", "picker-min-width",
    "picker-header-arrow-filter", "picker-header-padding", "picker-main-color", "picker-wheel-font-size", "input-trigger-padding", "picker-panel-border", "picker-panel-border-radius", "picker-panel-preferred-width",
    "picker-popover-max-height", "picker-actions-padding", "picker-range-preview-background-color",
    "picker-range-preview-outline", "picker-range-disabled-background-color", ...["height", "padding", "hint-font-size", "year-margin-bottom", "year-min-height",
    "year-font-size", "year-font-weight", "date-height", "date-font-size", "date-range-font-size", "date-font-weight",
    "date-justify-content"].map(suffix => "picker-title-" + suffix)],
  "date-range": [...toolbarTokens, ...["background-color", "border-radius", "summary-background-color", "summary-active-background-color",
    "summary-touch-height", "value-date-font-size", "values-font-weight", "column-label-height",
    "column-label-color", "column-label-font-size", "quick-time-width"].map(suffix => "picker-" + suffix)],
};
for (const [entry, suffixes] of Object.entries(dateThemes)) {
  const entryCss = await readFile(path.join(folder, "es", entry, "style.css"), "utf8");
  for (const suffix of suffixes) {
    const token = "--mp-" + entry + "-" + suffix;
    for (const sheet of [entryCss, css]) {
      if (!sheet.includes(token + ":") || !sheet.includes("var(" + token + ")")) {
        throw new Error("Missing date theme variable or consumer: " + token);
      }
    }
  }
}
const calendarGridTokens = [
  "day-picker-head-item-padding", "day-picker-content-item-width",
  "day-picker-content-item-min-height", "day-picker-content-item-padding",
  ...["month", "year"].flatMap(level => ["padding", "item-width", "item-height", "item-button-max-width"]
    .map(suffix => level + "-picker-" + suffix)),
];
for (const file of ["date/style.css", "date-range/style.css", "style.css"]) {
  const sheet = await readFile(path.join(folder, "es", file), "utf8");
  for (const token of calendarGridTokens) {
    if (!sheet.includes("var(--mp-" + token + ")")) throw new Error(file + " does not use " + token);
  }
  for (const selector of [
    ".mp-temporal-current--toggle-only > .mp-date-panel__order-error",
    ".mp-temporal-current--toggle-only > .mp-date-panel-actions__quick",
  ]) {
    if (!sheet.includes(selector)) throw new Error(file + " is missing range footer styling for " + selector);
  }
  if (!/\.mp-temporal-current--toggle-only\s*\{[^}]*flex-wrap:\s*wrap/.test(sheet) ||
      !/\.mp-temporal-current--toggle-only\s+\.mp-temporal-current__toggle\s*\{[^}]*white-space:\s*normal/.test(sheet)) {
    throw new Error(file + " is missing date range footer wrapping");
  }
}
for (const entry of ["date", "date-range", "time", "time-range"]) {
  const sheet = await readFile(path.join(folder, "es", entry, "style.css"), "utf8");
  if ((entry === "date" || entry === "date-range") && (
    !sheet.includes(".mp-date-field-popover .mp-date-panel__layout") ||
    !sheet.includes("--mp-trigger-available-height") ||
    !sheet.includes(".mp-date-field-popover .mp-date-panel__main > :first-child")
  )) {
    throw new Error(entry + " style is missing viewport fitting for the direct editor");
  }
  if (entry !== "time") {
    const underline = ".mp-range-endpoint-switch button[aria-pressed='true']::after";
    if (!sheet.includes(underline) || !sheet.includes(".mp-range-endpoint-switch button small")) {
      throw new Error(entry + " style is missing the two-line range endpoint switch");
    }
  }
  const used = new Set(Array.from(sheet.matchAll(/var\((--mp-internal-temporal-panel-[\w-]+)/g), match => match[1]));
  for (const token of used) {
    if (!sheet.includes(token + ":")) throw new Error(entry + " style is missing " + token);
  }
}
const menuCss = await readFile(path.join(folder, "es/menu/style.css"), "utf8");
if (!menuCss.includes(".mp-ripple {")) throw new Error("Menu stylesheet is missing its option ripple");
const messageCss = await readFile(path.join(folder, "es/message/style.css"), "utf8");
if (!messageCss.includes(".mp-svg-icon {")) throw new Error("Message stylesheet is missing the brand icon layout");
const selectCss = await readFile(path.join(folder, "es/select/style.css"), "utf8");
const pickerCss = await readFile(path.join(folder, "es/picker/style.css"), "utf8");
for (const selector of [".mp-picker__option-check[mp-picker-cover]", ".mp-picker__popup[mp-picker-cover]"]) {
  if (!pickerCss.includes(selector)) throw new Error("Picker stylesheet is missing " + selector);
}
const cascaderCss = await readFile(path.join(folder, "es/cascader/style.css"), "utf8");
for (const selector of [
  ".mp-input__inner",
  ".mp-selection-field__input",
  ".mp-selection-editor .mp-selected-options__options > .mp-input",
  "--mp-input-caret-color",
  ".mp-selected-options__details",
  ".mp-selected-options__remove",
  ".mp-popup--bottom",
]) {
  if (!cascaderCss.includes(selector)) throw new Error("Cascader stylesheet is missing " + selector);
}
if (!selectCss.includes(".mp-scrollbar-thumb")) throw new Error("Missing Select scrollbar in component CSS");
for (const selector of [".mp-index-bar__anchor-button {", ".mp-cascader-panel {", ".mp-scrollbar-thumb"]) {
  if (!css.includes(selector)) throw new Error(`Missing selector in packaged style.css: ${selector}`);
}
if (!css.includes(".mp-collapse-item__header-button") || !css.includes("--mp-button-md-height") || !css.includes(".mp-button"))
  throw new Error("Missing platform CSS");
// Real consumer resolution through the package manifest, including explicit style imports.
const consumer = await mkdtemp(path.join(tmpdir(), "react-ui-consumer-"));
try {
  await writeFile(
    path.join(consumer, "index.html"),
    '<div id="root"></div><script type="module" src="/main.tsx"></script>',
  );
  await writeFile(
    path.join(consumer, "main.tsx"),
    `import React from 'react'; import LayoutExample from './layout-en-US'; import DeliveryRegion from './deliveryregion-en-US'; import ProviderDemo from './provider-en-US'; import TeamUpdate from './mention-en-US'; import Destination from './autocomplete-en-US'; import PickupCode from './verificationcode-en-US'; import OrderQuantity from './inputnumber-en-US'; import PriceRange from './slider-en-US'; import DeliveryInstructions from './textarea-en-US'; import PickupKeyboard from './numberkeyboard-en-US'; import WorkspaceNavigation from './tabbar-en-US'; import RefreshRecords from './pullrefresh-en-US'; import DeliverySignature from './signature-en-US'; import DeliverySnippet from './code-en-US'; import DeliveryTabs from './tabs-en-US'; import PickupList from './src-list-example-demos-virtual-navigation-en-US'; import DeliveryCities from './inputtag-en-US'; import ShipmentManifest from './watermark-en-US'; import ShipmentProgress from './steps-en-US'; import OrderPages from './pagination-en-US'; import LoadingActions from './loadingbar-en-US'; import DeliveryNotice from './noticebar-en-US'; import OrderNote from './formdetails-en-US'; import TicketCount from './countto-en-US'; import SalesTotal from './statistic-en-US'; import RoundTimer from './countdown-en-US'; import ProjectTrail from './breadcrumb-en-US'; import NotificationChannels from './checkboxeditor-en-US'; import ShareOptions from './shareoptions-en-US'; import DeliverySheet from './deliverysheet-en-US'; import AddressCell from './addresscell-en-US'; import FabricSample from './imagethumbnail-en-US'; import TrailMaps from './imagegallery-en-US'; import RoutePreview from './imagepreview-en-US'; import ShippingBackdrop from './backdrop-en-US'; import DeliveryHover from './hover-en-US'; import RippleCounter from './ripple-en-US'; import RipplePreference from './context-en-US'; import RegionCoverage from './grid-en-US'; import DeliveryStatus from './icon-en-US'; import DeliveryRating from './rate-en-US'; import DeliverySpeed from './radio-en-US'; import EmailPreferences from './checkbox-en-US'; import DeliveryNote from './ellipsis-en-US'; import DeliveryQuestions from './collapse-en-US'; import OrderHistory from './affix-en-US'; import ShipmentFeed from './infinitescroll-en-US'; import BrandPreview from './themes-en-US'; import LocalAppearance from './themeprovider-en-US'; import Updates from './backtop-en-US'; import ShippingSection from './section-en-US'; import ProjectHeader from './pageheader-en-US'; import SaveActions from './splitbutton-en-US'; import ExportMenu from './menu-en-US'; import DeliveryCard from './card-en-US'; import DeliveryHistory from './timeline-en-US'; import StorageUsage from './progressgroup-en-US'; import UploadProgress from './progress-en-US'; import ResultPreview from './result-en-US'; import GuideLink from './link-en-US'; import Feedback from './feedback-en-US'; import ProfileAvatar from './avatar-en-US'; import Reviewers from './reviewers-en-US'; import DraftHint from './tooltip-en-US'; import DeliveryUpdates from './switch-en-US'; import DeliveryEditor from './switcheditor-en-US'; import NotificationSettings from './form-en-US'; import DeliveryDetails from './trigger-en-US'; import SavedItems from './empty-en-US'; import ListPreview from './loading-en-US'; import {createRoot} from 'react-dom/client'; import {Input} from '@maple-design/ui-react/input'; import '@maple-design/ui-react/reset.css'; import '@maple-design/ui-react/style'; import '@maple-design/ui-react/input/style'; createRoot(document.getElementById('root')!).render(React.createElement(React.Fragment, null, React.createElement(LayoutExample), React.createElement(Input, {defaultValue: 'consumer'}), React.createElement(ProfileAvatar), React.createElement(Reviewers), React.createElement(DraftHint), React.createElement(DeliveryUpdates), React.createElement(DeliveryEditor), React.createElement(NotificationSettings), React.createElement(GuideLink), React.createElement(ResultPreview), React.createElement(UploadProgress), React.createElement(StorageUsage), React.createElement(DeliveryHistory), React.createElement(DeliveryCard), React.createElement(NotificationChannels), React.createElement(ShareOptions), React.createElement(DeliverySheet), React.createElement(AddressCell), React.createElement(FabricSample), React.createElement(TrailMaps), React.createElement(RoutePreview), React.createElement(ShippingBackdrop), React.createElement(DeliveryHover), React.createElement(RippleCounter), React.createElement(RipplePreference), React.createElement(RegionCoverage), React.createElement(DeliveryStatus), React.createElement(DeliveryRating), React.createElement(DeliverySpeed), React.createElement(EmailPreferences), React.createElement(DeliveryNote), React.createElement(DeliveryQuestions), React.createElement(OrderHistory), React.createElement(ShipmentFeed), React.createElement(BrandPreview), React.createElement(LocalAppearance), React.createElement(Updates), React.createElement(ShippingSection), React.createElement(ProjectHeader), React.createElement(SaveActions), React.createElement(ExportMenu), React.createElement(ProjectTrail), React.createElement(RoundTimer), React.createElement(SalesTotal), React.createElement(TicketCount), React.createElement(OrderNote), React.createElement(LoadingActions), React.createElement(DeliveryNotice), React.createElement(Destination), React.createElement(DeliveryRegion), React.createElement(ProviderDemo), React.createElement(TeamUpdate), React.createElement(PickupCode), React.createElement(OrderQuantity), React.createElement(PriceRange), React.createElement(DeliveryInstructions), React.createElement(PickupList), React.createElement(DeliveryTabs), React.createElement(DeliverySnippet), React.createElement(DeliverySignature), React.createElement(RefreshRecords), React.createElement(WorkspaceNavigation), React.createElement(PickupKeyboard), React.createElement(DeliveryCities), React.createElement(ShipmentManifest), React.createElement(ShipmentProgress), React.createElement(OrderPages), React.createElement(DeliveryDetails), React.createElement(Feedback), React.createElement(SavedItems), React.createElement(ListPreview)));`,
  );
  const demoFiles = ["text-field-defaults.tsx", "component-aliases.ts"];
  const cssImports = Object.keys(pkg.exports).filter(entry => entry.endsWith(".css"))
    .map(entry => 'import "' + pkg.name + entry.slice(1) + '";');
  await writeFile(path.join(consumer, "public-styles.ts"), cssImports.join("\n"));
  demoFiles.push("public-styles.ts");
  const aliasTypes = [`import * as root from "${pkg.name}";`];
  aliasTypes.push(
    `import type { PickerInstance, PickerSelection } from "${pkg.name}/picker";`,
    'export function confirmRegion(instance: root.PickerInstance): PickerInstance { instance.confirm(); instance.cancel(); return instance; }',
    'export const regionEvents: root.PickerProps = { onConfirm: (...selection: PickerSelection) => selection[2].map(option => option.text) };',
    'export const installedVersion: string = root.version;',
    'export const timeUpdate: root.TimePickerEmits = { onValueChange(value) { const time: string = value; void time; } };',
    'export const timeRangeUpdate: root.TimeRangePickerEmits = { onValueChange(value) { const pair: string[] = value; void pair; } };',
    'export const dateValueEvents: root.DateRangePickerEmits = { onValueChange(value) { void value; } } satisfies root.DateEmits;',
    `import type { DateRangeProps as NativeDateRangeProps } from "${pkg.name}/date-range";`,
    `import type { TimeRangeProps as NativeTimeRangeProps } from "${pkg.name}/time-range";`,
    'export const nativeRangeForm = {name:"delivery",form:"order",required:true,list:"slots",pattern:".+",minLength:2,maxLength:12} satisfies NativeDateRangeProps & NativeTimeRangeProps;',
    '// @ts-expect-error date fields accept native attributes directly',
    'root.Date.setPropsDefaults({inputAttrs:{name:"visit"}});',
    '// @ts-expect-error time fields accept native attributes directly',
    'root.Time.setPropsDefaults({inputAttrs:{name:"pickup"}});',
    '// @ts-expect-error numeric fields accept native attributes directly',
    'root.InputNumber.setPropsDefaults({inputAttrs:{required:true}});',
    '// @ts-expect-error radios accept native attributes directly',
    'root.Radio.setPropsDefaults({inputAttrs:{required:true}});',
    '// @ts-expect-error native input attributes are top-level props',
    'root.Input.setPropsDefaults({inputAttrs:{name:"parcel"}});',
    '// @ts-expect-error native textarea attributes are top-level props',
    'root.Textarea.setPropsDefaults({textareaAttrs:{name:"notes"}});',
    'root.DateRange.setPropsDefaults({placeholder:["Departure","Arrival"]});',
    'root.TimeRange.setPropsDefaults({placeholder:"Service hours"});',
    '// @ts-expect-error range fields accept shared native attributes at the top level',
    'root.DateRange.setPropsDefaults({inputAttrs:[{name:"departure"}]});',
    '// @ts-expect-error time range fields expose endpoint placeholders directly',
    'root.TimeRange.setPropsDefaults({inputAttrs:[{name:"opening"}]});',
    'root.ImagePreviewAction.setPropsDefaults({name:"Zoom",disabled:true});',
    'root.FloatingPanel.setPropsDefaults({anchors:[100,300],duration:200});',
    'root.SwipeCell.setPropsDefaults({rightWidth:80,name:"delivery"});',
    'root.IndexBar.setPropsDefaults({sticky:false});',
    'root.IndexBar.Anchor.setPropsDefaults({index:0});',
    'root.Drag.setPropsDefaults({axis:"x",popupContainer:false});',
    'root.Fab.setPropsDefaults({placement:"left",defaultOpen:true});',
    'root.NoticeBar.setPropsDefaults({closable:true,text:"Saved"});',
    'root.Carousel.Item.setPropsDefaults({});',
    'root.NavMenu.setPropsDefaults({defaultActiveItem:0});',
    'root.NavMenu.Item.setPropsDefaults({label:"Archive"});',
    'root.Select.OptGroup.setPropsDefaults({label:"Ports"});',
    'root.Select.Option.setPropsDefaults({value:0,label:"Harbor"});',
    'root.Tabs.TabPane.setPropsDefaults({title:"Notes"});',
    'root.Tabs.TabNav.setPropsDefaults({disabled:true});',
    'root.Tabs.TabItem.setPropsDefaults({lazyLoad:true});',
    'root.Tabs.TabsItems.setPropsDefaults({});',
    'root.Tabs.TabsNavs.setPropsDefaults({});',
    'root.Menu.setPropsDefaults({hideOnSelect:false});',
    'root.Menu.Option.setPropsDefaults({label:"Archive"});',
    'root.Input.GroupLabel.setPropsDefaults({});',
    'root.Checkbox.Group.setPropsDefaults({max:2,defaultValue:[1]});',
    'root.Countdown.setPropsDefaults({time:60000,autoStart:false});',
    'root.Pagination.setPropsDefaults({defaultValue:3,defaultPageSize:20,showPageSize:true});',
    'root.Dialog.setPropsDefaults({simple:true}); root.Overlay.setPropsDefaults({zIndex:37}); root.Table.setPropsDefaults({size:"sm",showHeader:false,scrollbar:{type:"track"}});',
    'root.Table.Column.setPropsDefaults({align:"right",title:"Amount"}); root.TableColumn.setPropsDefaults({title:undefined});',
    'root.Table.Thead.setPropsDefaults({className:"header"}); root.Table.Tbody.setPropsDefaults({className:"body"});',
    'root.Table.Tr.setPropsDefaults({checked:true}); root.Table.Th.setPropsDefaults({scope:"col"});',
    'root.Table.Td.setPropsDefaults({colSpan:2});',
    'root.List.setPropsDefaults({size:"lg"}); root.List.Item.setPropsDefaults({suffix:"End"});',
    'root.Timeline.setPropsDefaults({reverse:true}); root.Timeline.Item.setPropsDefaults({dotType:"hollow"});',
    'export const typedList = root.List<{id:number}>;',
    'root.Time.setPropsDefaults({readPretty: true}); root.Time.Picker.setPropsDefaults({disableConfirm: true});',
    'root.TimeRange.setPropsDefaults({separator: " / "}); root.TimeRange.Picker.setPropsDefaults({showNextDay: true});',
    'root.Date.setPropsDefaults({readPretty: true}); root.Date.Picker.setPropsDefaults({showCurrent: false});',
    'root.Date.Picker.setPropsDefaults({emptyValue:()=>0}); root.DateRange.Picker.setPropsDefaults({emptyValue:()=>undefined});',
    'root.DateRange.setPropsDefaults({readPretty: true}); root.DateRange.Picker.setPropsDefaults({showCurrent: false});',
    'root.InputNumber.setPropsDefaults({defaultValue: 17}); root.InputTag.setPropsDefaults({placeholder: "Warehouse"});',
    'root.VerificationCode.setPropsDefaults({length: 3}); root.Rate.setPropsDefaults({count: 4});',
    'root.AutoComplete.setPropsDefaults({placeholder: "City"}); root.Mention.setPropsDefaults({defaultValue: "Team"});',
    'root.Slider.setPropsDefaults({defaultValue: 17}); root.Search.setPropsDefaults({defaultValue: "Orders"});',
    'root.Grid.setPropsDefaults({cols: 6}); root.Grid.Item.setPropsDefaults({span: 2});',
    'root.Steps.setPropsDefaults({changeable: true}); root.Steps.Step.setPropsDefaults({status: "error"});',
    'root.Collapse.setPropsDefaults({accordion: true}); root.Collapse.Item.setPropsDefaults({headingLevel: 3});',
    'root.Breadcrumb.setPropsDefaults({maxCount: 4}); root.Breadcrumb.Item.setPropsDefaults({separator: "/"});',
    'root.Radio.setPropsDefaults({disabled: false}); root.Radio.Group.setPropsDefaults({orientation: "vertical"});',
    `import { Carousel, type CarouselSlots, type CarouselItemSlots, type CarouselEmits } from "${pkg.name}/carousel";`,
    'export const carouselRendering: CarouselSlots = {renderIndicator:({slideNumber,length})=>slideNumber+"/"+length};',
    'export const carouselContent: CarouselItemSlots = {children:"Route"};',
    'export const carouselEvents: CarouselEmits = {onChange:(current,previous,manual)=>{void [current,previous,manual];}};',
    'Carousel.setPropsDefaults({autoPlay:{interval:4000,hoverToPause:true}});',

    `import type { DialogBeforeHookContext, DialogBeforeHookDone, DialogAction, DialogBeforeClose } from "${pkg.name}/dialog";`,
    'export function completeClose(done:DialogBeforeHookDone, context:root.DialogBeforeHookContext) { if (!context.signal.aborted) done(); }',
    'export const archiveGuard:DialogBeforeClose = (payload:{action:DialogAction}, done:root.DialogBeforeHookDone, context:DialogBeforeHookContext) => completeClose(done, context);',

    `import { defineTableConfig, type TypedTableColumn, type TypedTableRowKey } from "${pkg.name}/table";`,
    'type Order = {id:number; items:{units:number}[]};',
    'export const orderTable = defineTableConfig<Order>({data:[], rowKey:"id", rowNumber:{}, filterIconAlignLeft:false, columns:[{dataIndex:"items[0].units", sortable:{sortDirections:["ascend"], sorter:(a,b)=>a.id-b.id}}]});',
    '// @ts-expect-error nested field must exist on the business record',
    'export const wrongColumn: TypedTableColumn<Order> = {dataIndex:"items[0].missing"};',
    '// @ts-expect-error array fields cannot serve as row keys',
    'export const wrongKey: TypedTableRowKey<Order> = "items";',
    `import { cascaderProps, cascaderPanelProps } from "${pkg.name}/cascader";`,
    'root.Cascader.setPropsDefaults({defaultValue:cascaderProps.defaultValue.default({pathMode:true}),searchFields:cascaderProps.searchFields.default(),virtualListProps:{height:180}});',
    'root.Cascader.CascaderPanel.setPropsDefaults({options:cascaderPanelProps.options.default()});',
    `import { selectProps } from "${pkg.name}/select";`,
    `import type { SelectProps, SelectEmptyValue } from "${pkg.name}/select";`,
    'const clearSelect: SelectEmptyValue = () => undefined;',
    'export const nullableSelect: SelectProps = {value:null,defaultValue:null,emptyValue:clearSelect};',
    'export function reportEmptySelect(callback: NonNullable<root.SelectProps["onValueChange"]>) { callback(null); callback(undefined); }',
    'root.Select.setPropsDefaults({ defaultValue: selectProps.defaultValue.default({ multiple:true }), searchFields: selectProps.searchFields.default(), scrollbar: { type:"track" } });',
    `import { uploadProps } from "${pkg.name}/upload";`,
    'root.Upload.setPropsDefaults({ defaultValue: uploadProps.defaultValue.default(), triggerPosition: uploadProps.triggerPosition.default, elevation: true });',
    `import { searchProps } from "${pkg.name}/search";`,
    'root.Search.setPropsDefaults({ fields: searchProps.fields.default(), editMode: searchProps.editMode.default, variant: searchProps.variant.default });',
    `import { peopleSelectProps } from "${pkg.name}/people-select";`,
    'root.PeopleSelect.setPropsDefaults({ defaultValue: peopleSelectProps.defaultValue.default({ multiple: true }), searchFields: peopleSelectProps.searchFields.default() });',
    `import { localeProviderProps, type LocaleProviderInstance } from "${pkg.name}/locale-provider";`,
    'export const providerRef = (node: LocaleProviderInstance | null) => node?.getAttribute("dir");',
    'root.LocaleProvider.setPropsDefaults({ locale: localeProviderProps.locale.default });',
    `import { formProps, formItemProps } from "${pkg.name}/form";`,
    `import type { FormColProps, FormLabelFlex, FormItemAsteriskPosition, FormItemValidateStatus, FormValidateErrors, FormSubmitError } from "${pkg.name}/form";`,
    'export function layoutOptions(col: FormColProps, flex: FormLabelFlex, star: FormItemAsteriskPosition, status: FormItemValidateStatus): root.FormItemProps { return { labelColProps: col, wrapperColProps: col, labelColFlex: flex, asteriskPosition: star, validateStatus: status }; }',
    'export function validationResult(form: root.FormInstance): Promise<FormValidateErrors> { return form.validate(); }',
    `import type { FormFieldData, FormEditingError, FormInstance, FormItemInstance, FormRule, FormRuleContext, FormRules, FormValidatedError } from "${pkg.name}/form";`,
    'export const pickupRule: FormRule<string> = (value, { field }: FormRuleContext) => field === "code" && value.length > 2 || "Required";',
    'export const pickupRules: root.FormRules = { code: pickupRule } satisfies FormRules;',
    'export function setFieldMessage(form: FormInstance, item: FormItemInstance): Promise<root.FormValidateErrors<FormValidatedError>> { const data: FormFieldData = { status: "danger", message: "Already in use" }; form.setFields({ code: data }); void item.validate(); return form.validateField("code"); }',
    'export const editorError: root.FormEditingError = { field: "editing", message: "Finish editing" } satisfies FormEditingError;',
    'export const failedSubmit: NonNullable<root.FormProps["onSubmitFailed"]> = ({ errors }) => { const failure: FormSubmitError | undefined = errors.first; return failure?.message; };',
    'export const customErrors: root.FormValidateErrors<{ field: string; message: string; code: number }> = { first: { field: "first", message: "Required", code: 1 } };',
    `import type { FormBeforeFieldCommit, FormFieldEditMode, FormEmits, FormSlots, FormItemSlots } from "${pkg.name}/form";`,
    'export const formModes: FormFieldEditMode[] = ["direct", "popup"] satisfies root.FormFieldEditMode[];',
    'export const beforeSave: FormBeforeFieldCommit = ({ value, previousValue }, done, { signal, event }) => { if (event?.defaultPrevented || signal.aborted) return false; done(value !== previousValue); };',
    'export const switchGuard: root.SwitchProps = { beforeCommit: beforeSave };',
    'export const formCallbacks = { onSubmit: ({values}, event) => { event.preventDefault(); return values; }, onReset: event => event.preventDefault() } satisfies FormEmits;',
    'export const formContent: FormSlots = { children: "Order" };',
    'export const itemContent: FormItemSlots = { children: "Text", label: "Order", help: "Required", extra: "Details" };',
    `import Space, { spaceProps, type SpaceInstance, type SpaceProps } from "${pkg.name}/space";`,
    `import Divider, { dividerProps, type DividerInstance, type DividerProps } from "${pkg.name}/divider";`,
    'export const spaceLayoutOptions = { size: [8, "2rem"], align: "baseline", split: "·", wrap: spaceProps.wrap.default } satisfies SpaceProps & root.SpaceProps;',
    'export const dividerLineOptions = { inset: [6, "1rem"], orientation: "vertical", type: dividerProps.type.default, thickness: 1 } satisfies DividerProps & root.DividerProps;',
    'export function layoutNodes(space: SpaceInstance, divider: DividerInstance): [root.SpaceInstance, root.DividerInstance] { return [space, divider]; }',
    'export const spaceComponent: typeof root.Space = Space;',
    'export const dividerComponent: typeof root.Divider = Divider;',
    `import type { LoadingDirectiveOptions as RootOverlayOptions } from "${pkg.name}";`,
    `import type { LoadingDirectiveOptions as EntryOverlayOptions, LoadingOverlayProps } from "${pkg.name}/loading";`,
    'export function overlayProps(host: HTMLElement, options: RootOverlayOptions): LoadingOverlayProps { const entry: EntryOverlayOptions = options; return { host, ...entry }; }',
    '// @ts-expect-error reusable overlay options require an explicit loading state',
    'export const missingLoadingState: EntryOverlayOptions = { tip: "Refreshing" };',
    `import type { InputEmits, InputSlots, InputExpose, InputGroupSlots, InputPasswordEmits, InputPasswordSlots, InputPasswordExpose } from "${pkg.name}/input";`,
    'export const numericEvents: root.InputNumberEmits = { onValueChange(value) { const quantity: number | null | undefined = value; void quantity; } };',
    'export const inputEvents = { onClick(event) { const root: HTMLDivElement = event.currentTarget; void root; }, onValueChange(value) { const text: string | null = value; void text; }, onChange: (value, event) => { event.stopPropagation(); return value?.length; }, onPressEnter: event => event.currentTarget.select() } satisfies InputEmits;',
    'export const inputContent: InputSlots = { prefix: "USD", renderRead: value => value ?? "Empty" };',
    'export const groupContent: InputGroupSlots = { children: "Account" };',
    'export const passwordEvents: InputPasswordEmits = { ...inputEvents, onVisibilityChange: visible => Boolean(visible) };',
    'export const passwordContent: InputPasswordSlots = inputContent;',
    'export function selectInput(node: InputExpose | InputPasswordExpose) { node.focus(); node.select(); node.blur(); }',
    'export const typedInput: root.InputProps = { ...inputEvents, ...inputContent };',
    'export const typedPassword: root.InputPasswordProps = { ...passwordEvents, ...passwordContent };',
    `import type { TextareaHandle } from "${pkg.name}/textarea";`,
    'export const notesHandleProps: root.TextareaProps = { instanceRef: (handle: TextareaHandle | null) => { const current: root.TextareaHandle | null = handle; current?.focus({ preventScroll: true }); current?.textareaRef?.setSelectionRange(0, 2); current?.select(); current?.blur(); } };',
    `import type { InputHandle } from "${pkg.name}/input";`,
    'export const textHandleProps: root.InputProps = { instanceRef: (handle: InputHandle | null) => { const current: root.InputHandle | null = handle; current?.focus({ preventScroll: true }); current?.select(); current?.blur(); } };',
    `import type { InputNumberEmits, InputNumberSlots, InputNumberExpose } from "${pkg.name}/input-number";`,
    `import type { TextareaEmits, TextareaSlots, TextareaExpose } from "${pkg.name}/textarea";`,
    'export const numericProps: root.InputNumberProps = { ...({ onInput: (value, text) => value ?? text, onStep: (value, direction) => [value, direction] } satisfies InputNumberEmits), ...({ plus: "+", minus: "-", renderRead: (_value, text) => text } satisfies InputNumberSlots), instanceRef: (node: InputNumberExpose | null) => { node?.inputRef?.select(); } };',
    'export const notesProps: root.TextareaProps = { onClick: event => event.currentTarget.dataset, onClickCapture: event => event.target, ...({ onInput: event => event.currentTarget.value, onCommit: value => value } satisfies TextareaEmits), ...({ renderRead: (_value, text) => text } satisfies TextareaSlots) };',
    'export function focusNotes(node: root.TextareaExpose | TextareaExpose) { node.focus(); node.select(); }',
    `import type { TimeEmits, TimeSlots, TimePickerEmits, TimePickerSlots } from "${pkg.name}/time";`,
    'export const consumerTimeEmits: root.TimeEmits = { onChange(value, dates) { void value; void dates; }, onOpenChange(open) { void open; } } satisfies TimeEmits;',
    'export const consumerTimeSlots: root.TimeSlots = { renderRead: ({ text }) => text } satisfies TimeSlots;',
    'export const consumerTimePickerEmits: root.TimePickerEmits = { onConfirm(value, dates) { void value; void dates; } } satisfies TimePickerEmits;',
    'export const consumerTimePickerSlots: root.TimePickerSlots = { renderActions: scope => scope.canConfirm ? String(scope.value) : null } satisfies TimePickerSlots;',
    `import type { TimeRangeEmits, TimeRangeSlots, TimeRangePickerEmits, TimeRangePickerSlots } from "${pkg.name}/time-range";`,
    'export const consumerTimeRangeEmits: root.TimeRangeEmits = { onChange(value, dates) { void value; void dates; }, onOpenChange(open) { void open; } } satisfies TimeRangeEmits;',
    'export const consumerTimeRangeSlots: root.TimeRangeSlots = { renderRead: ({ text }) => text } satisfies TimeRangeSlots;',
    'export const consumerTimeRangePickerEmits: root.TimeRangePickerEmits = { onConfirm(value, dates) { void value; void dates; } } satisfies TimeRangePickerEmits;',
    'export const consumerTimeRangePickerSlots: root.TimeRangePickerSlots = { renderActions: scope => scope.canConfirm ? String(scope.value) : null } satisfies TimeRangePickerSlots;',
    `import type { DateEmits, DatePickerEmits } from "${pkg.name}/date";`,
    'export const consumerDateFieldEvents: root.DateEmits = { onChange: recordDateChange, onOpenChange: open => void open } satisfies DateEmits;',
    'export const consumerDatePanelEvents: DatePickerEmits = { onSelect: recordDateChange, onConfirm: recordDateChange, onPickerValueChange: recordDateChange } satisfies root.DatePickerEmits;',
    `import type { DateChangeArgs, DateEventPayload } from "${pkg.name}/date";`,
    'export function recordDateChange(...args: DateChangeArgs): void { const full: root.DateChangeArgs = args; const dates: DateEventPayload["dates"] = full[1]; const texts: root.DateEventPayload["texts"] = full[2]; void dates; void texts; }',
    `import type { DateRangeEmits, DateRangePickerEmits } from "${pkg.name}/date-range";`,
    'export const consumerDateRangeFieldEvents: root.DateRangeEmits = { onChange: recordDateChange, onOpenChange: open => void open } satisfies DateRangeEmits;',
    'export const consumerDateRangePanelEvents: DateRangePickerEmits = { onSelect: recordDateChange, onConfirm: recordDateChange, onPickerValueChange: recordDateChange } satisfies root.DateRangePickerEmits;',
    `import type { PickerEmits, PickerSlots } from "${pkg.name}/picker";`,
    'export const pickerEvents: root.PickerEmits = { onChange: (values, indexes, options) => void [values, indexes, options], onValueChange: values => void values.length } satisfies PickerEmits;',
    'export const pickerSlots: PickerSlots = { renderTitle: () => "Stops", renderConfirm: () => "Apply", renderCancel: () => "Cancel" } satisfies root.PickerSlots;',
    `import type { RateEmits as RatingEvents } from "${pkg.name}/rate";`,
    `import type { CheckboxGroupProps as SelectionGroup } from "${pkg.name}/checkbox";`,
    `import type { RadioEmits as SelectionEvents } from "${pkg.name}/radio";`,
    'export const ratingModel: root.RateEmits = { onValueChange: score => score?.toFixed(1) } satisfies RatingEvents;',
    'export const checkboxModel: root.CheckboxGroupProps = { onValueChange: values => values?.map(String) } satisfies SelectionGroup;',
    'export const radioModel: root.RadioGroupEmits = { onValueChange: value => String(value) } satisfies SelectionEvents;',
    `import type { SearchEmits, SearchSlots, SearchExpose } from "${pkg.name}/search";`,
    'export const consumerSearchEvents: root.SearchEmits = { onFieldChange: field => void field.length, onSearch: result => void result.modelValue } satisfies SearchEmits;',
    'export const consumerSearchSlots: SearchSlots = { renderLabel: () => "Ticket", action: "Cancel" } satisfies root.SearchSlots;',
    'export function focusSearch(instance: root.SearchExpose): void { const api: SearchExpose = instance; api.focus(); api.blur(); }',
    `import type { CascaderEditMode, CascaderEmits, CascaderSlots } from "${pkg.name}/cascader";`,
    'export const regionMode: root.CascaderEditMode = "direct" satisfies CascaderEditMode;',
    'export const cascaderEvents: root.CascaderEmits = { onKeyDown: event => { if (event.key === "Enter") event.preventDefault(); }, onFocus: event => void event.currentTarget.id, onBlur: event => void event.relatedTarget, onSearch: query => void query.length, onChange: value => void value } satisfies CascaderEmits;',
    'export const regionSlots: CascaderSlots = { renderLabel: item => item.label, renderArrowIcon: ({ focus, menuOpen }) => String(focus || menuOpen), renderSearchIcon: () => "Search", prefix: "From", renderClearIcon: ({ buttonProps }) => buttonProps["aria-label"], renderOption: node => node.path.map(part => part.label).join(" / ") } satisfies root.CascaderSlots;',
    `import type { TableColumnInstance } from "${pkg.name}/table";`,
    'type ColumnHasNoMountedInstance<T extends never> = T;',
    'export type DeclarationRef = ColumnHasNoMountedInstance<TableColumnInstance | root.TableColumnInstance>;',
    `import type { PeopleSelectEmits, PeopleSelectExpose, PeopleSelectSlots } from "${pkg.name}/people-select";`,
    'export const peopleEvents: root.PeopleSelectEmits = { onValueChange(value) { void value; }, onActionError(_error, action) { const kind: "call" | "chat" = action; void kind; } } satisfies PeopleSelectEmits;',
    'export const peopleContent: PeopleSelectSlots = { renderOption: person => person.label, renderRead: ({ people, text }) => people?.length ?? text, renderActions: ({ person, disabled }) => disabled ? null : person.mobile, renderLabel: person => person.label } satisfies root.PeopleSelectSlots;',
    'export const peoplePropsForConsumer: root.PeopleSelectProps = { ...peopleEvents, ...peopleContent };',
    'export function refreshPeople(instance: PeopleSelectExpose): Promise<void> { const api: root.PeopleSelectExpose = instance; api.focus(); api.blur(); return api.refresh(); }',
    `import type { SliderEmits, SliderSlots } from "${pkg.name}/slider";`,
    'export const sliderEvents: root.SliderEmits = { onStart() {}, onChange(value) { void value; }, onEnd(value) { void value; } } satisfies SliderEmits;',
    'export const sliderContent: SliderSlots = { renderRead: (_value, text) => text, renderButton: ({ currentValue, index }) => index + ": " + currentValue } satisfies root.SliderSlots;',
    'export const sliderPropsForConsumer: root.SliderProps = { ...sliderEvents, ...sliderContent };',
    'root.Form.setPropsDefaults({ layout: formProps.layout.default, labelColProps: formProps.labelColProps.default() });',
    'root.Form.Item.setPropsDefaults({ htmlFor: "delivery-note", labelComponent: formItemProps.labelComponent.default, validateTrigger: formItemProps.validateTrigger.default });',
    `import { switchProps, type SwitchProps, type SwitchShape, type SwitchSize, type SwitchVariant, type SwitchInstance } from "${pkg.name}/switch";`,
    'export const popupHosts: root.PopupContainer[] = [false, "#app", document.body];',
    'export function triggerHost(host: root.PopupContainer): NonNullable<root.TriggerProps["popupContainer"]> { return host; }',
    'root.Switch.setPropsDefaults({ shape: switchProps.shape.default, variant: switchProps.variant.default, checkedValue: switchProps.checkedValue.default });',
    'export const switchShapes: readonly SwitchShape[] = ["default","rounded","pill"] satisfies root.SwitchShape[];',
    'export const switchSizes: readonly SwitchSize[] = ["sm","md","lg"] satisfies root.SwitchSize[];',
    'export const switchVariants: readonly SwitchVariant[] = ["default","outline","tonal","line"] satisfies root.SwitchVariant[];',
    'export const switchAppearance = { shape: switchShapes[0], size: switchSizes[0], variant: switchVariants[0] } satisfies SwitchProps & root.SwitchProps;',
    'export function focusSwitch(node: SwitchInstance | root.SwitchInstance | null) { node?.focus(); }',
    `import { formDetailsProps } from "${pkg.name}/form-details";`,
    'root.FormDetails.setPropsDefaults({ errorMessage: formDetailsProps.errorMessage.default });',
    `import { popoverProps } from "${pkg.name}/popover";`,
    'root.Popover.setPropsDefaults({ placement: popoverProps.placement.default });',
    `import { tooltipProps } from "${pkg.name}/tooltip";`,
    'root.Tooltip.setPropsDefaults({ placement: tooltipProps.placement.default });',
    `import { triggerProps } from "${pkg.name}/trigger";`,
    `import type { TriggerReferenceSlotProps, TriggerSlots } from "${pkg.name}/trigger";`,
    'import { createElement as element } from "react";',
    'export const nestedAnchor = ({bindReference}: TriggerReferenceSlotProps) => element("div", null, element("button", bindReference({type:"button" as const}), "Open"));',
    'export const customTrigger = element(root.Trigger, { renderReference:nestedAnchor } satisfies TriggerSlots);',
    'root.Trigger.setPropsDefaults({ placement: triggerProps.placement.default });',
    `import { avatarProps, avatarGroupProps } from "${pkg.name}/avatar";`,
    `import { loadingProps } from "${pkg.name}/loading";`,
    `import { emptyProps } from "${pkg.name}/empty";`,
    'export const validSize = avatarProps.size.validator(32) && avatarGroupProps.maxCount.validator(2);',
    'root.Empty.setPropsDefaults({ imageSize: emptyProps.imageSize.default });',
    'root.Loading.setPropsDefaults({ type: loadingProps.type.default });',
    'root.Avatar.setPropsDefaults({ shape: avatarProps.shape.default, objectFit: avatarProps.objectFit.default });',
    'root.Avatar.Group.setPropsDefaults({ maxCount: root.avatarGroupProps.maxCount.default });',
    'export const reviewerGroup = element(root.Avatar.Group, { maxPopoverProps: { title: "Reviewers", open: true } });',
    '// @ts-expect-error AvatarGroup owns the overflow reference slot.',
    'export const invalidGroupOptions: root.AvatarGroupProps = { maxPopoverProps: { renderReference: () => null } };',
  );
  for (const [subpath, names] of componentAliases) {
    const namespace = "entry_" + subpath.replaceAll("-", "_");
    aliasTypes.push(`import * as ${namespace} from "${pkg.name}/${subpath}";`);
    for (const name of names.split(" ")) {
      const alias = "_" + name + "Component";
      const target = name === "Message" || name === "Notification" ? name + "Component" : name;
      aliasTypes.push(`export const ${alias}: typeof root.${alias} = ${namespace}.${target};`);
      aliasTypes.push(`export const ${alias}FromEntry: typeof ${namespace}.${alias} = root.${alias};`);
    }
  }
  await writeFile(path.join(consumer, "component-aliases.ts"), aliasTypes.join("\n"));
  await writeFile(path.join(consumer, "text-field-defaults.tsx"), [
    `import { Input, Textarea, inputGroupProps } from "${pkg.name}";`,
    `import { inputProps, inputPasswordProps, type InputPasswordInstance } from "${pkg.name}/input";`,
    `import { textareaProps, type WordLength, type WordSlice } from "${pkg.name}/textarea";`,
    'import { createRef } from "react";',
    'const ref = createRef<InputPasswordInstance>();',
    'const wordLength: WordLength = text => [...text].length;',
    'const wordSlice: WordSlice = (text, n) => [...text].slice(0, n).join("");',
    'Input.setPropsDefaults({ maxLength: 40, wordLength, wordSlice });',
    'Input.Password.setPropsDefaults({ visibilityToggle: true });',
    'Input.Group.setPropsDefaults({ variant: "outline" });',
    'Textarea.setPropsDefaults({ rows: 4 });',
    'export const validators = [inputProps.maxLength.validator, textareaProps.rows.validator, inputGroupProps.size.validator];',
    'export const field = <Input.Group><Input.Password ref={ref} visibilityToggle={inputPasswordProps.visibilityToggle.default} /><Textarea /></Input.Group>;',
  ].join("\n"));
  const locales = ["zh-CN", "en-US"];
  const sources = new Set();
  for await (const relative of glob("docs/**/*.{ts,tsx,js,jsx}", { cwd: folder })) {
    const page = path.join(folder, relative);
    const text = await readFile(page, "utf8");
    if (!text.includes("?raw")) continue;
    for (const specifier of sourceImports(page, text)) {
      if (specifier.endsWith(".tsx?raw")) {
        sources.add(path.resolve(path.dirname(page), specifier.slice(0, -4)));
      }
    }
  }
  // ComponentExamples also publishes paired examples discovered by Vite.
  for await (const relative of glob("src/*/example/**/*.{zh-CN,en-US}.tsx", { cwd: folder })) {
    sources.add(path.resolve(folder, relative));
  }
  if (!sources.size) throw new Error("No copyable TSX examples found in the documentation");
  const peerModules = path.resolve(process.env.REACT_CONSUMER_MODULES ?? "node_modules");
  const supportsActivity = Boolean(createRequire(import.meta.url)(path.join(peerModules, "react")).Activity);
  const needsActivity = text => /import\s*\{[^}]*\bActivity\b[^}]*\}\s*from\s*["']react["']/.test(text);
  let activityExamples = 0;
  const exampleText = new Set();
  for (const file of sources) {
    const match = /^(.*)\.(en-US|zh-CN)\.tsx$/.exec(file);
    if (!match) throw new Error("Missing example language in " + file);
    for (const locale of locales) {
      if (!sources.has(match[1] + "." + locale + ".tsx"))
        throw new Error("Missing documentation source for " + match[1] + " in " + locale);
    }
    const relative = path.relative(folder, match[1]);
    const stem = path.basename(relative).endsWith("Demo")
      ? path.basename(relative).slice(0, -4)
      : relative.startsWith("docs" + path.sep) ? relative.slice(5)
      : relative;
    const filename = stem.split(path.sep).join("-").toLowerCase() + "-" + match[2] + ".tsx";
    if (demoFiles.includes(filename)) throw new Error("Duplicate consumer example filename: " + filename);
    const text = await standaloneSource(await readFile(file, "utf8"), file);
    if (!supportsActivity && needsActivity(text)) {
      activityExamples++;
      continue;
    }
    exampleText.add(text.trim());
    await writeFile(path.join(consumer, filename), text);
    demoFiles.push(filename);
  }
  let markdownExamples = 0;
  for await (const relative of glob("src/**/*.md", { cwd: folder })) {
    const markdown = await readFile(path.join(folder, relative), "utf8");
    for (const [index, match] of Array.from(markdown.matchAll(/^```tsx\r?\n([\s\S]*?)^```[ \t]*$/gm)).entries()) {
      const authored = match[1].trim();
      // Compile complete components from Markdown alongside the preview sources.
      if (!/\bexport default function\b/.test(authored)) continue;
      const filename = "markdown-" + relative.split(path.sep).join("-") + "-" + (index + 1) + ".tsx";
      const text = await standaloneSource(authored, path.join(folder, relative, filename));
      if (exampleText.has(text) || (!supportsActivity && needsActivity(text))) continue;
      exampleText.add(text);
      await writeFile(path.join(consumer, filename), text + "\n");
      demoFiles.push(filename);
      markdownExamples++;
    }
  }
  console.log(`Checking ${sources.size - activityExamples} preview examples and ${markdownExamples} additional Markdown examples in the independent consumer`);
  if (activityExamples) console.log(`${activityExamples} preview examples use Activity from React 19.2`);
  for (const locale of locales) {
    const feedbackDoc = await readFile(path.join(folder, "docs", "feedback." + locale + ".md"), "utf8");
    const feedbackSource = await readFile(path.join(folder, "docs", "FeedbackDemo." + locale + ".tsx"), "utf8");
    if (!feedbackDoc.includes("```tsx\n" + feedbackSource + "```")) throw new Error("Feedback examples differ for " + locale);
    const layoutDoc = await readFile(path.join(folder, "docs", "layout." + locale + ".md"), "utf8");
    const layoutSource = await readFile(path.join(folder, "docs", "LayoutDemo." + locale + ".tsx"), "utf8");
    if (!layoutDoc.includes("```tsx\n" + layoutSource + "```")) throw new Error("Layout examples differ for " + locale);
    for (const [component, demo] of [
      ["watermark", "WatermarkDemo"],
      ["list", "virtual-navigation"],
      ["picker", "DeliveryRegionDemo"],
    ]) {
      const guide = await readFile(path.join(folder, "src", component, "docs", "examples." + locale + ".md"), "utf8");
      const filename = demo + "." + locale + ".tsx";
      const reference = '<demo src="../example/demos/' + filename + '"></demo>';
      const examplePath = path.join(folder, "src", component, "example/demos", filename);
      if (!guide.includes(reference) || !sources.has(examplePath))
        throw new Error("Missing linked " + component + " example for " + locale);
      if (component === "picker") {
        const regionSource = await readFile(examplePath, "utf8");
        if (!sourceImports(examplePath, regionSource).includes(pkg.name + "/json/area.json"))
          throw new Error("Missing standalone region data import for " + locale);
      }
    }
  }
  await mkdir(path.join(consumer, "node_modules/@types"), { recursive: true });
  for (const peer of ["react", "react-dom", "@types/react", "@types/react-dom"]) {
    await symlink(path.join(peerModules, peer), path.join(consumer, "node_modules", peer), "dir");
  }
  // Shiki is installed by applications that use the optional highlighting example.
  await symlink(path.join(folder, "node_modules/shiki"), path.join(consumer, "node_modules/shiki"), "dir");
  await mkdir(path.join(consumer, "node_modules/@maple-design"), {
    recursive: true,
  });
  const resolverArchive = path.join(consumer, "resolver.tgz");
  execFileSync("pnpm", ["--dir", path.resolve("packages/resolver"), "pack", "--out", resolverArchive]);
  const resolverFolder = path.join(consumer, "node_modules/@maple-design/resolver-react");
  await mkdir(resolverFolder);
  execFileSync("tar", ["-xzf", resolverArchive, "-C", resolverFolder, "--strip-components=1"]);
  const packed = JSON.parse(
    execFileSync(
      "pnpm",
      ["--dir", folder, "pack", "--pack-destination", consumer, "--json"],
      { encoding: "utf8" },
    ),
  );
  const iconPackage = "@maple-design/icons-react";
  const iconTarget = path.join(consumer, "node_modules", iconPackage);
  const iconArchive = path.join(consumer, "brand-icons.tgz");
  execFileSync("pnpm", [
    "--dir", path.resolve("packages/icons"), "pack", "--out", iconArchive,
  ]);
  await mkdir(iconTarget, { recursive: true });
  execFileSync("tar", ["-xzf", iconArchive, "-C", iconTarget, "--strip-components=1"]);
  const iconCheck = path.join(consumer, "check-packed-icons.mjs");
  await writeFile(iconCheck, await readFile("scripts/quality/check-packed-icons.mjs"));
  execFileSync(process.execPath, [iconCheck, iconPackage], { stdio: "inherit" });
  const installed = path.join(consumer, "node_modules/@maple-design/ui-react");
  await mkdir(installed, { recursive: true });
  execFileSync("tar", [
    "-xzf",
    packed.filename,
    "-C",
    installed,
    "--strip-components=1",
  ]);
  for (const file of exportTargets) await access(path.join(installed, file));
  console.log(`Verified ${exportTargets.size} export targets in the installed tarball`);
  for (const [entry, panel] of [["time", ".mp-time__panel"], ["time-range", ".mp-time-range__panel"]]) {
    const style = pkg.exports["./" + entry + "/style.css"].default;
    const css = await readFile(path.join(installed, style), "utf8");
    if (!css.includes(".mp-time-field-popover " + panel) ||
        !/--mp-time-popover-max-height:\s*calc\(100dvh/.test(css) ||
        !css.includes("var(--mp-trigger-available-height") ||
        !css.includes(".mp-time-field-popover .mp-" + entry + "-picker__actions")) {
      throw new Error(`Packed ${entry} style is missing viewport-bound popup rules`);
    }
  }
  const imports = uiBuild.components.map(component => pkg.name + "/" + component);
  const tableFeatures = {
    "table/features/filter": "useTableFilters",
    "table/features/filter/client": "filterTableData",
    "table/features/sort": "useTableSorting",
    "table/features/sort/client": "sortTableData",
  };
  execFileSync(process.execPath, ["--input-type=module", "--eval", `
    import { createRequire } from "node:module";
    const require = createRequire(import.meta.url);
    for (const [entry, name] of Object.entries(${JSON.stringify(tableFeatures)})) {
      const id = ${JSON.stringify(pkg.name)} + "/" + entry;
      if (typeof (await import(id))[name] !== "function" || typeof require(id)[name] !== "function")
        throw new Error("Invalid Table feature export: " + id);
    }
  `], { cwd: consumer, stdio: "inherit" });
  execFileSync(process.execPath, [path.resolve('scripts/quality/check-consumer-refs.mjs'), consumer, pkg.name], { stdio: 'inherit' });
  execFileSync(process.execPath, ["--input-type=module", "--eval", `
    import { createElement } from "react";
    import { renderToString } from "react-dom/server";
    import "react/jsx-runtime";
    const runtime = globalThis.process;
    try {
      globalThis.process = undefined;
      const { Result } = await import(${JSON.stringify(pkg.name + "/result")});
      const html = renderToString(createElement(Result, { status: "403", title: "Native ESM" }));
      if (!html.includes("<svg") || !html.includes("Native ESM")) throw new Error("Result ESM render failed");
    } finally {
      globalThis.process = runtime;
    }
  `], { cwd: consumer, stdio: "inherit" });
  const runtimeCheckFile = path.join(consumer, "check-runtime-exports.mjs");
  await writeFile(runtimeCheckFile, `
    import assert from "node:assert/strict";
    import { createRequire } from "node:module";
    const require = createRequire(import.meta.url);
    const areaPath = ${JSON.stringify(pkg.name + "/json/area.json")};
    const { default: regions } = await import(areaPath, { with: { type: "json" } });
    if (regions !== require(areaPath) || !regions[0].children[0].children[0].text)
      throw new Error("Missing region data in packed consumer");
    const rootESM = await import(${JSON.stringify(pkg.name)});
    const rootCJS = require(${JSON.stringify(pkg.name)});
    for (const entry of ${JSON.stringify(runtimeEntries)}) {
      const esmNames = Object.keys(await import(entry)).sort();
      const cjsNames = Object.keys(require(entry)).filter(name => name !== "__esModule").sort();
      assert.deepEqual(esmNames, cjsNames, "ESM and CommonJS exports differ for " + entry);
    }
    console.log("ESM and CommonJS exports match for ${runtimeEntries.length} packed JavaScript entries");

    const presentationPath = ${JSON.stringify(pkg.name + "/cascader/presentations")};
    for (const { presentations } of [await import(presentationPath), require(presentationPath)]) {
      if (typeof presentations.inline.component !== "function" ||
          presentations.inline.deferred(false) !== false || presentations.inline.deferred(true) !== false)
        throw new Error("Cascader inline presentation does not expose immediate selection");
    }

    const gridUtilsPath = ${JSON.stringify(pkg.name + "/grid/utils")};
    for (const { resolveItemData, setItemVisible } of [await import(gridUtilsPath), require(gridUtilsPath)]) {
      const item = resolveItemData(3, { span: 2, offset: 1 });
      if (item.span !== 3 || item.offset !== 1 || item.suffix)
        throw new Error("Grid utils did not normalize the item span and offset");
      const items = [false, false, false, true].map(suffix => ({ span: 1, offset: 0, suffix }))
        .map(item => resolveItemData(3, item));
      const result = setItemVisible({ cols: 3, collapsed: true, collapsedRows: 1, itemDataList: items });
      if (!result.overflow || result.displayIndexList.join() !== "0,1,3")
        throw new Error("Grid utils did not reserve a cell for the suffix");
    }
    const sizes = ["xs","sm","md","lg","xl"];
    const fieldVariants = ["filled","outline","standard"];
    for (const [entry, name, fields] of [
      ["field-decorator", "fieldDecoratorProps", {size:sizes, variant:fieldVariants}],
      ["date", "dateProps", {size:sizes, variant:fieldVariants}],
      ["date-range", "dateRangeProps", {size:sizes, variant:fieldVariants}],
      ["time", "timeProps", {size:sizes, variant:fieldVariants}],
      ["time-range", "timeRangeProps", {size:sizes, variant:fieldVariants}],
      ["menu", "menuProps", {size:sizes, submenuTrigger:["click","hover"]}],
      ["split-button", "splitButtonProps", {size:sizes, variant:["default","standard","text","outline","tonal"], status:rootESM.semanticStatuses}],
    ]) {
      const path = ${JSON.stringify(pkg.name)} + "/" + entry;
      for (const api of [rootESM, rootCJS, await import(path), require(path)]) {
        for (const [field, values] of Object.entries(fields)) {
          const prop = api[name][field];
          if (prop.type !== String || !values.every(value => prop.validator(value)) ||
              ["invalid", 1, null].some(value => prop.validator(value)))
            throw Error(name + "." + field + " public validator mismatch");
        }
      }
    }
    const installedVersion = require(${JSON.stringify(pkg.name + "/package.json")}).version;
    if (rootESM.version !== installedVersion || rootCJS.version !== installedVersion)
      throw new Error("Root version differs from installed package version");
    for (const [entry, fields] of [
      ["date", ["dateProps", "datePickerProps"]],
      ["date-range", ["dateRangeProps", "dateRangePickerProps"]],
      ["time", ["timeProps", "timePickerProps"]],
      ["time-range", ["timeRangeProps", "timeRangePickerProps"]],
    ]) {
      const subpath = await import(${JSON.stringify(pkg.name)} + "/" + entry);
      for (const name of fields) {
        for (const key of entry.startsWith("date") ? ["dateFields", "timeFields"] : ["timeFields"]) {
          const options = key === "timeFields" ? ["hour", "minute", "second"] : ["year", "month", "day"];
          for (const api of [rootESM, rootCJS, subpath]) {
            const prop = api[name][key];
            if (prop.type !== Array || !prop.validator([...options].reverse()) ||
                [[], [options[0], options[0]], ["unknown"]].some(value => prop.validator(value))) {
              throw Error(name + "." + key + " field validator differs");
            }
          }
        }
      }
    }
    for (const [entry, name] of [["cascader", "cascaderProps"], ["date", "dateProps"], ["date-range", "dateRangeProps"], ["select", "selectProps"], ["time", "timeProps"], ["time-range", "timeRangeProps"]]) {
      const subpath = await import(${JSON.stringify(pkg.name)} + "/" + entry);
      for (const api of [rootESM, rootCJS, subpath]) {
        const prop = api[name].openTriggerTarget;
        if (prop.default !== "field" || prop.type !== String || !prop.validator("field") ||
            !prop.validator("icon") || prop.validator("input")) throw Error(name + ".openTriggerTarget mismatch");
      }
    }
    const reportError = console.error;
    console.error = (...args) => {
      reportError(...args);
      if (String(args[0]).includes("useLayoutEffect does nothing on the server")) {
        throw new Error("A packed component used a browser layout effect during SSR");
      }
    };
    const React = require("react");
    const { renderToString } = require("react-dom/server");
    for (const api of [rootESM, rootCJS]) {
      for (const variant of ["default","standard","text","outline","tonal"]) {
        if (!api.alertProps.variant.validator(variant) || !api.buttonProps.variant.validator(variant))
          throw new Error("Missing feedback variant: " + variant);
        const markup = renderToString(React.createElement(api.Alert,{status:"default",variant,message:"Saved"}));
        const suffix = ["default","text"].includes(variant) ? "variant-" + variant : variant;
        if (!markup.includes("mp-alert--" + suffix)) throw new Error("Alert variant class: " + variant);
      }
      const alertSurface = renderToString(React.createElement(api.Alert, {variant:"outline", elevation:Infinity, closable:true}));
      if (!alertSurface.includes("mp-elevation--2") || !alertSurface.includes("mp-alert__close-btn")) throw Error("Alert elevation or close control class");
      const button = renderToString(React.createElement(api.Button.Group,{variant:"standard",color:"#6750a4"},
        React.createElement(api.Button,{textColor:"white"},"Save")));
      if (!button.includes("mp-button--variant-standard") || !button.includes("border-color:#6750a4") ||
          !button.includes("color-mix(in srgb, #6750a4 16%, transparent)")) throw new Error("Grouped standard Button colors");
    }
    const localeEntry = ${JSON.stringify(pkg.name + "/locale")};
    const providerEntry = ${JSON.stringify(pkg.name + "/locale-provider")};
    for (const load of [entry => import(entry), entry => require(entry)]) {
      const card = await load(${JSON.stringify(pkg.name + "/card")});
      const markupCard = renderToString(React.createElement(card.Card, {title:"Shipping",headingLevel:3,
        floatingContent:"Hidden details",imageAlt:"Cover",imageSrc:"/cover.png"}));
      if (!markupCard.includes("<h3") || !markupCard.includes("Shipping") || !markupCard.includes("inert") ||
          !markupCard.includes('alt="Cover"') || card.cardProps.variant.default !== "outline") throw new Error("Card SSR contract failed");
      const counter = await load(${JSON.stringify(pkg.name + "/count-to")});
      const initialCount = renderToString(React.createElement(counter.CountTo, {from:-12.345,to:99,precision:2}));
      if (!initialCount.includes(">-12.35<") || counter.countToProps.duration.default !== 2000) throw new Error("CountTo SSR failed");
      const statistic = await load(${JSON.stringify(pkg.name + "/statistic")});
      const date = renderToString(React.createElement(statistic.Statistic, {
        value:new Date(2026, 1, 3, 8, 9, 7), format:"YYYY/MM/DD [at] HH:mm:ss"
      }));
      if (!date.includes("2026/02/03 at 08:09:07")) throw new Error("Packaged Statistic date formatting failed");
      const formatted = renderToString(React.createElement(statistic.Statistic, {value:1234.5,precision:2,showGroupSeparator:true}));
      if (!formatted.includes(">1,234<") || !formatted.includes(".50")) throw new Error("Statistic SSR failed");
      const countdown = await load(${JSON.stringify(pkg.name + "/countdown")});
      const initial = renderToString(React.createElement(countdown.Countdown, {time:90061007,format:"HH:mm:ss.SSS"}));
      if (!initial.includes(">25:01:01.007<") || countdown.countdownProps.time.default !== 0) throw new Error("Countdown SSR failed");
      const breadcrumb = await load(${JSON.stringify(pkg.name + "/breadcrumb")});
      const trail = renderToString(React.createElement(breadcrumb.Breadcrumb, {routes:[
        {label:"Projects",path:"/projects"},{label:"Draft",path:"/draft"}
      ]}));
      if (!trail.includes('href="/projects"') || !trail.includes('aria-current="page"') ||
          breadcrumb.default.Item !== breadcrumb.BreadcrumbItem) throw new Error("Breadcrumb SSR failed");
      const renderedPaths = [];
      const collapsedTrail = React.createElement(breadcrumb.Breadcrumb, {
        routes:["a","b","c","d"].map(label => ({label,path:"/"+label})), maxCount:2,
        itemRender:({paths}) => { renderedPaths.push(paths.join("/")); return paths.join("/"); },
      });
      renderToString(collapsedTrail);
      const glyphTrail = renderToString(React.createElement(breadcrumb.Breadcrumb, {maxCount:2, routes:[
        {label:"A",path:"/a",children:[{label:"Child",path:"/child"}]}, {label:"B",path:"/b"},
        {label:"C",path:"/c"}, {label:"D",path:"/d"}]}));
      if (!glyphTrail.includes("M38 25v-2h2v2z") || !glyphTrail.includes("M7.41 8.58 12 13.1")) throw Error("Breadcrumb glyph mismatch");
      if (renderedPaths.join(",") !== "a,a/b/c/d") throw Error("Collapsed Breadcrumb rendered hidden labels");
      const rate = await load(${JSON.stringify(pkg.name + "/rate")});
      const grid = await load(${JSON.stringify(pkg.name + "/grid")});
      if(grid.default.Item !== grid.GridItem) throw new Error("Grid.Item export mismatch");
      const layout = renderToString(React.createElement(grid.Grid,{cols:{xs:3,lg:12}},React.createElement(grid.GridItem,{suffix:true},({overflow})=>overflow?"hidden":"visible")));
      if(!layout.includes("repeat(3, minmax(0px, 1fr))") || !layout.includes("3 / span 1") || !layout.includes("visible")) throw new Error("Grid SSR failed");
      const icon = await load(${JSON.stringify(pkg.name + "/icon")});
      const ui = await load(${JSON.stringify(pkg.name)});
      for (const [name, path, key, value, override, member, baseProps] of [
        ["Time", "time", "readPretty", true, false],
        ["TimePicker", "time", "disableConfirm", true, false, "Picker"],
        ["TimeRange", "time-range", "readPretty", true, false],
        ["TimeRangePicker", "time-range", "disableConfirm", true, false, "Picker"],
        ["Date", "date", "readPretty", true, false],
        ["DatePicker", "date", "presentation", "picker", "calendar", "Picker"],
        ["DateRange", "date-range", "readPretty", true, false],
        ["DateRangePicker", "date-range", "elevation", true, 7, "Picker"],
        ["DateRangePicker", "date-range", "presentation", "picker", "calendar", "Picker", {rangeGrouping:"endpoint"}],
        ["DateRangePicker", "date-range", "rangeGrouping", "endpoint", "part", "Picker"],
        ["InputNumber", "input-number", "defaultValue", 17, 23],
        ["InputTag", "input-tag", "placeholder", "Imported", "Reviewed"],
        ["VerificationCode", "verification-code", "length", 3, 5],
        ["Rate", "rate", "count", 3, 4],
        ["AutoComplete", "auto-complete", "placeholder", "Imported", "Reviewed"],
        ["Mention", "mention", "defaultValue", "Imported", "Reviewed"],
        ["Slider", "slider", "defaultValue", 17, 23],
        ["List", "list", "size", "lg", "sm"],
        ["ListItem", "list", "prefix", "Imported", "Reviewed", "Item"],
        ["Timeline", "timeline", "orientation", "horizontal", "vertical"],
        ["TimelineItem", "timeline", "dotColor", "red", "blue", "Item"],
        ["Thead", "table", "className", "orders-head", "audit-head", "Thead"],
        ["Tbody", "table", "className", "orders-body", "audit-body", "Tbody"],
        ["Tr", "table", "checked", true, false, "Tr"],
        ["Th", "table", "scope", "col", "row", "Th"],
        ["Td", "table", "colSpan", 3, 2, "Td"],
        ["Dialog", "dialog", "title", "Imported", "Reviewed", undefined, {open:true, popupContainer:false}],
        ["Overlay", "overlay", "zIndex", 37, 12, undefined, {open:true, popupContainer:false}],
        ["Table", "table", "components", {operations:()=>[{name:"inspect",title:"Inspect"}]}, {operations:()=>[]}, undefined, {columns:[{title:"Depot",dataIndex:"name"}], pagination:false}],
        ["Table", "table", "stickyHeader", true, false, undefined, {columns:[{title:"Depot",dataIndex:"name"}], pagination:false}],
        ["Table", "table", "size", "lg", "sm"],
        ["CheckboxGroup", "checkbox", "orientation", "vertical", "horizontal", "Group"],
        ["FloatingPanel", "floating-panel", "duration", 200, 450, undefined, {popupContainer:false}],
        ["SwipeCell", "swipe-cell", "loading", true, false],
        ["IndexBar", "index-bar", "zIndex", 6, 9],
        ["IndexAnchor", "index-bar", "index", "A", "B", "Anchor"],
        ["Drag", "drag", "zIndex", 123, 456, undefined, {popupContainer:false}],
        ["Fab", "fab", "placement", "left", "bottom", undefined, {popupContainer:false}],
        ["NoticeBar", "notice-bar", "text", "Saved", "Pending"],
        ["NavMenu", "nav-menu", "disabled", true, false, undefined, {children:React.createElement(ui.NavMenuItem,{label:"Orders"})}],
        ["NavMenuItem", "nav-menu", "label", "Archive", "Restore", "Item"],
        ["Menu", "menu", "defaultOpen", true, false, undefined, {children:React.createElement("button",null,"Actions")}],
        ["MenuOption", "menu", "label", "Archive", "Restore", "Option"],
        ["Option", "select", "label", "Harbor", "Pier", "Option"],
        ["Optgroup", "select", "label", "Ports", "Stations", "OptGroup"],
        ["Tabs", "tabs", "variant", "card", "outline"],
        ["Countdown", "countdown", "time", 60000, 120000],
        ["Pagination", "pagination", "defaultValue", 3, 2, undefined, {total:100, responsive:false}],
        ["Grid", "grid", "cols", 5, 9],
        ["GridItem", "grid", "span", 3, 2, "Item"],
        ["Steps", "steps", "orientation", "vertical", "horizontal"],
        ["Step", "steps", "title", "Imported", "Reviewed", "Step"],
        ["Collapse", "collapse", "bordered", false, true],
        ["CollapseItem", "collapse", "headingLevel", 3, 2, "Item"],
        ["Radio", "radio", "disabled", true, false],
        ["RadioGroup", "radio", "orientation", "vertical", "horizontal", "Group"],
        ["Breadcrumb", "breadcrumb", "routes", [{label:"Imported",path:"/a"}], [{label:"Reviewed",path:"/b"}]],
        ["BreadcrumbItem", "breadcrumb", "href", "/a", "/b", "Item"],
        ["Affix", "affix", "zIndex", 37, 12],
        ["BackTop", "back-top", "bottom", 37, 12],
        ["InfiniteScroll", "infinite-scroll", "status", "finished", "loading"],
        ["SplitButton", "split-button", "disabled", true, false],
        ["Result", "result", "title", "Imported", "Reviewed"],
        ["Section", "section", "title", "Imported", "Reviewed"],
        ["Card", "card", "title", "Imported", "Reviewed"],
        ["Progress", "progress", "percent", 37, 12],
        ["CountTo", "count-to", "from", 37, 12],
        ["ThemeProvider", "theme-provider", "tag", "section", "article"],
        ["ProgressGroup", "progress-group", "ariaLabel", "Imported", "Reviewed"],
        ["Link", "link", "underline", "always", "none"],
        ["Link", "link", "href", "/guide", "/manual"],
        ["Link", "link", "loading", true, false, undefined, {href:"/guide"}],
        ["PageHeader", "page-header", "title", "Imported", "Reviewed"],
        ["Statistic", "statistic", "title", "Imported", "Reviewed"],
        ["Icon", "icon", "size", 37, 12],
        ["Ellipsis", "ellipsis", "lineClamp", 3, 2],
      ]) {
        const entry = await load(${JSON.stringify(pkg.name + "/")} + path);
        const component = member ? entry.default[member] : entry.default;
        if (component !== ui[name]) throw Error(name + " root and subpath identity mismatch");
        const render = props => renderToString(React.createElement(component, {...baseProps, ...props}));
        const original = render({});
        const configured = render({[key]: value});
        const overridden = render({[key]: override});
        if (configured === original || configured === overridden) throw Error(name + " default fixture produced identical markup");
        ui[name].setPropsDefaults({[key]: value});
        try {
          if (render({}) !== configured || render({[key]: override}) !== overridden)
            throw Error(name + " configured default or explicit override failed");
        } finally {
          component.setPropsDefaults({[key]: undefined});
        }
        if (render({}) !== original) throw Error(name + " default reset failed");
      }
      const textInputEntry = await load(${JSON.stringify(pkg.name + "/input")});
      const textAreaEntry = await load(${JSON.stringify(pkg.name + "/textarea")});
      for (const Field of [textInputEntry.Input, textAreaEntry.Textarea]) {
        let calls = 0;
        const wordLength = text => { calls++; return Array.from(text).length; };
        const render = props => renderToString(React.createElement(Field, {
          editMode: "direct", defaultValue: "🍁ab", wordLength, ...props
        }));
        render({ maxLength: 2 });
        render({ maxLength: 0, showWordLimit: true });
        if (calls !== 0) throw Error("Packed field counted text without a counter or an error limit");
        const html = render({ maxLength: {length: 2, errorOnly: true}, showWordLimit: true });
        if (calls !== 1 || !html.includes('aria-invalid="true"') || !html.includes("🍁ab"))
          throw Error("Packed field did not preserve and flag an over-limit value");
      }
      if (textInputEntry.inputProps !== ui.inputProps || textInputEntry.inputGroupProps !== ui.inputGroupProps ||
          textInputEntry.inputPasswordProps !== ui.inputPasswordProps || textAreaEntry.textareaProps !== ui.textareaProps ||
          textAreaEntry._TextareaComponent !== ui.Textarea || ui.textareaProps.resize.default !== false ||
          !ui.inputProps.maxLength.validator({ length: 4 }) || ui.inputProps.maxLength.validator(-1)) {
        throw new Error("Packed text field definitions differ");
      }
      textAreaEntry.default.setPropsDefaults({ rows: 6 });
      try {
        if (!renderToString(React.createElement(ui.Textarea)).includes('rows="6"')) throw new Error("Packed Textarea defaults failed");
      } finally { ui.Textarea.setPropsDefaults({ rows: undefined }); }

      if (textInputEntry.default !== ui.Input || ui.Input.Group !== ui.InputGroup ||
          ui.Input.GroupLabel !== ui.InputGroupLabel || ui.Input.Password !== ui.InputPassword ||
          textInputEntry._InputComponent !== ui.Input || textInputEntry._InputPasswordComponent !== ui.InputPassword ||
          textInputEntry._InputGroupComponent !== ui.InputGroup || textInputEntry._InputGroupLabelComponent !== ui.InputGroupLabel) {
        throw new Error("Input compound export mismatch");
      }
      const groupedField = disabled => renderToString(React.createElement(ui.InputGroup,{disabled:true},
        React.createElement(textInputEntry.Input,{editMode:"direct",disabled,"aria-label":"Domain"})));
      if (!/<input\\b[^>]*\\sdisabled=""/.test(groupedField(undefined)) || /<input\\b[^>]*\\sdisabled=""/.test(groupedField(false))) {
        throw new Error("Input subpath did not inherit or override the root InputGroup state");
      }
      ui.InputGroupLabel.setPropsDefaults({});
      const groupLabel = renderToString(React.createElement(ui.Input.GroupLabel, {id: "site-suffix"}, ".org"));
      if (!groupLabel.startsWith("<span") || !groupLabel.includes('id="site-suffix"') || !groupLabel.includes(">.org</span>")) {
        throw Error("Packed InputGroupLabel span or native attributes differ");
      }
      const masked = renderToString(React.createElement(ui.Form, {readPretty: true},
        React.createElement(ui.Input.Group, null, React.createElement(ui.Input.Password, {visibility: true, value: "demo-pass"}))));
      if (masked.includes("demo-pass") || !masked.includes("••••••")) throw new Error("Input.Password SSR read mode failed");

      const buttonEntry = await load(${JSON.stringify(pkg.name + "/button")});
      if (buttonEntry.default !== ui.Button || buttonEntry.Button.Group !== ui.ButtonGroup ||
          buttonEntry._ButtonComponent !== ui._ButtonComponent || buttonEntry._ButtonGroupComponent !== ui._ButtonGroupComponent ||
          ui.buttonProps !== buttonEntry.buttonProps || ui.buttonGroupProps !== buttonEntry.buttonGroupProps ||
          ui.buttonProps.htmlType.default !== "button" || ui.buttonGroupProps.variant.default !== "outline") {
        throw new Error("Button public entry mismatch");
      }
      ui.Button.setPropsDefaults({ block: true });
      try {
        const markup = renderToString(React.createElement(buttonEntry.Button.Group, null, React.createElement(ui.Button, null, "Save")));
        if (!markup.includes("button--block")) throw new Error("Button defaults missing in packed consumer");
      } finally {
        ui.Button.setPropsDefaults({ block: undefined });
      }

      ui.Loading.setPropsDefaults({ radius: 12, tip: "Processing order" });
      try {
        const busy = renderToString(React.createElement(buttonEntry.Button, { loading: true }, "Save"));
        if (!busy.includes("width:24px") || !busy.includes(">Processing order<") || !busy.includes('aria-busy="true"'))
          throw new Error("Packed Button did not apply Loading defaults from the root entry");
      } finally {
        ui.Loading.setPropsDefaults({ radius: undefined, tip: undefined });
      }

      const verification = await load(${JSON.stringify(pkg.name + "/verification-code")});
      if (ui.VerificationCode !== verification.default || verification.verificationCodeProps !== ui.verificationCodeProps)
        throw new Error("VerificationCode exports differ across entries");
      if (verification.verificationCodeProps.emptyValue.default !== undefined)
        throw new Error("VerificationCode emptyValue should defer to the editor fallback");
      const maskedCode = renderToString(React.createElement(verification.default,{length:4,defaultValue:"1234",masked:true,ariaLabel:"Code"}));
      if (maskedCode.split('value="•"').length !== 5 || !maskedCode.includes('aria-label="Code 4/4"'))
        throw new Error("Packed VerificationCode SSR failed");
      const codeCells = maskedCode.match(/<input[^>]*>/g) ?? [];
      const autofill = ["off", "off", "off", "off"];
      if (codeCells.length !== autofill.length || codeCells.some((cell, index) =>
        !cell.toLowerCase().includes('autocomplete="' + autofill[index] + '"') ||
        !cell.toLowerCase().includes('inputmode="numeric"')))
        throw new Error("Packed VerificationCode keyboard or autofill hint mismatch");
      const keyboard = await load(${JSON.stringify(pkg.name + "/number-keyboard")});
      if (keyboard.default !== ui.NumberKeyboard || keyboard.numberKeyboardProps !== ui.numberKeyboardProps ||
          keyboard._NumberKeyboardComponent !== ui.NumberKeyboard) throw new Error("NumberKeyboard exports failed");
      renderToString(React.createElement(keyboard.default, {defaultOpen:true, theme:"custom", title:"Pickup code"}));
      const tabBar = await load(${JSON.stringify(pkg.name + "/tab-bar")});
      const guardTypes = tabBar.tabBarProps.beforeChange.type;
      if (ui.tabBarProps !== tabBar.tabBarProps || guardTypes[0] !== Function || guardTypes[1] !== Array)
        throw new Error("TabBar guard metadata must accept individual listeners and listener arrays");
      const barHtml = renderToString(React.createElement(tabBar.default, {defaultValue:"inbox"}, React.createElement(tabBar.TabBarItem,{name:"inbox",label:"Inbox"})));
      if (tabBar.default !== ui.TabBar || tabBar.default.Item !== ui.TabBarItem || tabBar.tabBarItemProps !== ui.tabBarItemProps ||
          !barHtml.includes('aria-pressed="true"') || !barHtml.includes("Inbox")) throw new Error("TabBar export or SSR failed");
      tabBar.TabBarItem.setPropsDefaults({name:"inbox"});
      try {
        const items = React.createElement(React.Fragment, null,
          React.createElement(tabBar.TabBarItem, {label:"Inbox"}),
          React.createElement(tabBar.TabBarItem, {name:"sent", label:"Sent"}));
        for (const [name, expected] of [["inbox", "true,false"], ["sent", "false,true"]]) {
          const html = renderToString(React.createElement(tabBar.default, {defaultValue:name}, items));
          const pressed = Array.from(html.matchAll(/aria-pressed="(true|false)"/g), match => match[1]);
          if (pressed.join(",") !== expected) throw new Error("TabBar SSR selection mismatch for " + name);
        }
      } finally {
        tabBar.TabBarItem.setPropsDefaults({name:undefined});
      }
      const pullRefresh = await load(${JSON.stringify(pkg.name + "/pull-refresh")});
      const refreshing = renderToString(React.createElement(pullRefresh.default,{defaultValue:true},"Records"));
      if (pullRefresh.default !== ui.PullRefresh || pullRefresh.pullRefreshProps !== ui.pullRefreshProps ||
          !refreshing.includes("mp-pull-refresh__icon--spin") || !refreshing.includes("Records")) throw new Error("PullRefresh exports or SSR failed");
      const signature = await load(${JSON.stringify(pkg.name + "/signature")});
      const signHtml = renderToString(React.createElement(signature.default));
      if (signature.default !== ui.Signature || signature.signatureProps !== ui.signatureProps ||
          !signHtml.includes('<canvas width="0" height="0"')) throw new Error("Signature exports or SSR failed");
      const codeModule = await load(${JSON.stringify(pkg.name + "/code")});
      const highlighterModule = await load(${JSON.stringify(pkg.name + "/highlighter-provider")});
      const snippet = renderToString(React.createElement(highlighterModule.default,{tag:"section"},React.createElement(codeModule.default,{code:" <Receipt> "})));
      if (codeModule.default !== ui.Code || codeModule.codeProps !== ui.codeProps || highlighterModule.default !== ui.HighlighterProvider ||
          highlighterModule.highlighterProviderProps !== ui.highlighterProviderProps || !snippet.includes("<section") || !snippet.includes("<code>&lt;Receipt&gt;</code>"))
        throw new Error("Code and HighlighterProvider exports or SSR failed");
      const tabs = await load(${JSON.stringify(pkg.name + "/tabs")});
      const tabsHtml = renderToString(React.createElement(tabs.default, {}, React.createElement(tabs.TabPane,{name:"a",title:"Order"},"Confirmed")));
      if (tabs.default !== ui.Tabs || tabs.TabPane !== ui.Tabs.TabPane || tabs.tabsProps !== ui.tabsProps ||
          !tabsHtml.includes('role="tabpanel"') || !tabsHtml.includes('aria-selected="true"')) throw new Error("Tabs export or SSR failed");
      const splitTabs = React.createElement(tabs.Tabs, {defaultValue:"1", destroyOnHide:true},
        React.createElement(tabs.TabsNavs, null,
          React.createElement(tabs.TabNav, {name:1, title:"Numeric"}),
          React.createElement(tabs.TabNav, {name:"1", title:"Text"})),
        React.createElement(tabs.TabsItems, null,
          React.createElement(tabs.TabItem, {name:1}, "numeric content"),
          React.createElement(tabs.TabItem, {name:"1"}, "text content")));
      const splitHtml = renderToString(splitTabs);
      const tabButtons = splitHtml.match(/<button[^>]+role="tab"[^>]*>/g) ?? [];
      const selectedPanel = tabButtons[1]?.match(/aria-controls="([^"]+)"/)?.[1];
      if (tabButtons.length !== 2 || !tabButtons[0].includes('aria-selected="false"') ||
          !tabButtons[1].includes('aria-selected="true"') || !selectedPanel ||
          !splitHtml.includes('id="' + selectedPanel + '" role="tabpanel"') ||
          !splitHtml.includes("text content") || splitHtml.includes("numeric content"))
        throw new Error("Split Tabs SSR must select and mount the panel with the same typed name");

      const table = await load(${JSON.stringify(pkg.name + "/table")});
      const scrollTable = renderToString(React.createElement(table.default,{rowNumber:{},filterIconAlignLeft:true,scrollbar:{type:"track",outerClass:"depot-track"},pagination:false}));
      if (table.tableProps.rowNumber.type[1] !== Object || table.tableProps.filterIconAlignLeft.default !== false ||
          /rownumber=|filtericonalignleft=/i.test(scrollTable)) throw new Error("Table option metadata or DOM forwarding mismatch");
      if (table.tableProps.scrollbar.default !== false || !scrollTable.includes("mp-scrollbar-type-track depot-track") ||
          !scrollTable.includes("mp-scrollbar-container")) throw new Error("Table scrollbar configuration failed");
      const declared = React.createElement(rootESM.TableColumn, {title:"Delivery"},
        React.createElement(rootESM.TableColumn, {dataIndex:"amount", title:undefined}),
        React.createElement(rootESM.TableColumn, {dataIndex:"note", title:"Note"}));
      const renderColumns = () => renderToString(React.createElement(table.Table, {
        data:[{key:"a",amount:4,note:"West"}], pagination:false,
      }, declared));
      rootESM.Table.Column.setPropsDefaults({title:"Default amount"});
      try {
        const markup = renderColumns();
        if (!markup.includes(">Default amount<") || !markup.includes(">Delivery<") || !markup.includes(">Note<") || !markup.includes(">4<"))
          throw Error("Nested column configuration or explicit title override failed");
      } finally {
        rootESM.TableColumn.setPropsDefaults({title:undefined});
      }
      if (renderColumns().includes(">Default amount<")) throw Error("Column default reset failed on a retained declaration");
      const tableMarkup = renderToString(React.createElement(ui.Table, {data:[{key:"a", count:0}], pagination:false},
        React.createElement(table.TableColumn, {title:"Units",dataIndex:"count"})));
      if(table.default!==ui.Table || ui.Table.Column!==table.TableColumn || ui.Table.Td!==table.Td ||
          !tableMarkup.includes(">Units<") || !tableMarkup.includes(">0<")) throw Error("Table packed entry or SSR failed");
      const typedTableOptions = {data:[], columns:[], rowKey:"id"};
      if (table.defineTableConfig(typedTableOptions) !== typedTableOptions) throw Error("Table config identity failed");
      const actionConfig = table.resolveExtraColumnConfig({width:64, dataIndex:"count"});
      const actionTable = renderToString(React.createElement(ui.Table, {
        extraColumn:actionConfig, data:[{key:"a",count:3}], pagination:false,
        columns:[{title:"Quantity",dataIndex:"count"}], renderExtraHeader:()=>"Actions",
        renderExtraCell:({record})=>"Edit " + record.key,
      }));
      if (table.TABLE_EXTRA_COLUMN_KEY !== ui.TABLE_EXTRA_COLUMN_KEY || table.DEFAULT_EXTRA_COLUMN_WIDTH !== 28 ||
          table.getExtraColumnWidth("sm") !== 28 || table.getExtraColumnWidth("lg",actionConfig.width) !== 64 ||
          !actionTable.includes(">Actions<") || !actionTable.includes("Edit a") || !actionTable.includes(">3<"))
        throw Error("Table extra column exports or SSR failed");
      const mergedTable = renderToString(React.createElement(table.default, {
        pagination:false, columns:[{dataIndex:"route"},{dataIndex:"units"}],
        data:[{key:"a",route:"North",units:1},{key:"b",route:"North",units:2}],
        spanMethod:({rowIndex,columnIndex})=>rowIndex===0 && columnIndex===0 ? {rowspan:2} : undefined,
      }));
      if (!/rowSpan="2"/i.test(mergedTable) || mergedTable.split(">North<").length !== 2)
        throw Error("Table merged body SSR failed");
      const summaryMarkup = renderToString(React.createElement(table.default, {
        pagination:false, summary:true, summaryText:"Subtotal",
        columns:[{dataIndex:"key"}, {dataIndex:"items[0].units"}],
        data:[{key:"A", items:[{units:2}]}, {key:"B", items:[{units:3}]}],
      }));
      const footerMarkup = summaryMarkup.split("<tfoot>")[1]?.split("</tfoot>")[0];
      if (!footerMarkup?.includes(">Subtotal<") || !footerMarkup.includes(">5<")) throw Error("Table summary SSR failed");
      const resizableTable = renderToString(React.createElement(table.default,{
        columnResizable:true, pagination:false, columns:[
          {dataIndex:"depot",title:"Depot",width:120},{dataIndex:"route",title:"Route"},
        ],
      }));
      if (!resizableTable.includes('role="separator"') || !resizableTable.includes('aria-valuenow="120"') ||
          !resizableTable.includes('aria-orientation="vertical"')) throw Error("Table resize control SSR failed");
      const virtualMergedTable = renderToString(React.createElement(table.default, {
        data: Array.from({length: 100}, (_, key) => ({key: String(key), route: key, label: "merged-row-" + key})),
        columns: [{dataIndex: "route"}, {dataIndex: "label"}], pagination: false,
        virtualListProps: {height: 20, estimatedSize: 20, buffer: 0},
        spanMethod: ({rowIndex, columnIndex}) => rowIndex === 0 && columnIndex === 0 ? {rowspan: 3} : undefined,
      }));
      if (!virtualMergedTable.includes('data-virtual-count="3"') || !virtualMergedTable.toLowerCase().includes('rowspan="3"') ||
          !virtualMergedTable.includes('>merged-row-2<') || virtualMergedTable.includes('>merged-row-3<'))
        throw new Error("Installed Table must render the complete intersecting row span during SSR");
      const virtualTable=renderToString(React.createElement(table.default,{
        virtualListProps:{height:60,estimatedSize:30,buffer:0},pagination:false,columns:[{dataIndex:"key"}],
        data:Array.from({length:200},(_,i)=>({key:String(i)})),
      }));
      if (!virtualTable.includes('aria-rowcount="201"') || !virtualTable.includes('aria-rowindex="3"') ||
          virtualTable.includes('data-row-key="199"')) throw Error("Table virtual rows SSR failed");
      const customVirtualBody = renderToString(React.createElement(table.default, {
        data: Array.from({length: 100}, (_, index) => ({key: String(index), location: "Depot " + index})),
        columns: [{dataIndex: "location", title: "Depot"}], pagination: false,
        virtualListProps: {height: 60, buffer: 0, fixedSize: true, estimatedSize: 30},
        renderBody: props => React.createElement("tbody", {...props, "data-custom-body": ""}),
      }));
      if (!customVirtualBody.includes('data-custom-body=""') || !customVirtualBody.includes('data-virtual-index="0"') ||
          !customVirtualBody.includes('headers="') || customVirtualBody.includes('aria-rowcount=') ||
          customVirtualBody.includes('aria-rowindex=') || customVirtualBody.includes('>Depot 99<'))
        throw new Error("Table custom virtual body or header associations failed in SSR");
      const customVirtualRow = renderToString(React.createElement(table.default, {
        data: Array.from({length: 100}, (_, index) => ({key: String(index), location: "Depot " + index})),
        columns: [{dataIndex: "location", title: "Depot"}], pagination: false,
        virtualListProps: {height: 60, buffer: 0, fixedSize: true, estimatedSize: 30},
        summary: () => [{key: "total", location: "Inventory total"}],
        renderSummaryCell: ({record}) => React.createElement("strong", null, record.location),
        renderRow: ({record, props}) => React.createElement("tr", {...props, "data-custom-row": record.key}),
        renderCellElement: ({record, props}) => React.createElement("td", {...props, "data-custom-cell": record.key}),
        renderHeaderCellElement: ({props, surface}) => React.createElement("th", {...props, "data-custom-heading": surface, "aria-label": "Inventory locations"}),
        renderHead: props => React.createElement("thead", {...props, "data-custom-head": ""}),
      }));
      if (!customVirtualRow.includes('data-custom-row="0"') || !customVirtualRow.includes('data-custom-row="total"') ||
          !customVirtualRow.includes('data-custom-cell="0"') || !customVirtualRow.includes('data-custom-cell="total"') ||
          !customVirtualRow.includes("<strong>Inventory total</strong>") ||
          !customVirtualRow.includes('data-custom-heading="header"') || (customVirtualRow.match(/aria-label="Inventory locations"/g) ?? []).length !== 1 ||
          (customVirtualRow.match(/data-custom-head=""/g) ?? []).length !== 1 ||
          !customVirtualRow.includes('headers="') || customVirtualRow.includes('aria-rowcount=') ||
          customVirtualRow.includes('aria-rowindex=') || customVirtualRow.includes('>Depot 99<'))
        throw new Error("Table custom data and summary rows or cells failed in SSR");
      const sortedTable = renderToString(React.createElement(table.default,{
        data:[{key:"a",units:1},{key:"b",units:7}], pagination:{defaultPageSize:1},
        columns:[{title:"Units",dataIndex:"units",sortable:{sortDirections:["descend"],defaultSortOrder:"descend"}}],
      }));
      if (!sortedTable.includes('aria-sort="descending"') || !sortedTable.includes('data-row-key="b"') ||
          sortedTable.includes('data-row-key="a"')) throw Error("Table sorting before pagination failed");
      const selectedTable = renderToString(React.createElement(table.default, {
        data:[{key:"north",name:"North"}], columns:[{dataIndex:"name",title:"Depot"}],
        selectedKeys:["north"], rowSelection:{showCheckedAll:true}, pagination:false,
      }));
      if (!selectedTable.includes('data-operation-key="selection-checkbox"') || !selectedTable.includes('checked=""') ||
          !selectedTable.includes('mp-table-tr-checked')) throw Error("Table selection SSR failed");
      const expandedTable = renderToString(React.createElement(table.default, {
        data:[{key:"region",children:[{key:"depot",expand:"Opening hours"}]}],
        columns:[{title:"Depot",dataIndex:"key"}], expandable:{title:"Details"},
        defaultExpandedKeys:["region","depot"], pagination:false,
      }));
      if (!expandedTable.includes('aria-expanded="true"') || !expandedTable.includes('data-row-key="depot"') ||
          !expandedTable.includes(">Opening hours<")) throw Error("Table tree and detail SSR failed");
      const list = await load(${JSON.stringify(pkg.name + "/list")});
      const listHtml = renderToString(React.createElement(list.default,{data:["Paris"],renderItem:({item})=>React.createElement(list.ListItem,{key:item},item)}));
      if (list.listProps !== ui.listProps || list.listProps.scrollbar.default !== true || list.default !== ui.List || ui.List.Item !== list.ListItem || !listHtml.includes('role="listitem"') || !listHtml.includes(">Paris<"))
        throw new Error("List export or SSR failed");
      const inputTag = await load(${JSON.stringify(pkg.name + "/input-tag")});
      const tagProps = inputTag.inputTagProps;
      if (!["xs", "sm", "md", "lg", "xl"].every(tagProps.size.validator) || tagProps.size.validator("medium") ||
          !["filled", "outline", "standard"].every(tagProps.variant.validator) || tagProps.variant.validator("text") ||
          tagProps.loadingMode.default !== "default" || !["default", "line"].every(tagProps.loadingMode.validator) ||
          tagProps.loadingMode.validator("spinner")) throw new Error("InputTag appearance property contract failed");
      const tagMarkup = renderToString(React.createElement(inputTag.default, { defaultValue:["Paris"], "aria-label":"Cities" }));
      if (inputTag.inputTagProps !== ui.inputTagProps || inputTag.inputTagProps.searchDelay.default !== 250 || inputTag.default !== ui.InputTag || !tagMarkup.includes(">Paris<") || !tagMarkup.includes('aria-label="Cities"'))
        throw new Error("InputTag export or SSR failed");
      const inputNumber = await load(${JSON.stringify(pkg.name + "/input-number")});
      const numberProps = inputNumber.inputNumberProps;
      if (!["embed", "button", "input"].every(numberProps.mode.validator) || numberProps.mode.validator("inline") ||
          !["change", "input"].every(numberProps.modelEvent.validator) || numberProps.modelEvent.validator("blur") ||
          !["xs", "sm", "md", "lg", "xl"].every(numberProps.size.validator) || numberProps.size.validator("small") ||
          !["filled", "outline", "standard"].every(numberProps.variant.validator) || numberProps.variant.validator("solid") ||
          numberProps.loadingMode.default !== "default" || !["default","line"].every(numberProps.loadingMode.validator) ||
          numberProps.loadingMode.validator("bar")) throw new Error("InputNumber property validation failed");
      const numberButtonMarkup = renderToString(React.createElement(inputNumber.default, {mode:"button"}));
      if (!numberButtonMarkup.includes('d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6z"') || !numberButtonMarkup.includes('d="M19 13H5v-2h14z"')) throw new Error("InputNumber step icons missing");
      if (inputNumber.default !== ui.InputNumber || inputNumber.inputNumberProps !== ui.inputNumberProps || !renderToString(React.createElement(inputNumber.default, { defaultValue: 7 })).includes('aria-valuenow="7"'))
        throw new Error("InputNumber export or SSR failed");
      const slider = await load(${JSON.stringify(pkg.name + "/slider")});
      const labeledSlider = renderToString(React.createElement(ui.Form.Item, {label:"Budget", htmlFor:"budget"},
        React.createElement(slider.default, {id:"budget", range:true, ariaLabel:["Minimum", "Maximum"]})));
      const budgetGroup = labeledSlider.match(/<div[^>]*id="budget"[^>]*>/)?.[0];
      const budgetLabel = budgetGroup?.match(/aria-labelledby="([^"]+)"/)?.[1];
      if (!budgetGroup?.includes('role="group"') || !budgetLabel || !labeledSlider.includes('id="' + budgetLabel + '"') ||
          !labeledSlider.includes('aria-label="Minimum"') || !labeledSlider.includes('aria-label="Maximum"'))
        throw new Error("Packed Slider range group or thumb name mismatch");
      const rtlRange = renderToString(React.createElement(ui.LocaleProvider, {dir:"rtl"},
        React.createElement(slider.default, {range:true, value:[20,60]})));
      if (!rtlRange.includes('style="left:40%;width:40%"') || !rtlRange.includes('style="left:80%"'))
        throw new Error("Packed Slider SSR range positions did not inherit RTL");
      if (slider.default !== ui.Slider || slider.sliderProps !== ui.sliderProps || !renderToString(React.createElement(slider.default, { defaultValue: 25 })).includes('aria-valuenow="25"'))
        throw new Error("Slider export or SSR failed");
      const textarea = await load(${JSON.stringify(pkg.name + "/textarea")});
      if (textarea.default !== ui.Textarea || !renderToString(React.createElement(textarea.default, { defaultValue: "Instructions" })).includes(">Instructions</textarea>"))
        throw new Error("Textarea export or SSR failed");
      const watermark = await load(${JSON.stringify(pkg.name + "/watermark")});
      if (watermark.default !== ui.Watermark || watermark.watermarkProps !== ui.watermarkProps)
        throw new Error("Watermark exports differ across entries");
      ui.Watermark.setPropsDefaults({rotate: 35, grayscale: true});
      watermark.default.setPropsDefaults({rotate: undefined, grayscale: undefined});
      const watermarked = renderToString(React.createElement(watermark.default, {content:"Draft"}, "Shipment"));
      if (!watermarked.includes("Shipment") || watermarked.includes("data:image"))
        throw new Error("Watermark SSR failed");
      const steps = await load(${JSON.stringify(pkg.name + "/steps")});
      if (ui.Steps !== steps.default || steps.default.Step !== ui.Step)
        throw new Error("Steps component identities differ across entries");
      const stepMarkup = renderToString(React.createElement(ui.Steps, {modelValue:2},
        React.createElement(steps.Step,{title:"Packing"}),React.createElement(ui.Steps.Step,{title:"Shipped"})));
      if (!stepMarkup.includes('aria-current="step"') || !stepMarkup.includes('data-step-index="2"') || !stepMarkup.includes("Shipped"))
        throw new Error("Packed Steps SSR failed");
      const actions = await load(${JSON.stringify(pkg.name + "/action-sheet")});
      const actionHtml = renderToString(React.createElement(actions.ActionSheet,{defaultOpen:true,popupContainer:false,title:"Sharing",actions:[{name:"Copy link"}]}));
      if(actions.default !== ui.showActionSheet || actions.ActionSheet !== actions.default.Component || actions.ActionSheet !== ui._ActionSheetComponent || await actions.default() !== undefined || !actionHtml.includes("Copy link")) throw new Error("ActionSheet service, SSR or subpath mismatch");
      const sheet = await load(${JSON.stringify(pkg.name + "/popup")});
      const sheetHtml = renderToString(React.createElement(sheet.Popup,{defaultOpen:true,popupContainer:false,"aria-label":"Delivery"}));
      if(sheet.default !== ui.Popup || sheet.Popup !== ui._PopupComponent || !sheetHtml.includes('role="dialog"') || !sheetHtml.includes('aria-label="Delivery"')) throw new Error("Popup SSR or subpath mismatch");
      const addressEntry = await load(${JSON.stringify(pkg.name + "/cell")});
      const addressHtml = renderToString(React.createElement(addressEntry.default,{title:"Address",clickable:true,actionAriaLabel:"Open address"}));
      if(addressEntry.Cell!==ui.Cell || addressEntry.default!==ui._CellComponent || !addressHtml.includes('role="button"') || !addressHtml.includes('aria-label="Open address"')) throw new Error("Cell SSR or subpath mismatch");
      const gallery = await load(${JSON.stringify(pkg.name + "/image")});
      gallery.ImagePreviewAction.setPropsDefaults({name: "Zoom", disabled: true});
      try {
        const actionMarkup = props => renderToString(React.createElement(ui.ImagePreviewAction, props));
        if (!actionMarkup({}).includes('aria-label="Zoom"') || !actionMarkup({}).includes('disabled=""') ||
            actionMarkup({disabled:false}).includes('disabled=""')) throw Error("Packed image action defaults failed");
      } finally {
        ui.ImagePreviewAction.setPropsDefaults({name: undefined, disabled: undefined});
      }
      if (renderToString(React.createElement(gallery.ImagePreviewAction)).includes('aria-label="Zoom"')) throw Error("Packed image action reset failed");

      if (gallery.Image.PreviewGroup !== gallery.ImagePreviewGroup || gallery.Image.Preview !== gallery.ImagePreview ||
          gallery.Image.preview !== gallery.ImagePreviewFn || gallery.imagePreview !== gallery.previewImage ||
          gallery._ImagePreviewActionComponent !== gallery.ImagePreviewAction || gallery.previewImage("ssr") !== undefined)
        throw new Error("Image family exports or server service contract failed");
      if (gallery.imagePreviewProps.minScale.default !== 0.5 || gallery.imagePreviewProps.scaleStep.validator(NaN) ||
          gallery.imagePreviewGroupProps.value.default !== undefined || "src" in gallery.imagePreviewGroupProps)
        throw new Error("Image metadata mismatch");
      const galleryMarkup = renderToString(React.createElement(gallery.ImagePreviewGroup, {
        images:["a","b"],loop:true,defaultOpen:true,popupContainer:false,
        previewedImgProps:{alt:"Route map",className:"route-art"}
      }));
      if (!galleryMarkup.includes("data-image-preview-track") || (galleryMarkup.match(/data-image-preview-slide/g) ?? []).length !== 6 ||
          (galleryMarkup.match(/alt="Route map"/g) ?? []).length !== 6 || !galleryMarkup.includes("route-art"))
        throw new Error("Inline image group SSR failed");
      const overlay = await load(${JSON.stringify(pkg.name + "/overlay")});
      const inlineLayer = renderToString(React.createElement(overlay.Overlay,{defaultOpen:true,popupContainer:false},"inline layer"));
      const portalLayer = renderToString(React.createElement(overlay.default,{defaultOpen:true},"portal layer"));
      if(overlay.default !== ui.Overlay || !inlineLayer.includes("inline layer") || !inlineLayer.includes("z-index:2000") || portalLayer.includes("portal layer")) throw new Error("Overlay SSR contract failed");
      const hover = await load(${JSON.stringify(pkg.name + "/hover")});
      if(hover.default.Overlay !== ui.HoverOverlay || hover.default!==ui.Hover) throw new Error("Hover entry identity mismatch");
      const hovered = renderToString(React.createElement(hover.Hover,{value:{color:"red"},children:ref=>React.createElement("button",{ref},React.createElement(hover.HoverOverlay,{focusing:true}))}));
      if(!hovered.includes("hover-overlay--focusing") || hovered.includes("color:red")) throw new Error("Hover SSR failed");
      const ripple = await load(${JSON.stringify(pkg.name + "/ripple")});
      const rippleHost = renderToString(React.createElement(ripple.default, {children:ref=>React.createElement("button",{ref},"Confirm")}));
      if (rippleHost!=="<button>Confirm</button>" || ripple.default!==ui.Ripple || typeof ripple.useRippleRef!=="function") throw new Error("Ripple SSR or subpath failed");
      const config = await load(${JSON.stringify(pkg.name + "/context")});
      if(config.default !== ui.Context || config.default !== ui._ContextComponent) throw new Error("Public context identity mismatch");
      const saved = config.default.zIndex;
      config.default.zIndex = 8300;
      if(ui.Context.zIndex !== 8300) throw new Error("Public context mutation was lost");
      config.default.zIndex = saved;
      const registry = {IconDelivery:()=>React.createElement("b",null,"glyph")};
      const registered = renderToString(React.createElement(ui.IconProvider,{icons:registry},React.createElement(icon.default,{name:"delivery"}),React.createElement(rate.default,{value:1,count:1,icon:"delivery"})));
      if (registered.split("<b>glyph</b>").length!==3) throw new Error("Packed Icon and Rate registry mismatch");
      const ratingPair = renderToString(React.createElement(ui.Form.Item, {label:"Delivery", htmlFor:"speed"},
        React.createElement(rate.default, {id:"speed"}), React.createElement(rate.default, {id:"handling"})));
      const ratingTags = ratingPair.match(/<div[^>]*role="slider"[^>]*>/g) ?? [];
      const labelId = ratingTags[0]?.match(/aria-labelledby="([^"]+)"/)?.[1];
      if (ratingTags.length !== 2 || !labelId || !ratingPair.includes('id="' + labelId + '"') ||
          !ratingPair.includes('for="speed"') || ratingTags[1].includes("aria-labelledby"))
        throw new Error("Packed Rate form label target mismatch");
      const score = renderToString(React.createElement(rate.default,{value:2.5,allowHalf:true,ariaLabel:"Rating"}));
      if (!score.includes('aria-valuenow="2.5"') || !score.includes('aria-label="Rating"') || !score.includes("rate__content-half") || !score.includes("<svg")) throw new Error("Rate half-star SSR failed");
      const rtlScore = renderToString(React.createElement(ui.LocaleProvider, {dir:"rtl"},
        React.createElement(rate.default, {value:2.5, allowHalf:true})));
      if (rtlScore.split("transform:scaleX(-1)").length !== 2 || score.includes("scaleX(-1)"))
        throw new Error("Packed Rate half-star does not follow the provider direction");
      const radio = await load(${JSON.stringify(pkg.name + "/radio")});
      const speed = renderToString(React.createElement(radio.default.Group,{name:"speed",value:false},React.createElement((await load(${JSON.stringify(pkg.name)})).Radio,{value:false},"Delivery")));
      if (!speed.includes('role="radiogroup"') || !speed.includes('name="speed"') || !speed.includes(' checked=""')) throw new Error("Radio mixed entry SSR failed");
      const checkbox = await load(${JSON.stringify(pkg.name + "/checkbox")});
      const groupMarkup = renderToString(React.createElement(checkbox.Checkbox.Group,{value:[2],name:"orders"},
        React.createElement((await load(${JSON.stringify(pkg.name)})).Checkbox,{value:2},"Express")));
      if (!groupMarkup.includes('name="orders"') || !groupMarkup.includes(' checked=""') || !groupMarkup.includes('Express')) throw new Error("Checkbox mixed entry SSR failed");
      const oldPretty = checkbox.checkboxProps.readPretty;
      try {
        checkbox.Checkbox.setPropsDefaults({readPretty:true});
        const configured = renderToString(React.createElement((await load(${JSON.stringify(pkg.name)})).Checkbox,{checked:true}));
        if (!configured.includes(">✓<") || configured.includes('type="checkbox"')) throw new Error("Checkbox configured defaults across entries failed");
      } finally { checkbox.checkboxProps.readPretty = oldPretty; }
      const reading = renderToString(React.createElement(checkbox.CheckboxGroup,{readPretty:true,value:[2],options:[{value:2,label:"Express"}]}));
      const editing = renderToString(React.createElement(checkbox.Checkbox,{editMode:"popup",checked:true,"aria-label":"Express"}));
      if (!reading.includes(">Express<") || reading.includes('type="checkbox"') || !editing.includes('aria-haspopup="dialog"')) throw new Error("Checkbox presentation SSR failed");
      const ellipsis = await load(${JSON.stringify(pkg.name + "/ellipsis")});
      const clipped = renderToString(React.createElement(ellipsis.default,{expandTrigger:"click",lineClamp:"2.8",tooltip:false},"Delivery"));
      if (!clipped.includes("line-clamp:2") || !clipped.includes('aria-expanded="false"') || !clipped.includes("Delivery")) throw new Error("Ellipsis SSR failed");
      const collapse = await load(${JSON.stringify(pkg.name + "/collapse")});
      const validHeading = collapse.collapseItemProps.headingLevel.validator;
      const validPosition = collapse.collapseProps.expandIconPosition.validator;
      if (![1, 2, 3, 4, 5, 6].every(validHeading) || [0, 7, 2.5, "2"].some(validHeading)) throw new Error("CollapseItem heading level contract failed");
      if (!["left", "right"].every(validPosition) || validPosition("center")) throw new Error("Collapse icon position contract failed");
      const rootLibrary = await load(${JSON.stringify(pkg.name)});
      if (rootLibrary.Collapse.Item !== collapse.CollapseItem) throw new Error("Collapse root and subpath must share their context");
      const panels = renderToString(React.createElement(collapse.default, {defaultValue:[1]}, React.createElement(collapse.CollapseItem, {name:1,title:"Delivery"}, "Three days")));
      if (collapse.default.Item !== collapse.CollapseItem || !panels.includes('aria-expanded="true"') || !panels.includes("Three days")) throw new Error("Collapse SSR failed");
      const affix = await load(${JSON.stringify(pkg.name + "/affix")});
      const sticky = renderToString(React.createElement(affix.default, {cssMode:true, offsetBottom:"1rem"}, "Orders"));
      if (!sticky.includes("bottom:1rem") || !sticky.includes("--css-mode") || !sticky.includes("Orders")) throw new Error("Affix SSR failed");
      const infinite = await load(${JSON.stringify(pkg.name + "/infinite-scroll")});
      const feed = renderToString(React.createElement(infinite.default, {status:"finished", finished:"Complete"}, "Updates"));
      if (!feed.includes('role="status"') || !feed.includes("Complete") || !feed.includes("Updates")) throw new Error("InfiniteScroll SSR failed");
      const palettes = await load(${JSON.stringify(pkg.name + "/themes")});
      if (palettes.default !== palettes.Themes || palettes.Themes.default.dark['--mp-color-scheme'] !== 'dark') throw new Error("Themes export mismatch");
      for (const [path, family, mode] of [["dark", "default", "dark"], ["firefly-light", "firefly", "light"]]) {
        const palette = await load(${JSON.stringify(pkg.name + "/themes/")} + path);
        if (palette.default !== palettes.Themes[family][mode]) throw new Error("Theme subpath mismatch: " + path);
      }
      const themeModule = await load(${JSON.stringify(pkg.name + "/theme-provider")});
      const themeMarkup = renderToString(React.createElement(themeModule.default, {theme: "dark", tag: "section"}, "Preview"));
      if (!themeMarkup.includes('data-mp-theme="dark"') || !themeMarkup.startsWith("<section")) throw new Error("ThemeProvider SSR failed");
      ui.ThemeProvider.setPropsDefaults({styleVars: () => ({"--mp-provider-check": "11px"})});
      try {
        const renderProvider = (props) => renderToString(React.createElement(themeModule.default, props));
        if (!renderProvider({}).includes("--mp-provider-check:11px") ||
            !renderProvider({styleVars: {"--mp-provider-check": "12px"}}).includes("--mp-provider-check:12px") ||
            renderProvider({styleVars: null}).includes("--mp-provider-check")) throw new Error("ThemeProvider CSS variable factory mismatch");
      } finally {
        ui.ThemeProvider.setPropsDefaults({styleVars: undefined});
      }
      const backTop = await load(${JSON.stringify(pkg.name + "/back-top")});
      const backButton = React.createElement(backTop.default, {ariaLabel: "First update", popupContainer:false, elevation:Infinity});
      const backMarkup = renderToString(backButton);
      if (!['aria-label="First update"', 'display:none', 'mp-back-top--inline', 'mp-elevation--2'].every(text => backMarkup.includes(text))) throw new Error("BackTop SSR failed");
      const section = await load(${JSON.stringify(pkg.name + "/section")});
      const { size, headingLevel } = section.sectionProps;
      if (ui.sectionProps !== section.sectionProps ||
          !["xs", "sm", "md", "lg", "xl"].every(size.validator) || size.validator("wide") ||
          ![1, 2, 3, 4, 5, 6].every(headingLevel.validator) ||
          [0, 7, 2.5, "4"].some(headingLevel.validator))
        throw new Error("Section size or heading level metadata mismatch");
      for (const [path, definitions] of [
        ["action-sheet", ["actionSheetProps"]],
        ["auto-complete", ["autoCompleteProps"]],
        ["back-top", ["backTopProps"]],
        ["checkbox", ["checkboxGroupProps", "checkboxProps"]],
        ["date", ["dateProps"]],
        ["date-range", ["dateRangeProps"]],
        ["dialog", ["dialogProps"]],
        ["drag", ["dragProps"]],
        ["fab", ["fabProps"]],
        ["floating-panel", ["floatingPanelProps"]],
        ["image", ["imagePreviewGroupProps", "imagePreviewProps", "imageProps"]],
        ["input", ["inputPasswordProps", "inputProps"]],
        ["input-number", ["inputNumberProps"]],
        ["input-tag", ["inputTagProps"]],
        ["mention", ["mentionProps"]],
        ["menu", ["menuProps"]],
        ["message", ["messageProps"]],
        ["nav-menu", ["navMenuItemProps", "navMenuProps"]],
        ["number-keyboard", ["numberKeyboardProps"]],
        ["overlay", ["overlayProps"]],
        ["picker", ["pickerProps"]],
        ["popup", ["popupProps"]],
        ["radio", ["radioGroupProps", "radioProps"]],
        ["rate", ["rateProps"]],
        ["slider", ["sliderProps"]],
        ["split-button", ["splitButtonProps"]],
        ["textarea", ["textareaProps"]],
        ["time", ["timeProps"]],
        ["time-range", ["timeRangeProps"]],
        ["upload", ["uploadProps"]],
        ["verification-code", ["verificationCodeProps"]],
      ]) {
        const entry = await load(${JSON.stringify(pkg.name + "/")} + path);
        for (const definition of definitions) {
          const container = entry[definition].popupContainer;
          if (container.default !== undefined || !container.validator(false) || !container.validator("#host") ||
              container.validator(true) || container.validator({nodeType:1}) || container.validator(() => null))
            throw new Error(path + " " + definition + " popupContainer metadata mismatch");
        }
      }
      const editModes = ["direct", "popup"];
      for (const [subpath, name] of [
        ["auto-complete", "autoCompleteProps"],
        ["checkbox", "checkboxGroupProps"],
        ["checkbox", "checkboxProps"],
        ["date", "dateProps"],
        ["date-range", "dateRangeProps"],
        ["input-number", "inputNumberProps"],
        ["input-tag", "inputTagProps"],
        ["mention", "mentionProps"],
        ["radio", "radioGroupProps"],
        ["radio", "radioProps"],
        ["rate", "rateProps"],
        ["slider", "sliderProps"],
        ["time", "timeProps"],
        ["time-range", "timeRangeProps"],
        ["verification-code", "verificationCodeProps"]
      ]) {
        const entry = await load(${JSON.stringify(pkg.name + "/")} + subpath);
        const mode = entry[name].editMode;
        if (mode.type !== String || mode.default !== undefined ||
            ["direct", "click", "dblclick", "popup", "", false].some(value => mode.validator(value) !== editModes.includes(value)))
          throw new Error(subpath + " " + name + " editMode metadata mismatch");
      }
      for (const [path, name] of [["auto-complete", "autoCompleteProps"], ["search", "searchProps"]]) {
        const entry = await load(${JSON.stringify(pkg.name + "/")} + path);
        const props = entry[name];
        if (props.maxLength.default !== 0 || ![0, 2, {length:2}, {length:2, errorOnly:true}].every(props.maxLength.validator) ||
            [-1, Infinity, {}, {length:"2"}, {length:2, errorOnly:1}].some(props.maxLength.validator) ||
            !props.size.validator("xs") || props.size.validator("wide") ||
            !props.variant.validator("standard") || props.variant.validator("compact") ||
            props.variant.default !== (path === "search" ? "outline" : undefined))
          throw new Error(path + " inherited input metadata mismatch");
      }
      for (const props of [ui.checkboxGroupProps, ui.radioGroupProps, ui.sliderProps]) {
        const {orientation} = props;
        if (orientation.default !== "horizontal" || !["horizontal", "vertical"].every(orientation.validator) ||
            ["row", "column", null].some(orientation.validator))
          throw new Error("Orientation prop metadata mismatch");
      }
      for (const {iconSize} of [ui.checkboxProps, ui.radioProps]) {
        if (![12, "0.5rem", "var(--choice-size)"].every(iconSize.validator) ||
            [0, -1, Infinity, "", "compact"].some(iconSize.validator))
          throw new Error("Choice icon size metadata mismatch");
      }
      if (![0, 1, 2].every(ui.checkboxGroupProps.max.validator) ||
          [-1, 1.5, Infinity, "2"].some(ui.checkboxGroupProps.max.validator) ||
          ![true, false, "always"].every(ui.sliderProps.showTooltip.validator) || ui.sliderProps.showTooltip.validator("hover") ||
          !["default", "capsule", "enclosed"].every(ui.radioProps.variant.validator) || ui.radioGroupProps.variant.validator("plain") ||
          !ui.radioGroupProps.size.validator("xs") || ui.radioGroupProps.size.validator("compact"))
        throw new Error("Choice group or slider prop metadata mismatch");
      const sectionMarkup = renderToString(React.createElement(section.default, {id: "ship", title: "Shipping", headingLevel: 2}));
      if (!sectionMarkup.includes('aria-labelledby="ship-title"') || !sectionMarkup.includes('<h2 id="ship-title"')) throw new Error("Section SSR failed");
      const header = await load(${JSON.stringify(pkg.name + "/page-header")});
      const headerMarkup = renderToString(React.createElement(header.default, {title: "Release plan", showBack: true, backButtonAriaLabel: "Back to projects"}));
      if (!headerMarkup.includes('aria-label="Back to projects"') || !headerMarkup.includes("Release plan")) throw new Error("PageHeader SSR failed");
      const split = await load(${JSON.stringify(pkg.name + "/split-button")});
      const splitMarkup = renderToString(React.createElement(split.default, {triggerButtonProps: {"aria-label":"More exports"}}, "Export"));
      if (!splitMarkup.includes('aria-haspopup="menu"') || !splitMarkup.includes('aria-label="More exports"') || !splitMarkup.includes("Export")) throw new Error("SplitButton SSR failed");
      const menu = await load(${JSON.stringify(pkg.name + "/menu")});
      if (menu.default.Option !== menu.MenuOption) throw new Error("Menu.Option export mismatch");
      const menuMarkup = renderToString(React.createElement(menu.Menu, null, React.createElement("button", null, "Actions")));
      if (!menuMarkup.includes('aria-haspopup="menu"') || !menuMarkup.includes("Actions")) throw new Error("Menu SSR failed");
      const timeline = await load(${JSON.stringify(pkg.name + "/timeline")});
      if (timeline.default.Item !== timeline.TimelineItem) throw new Error("Timeline.Item export failed");
      const history = renderToString(React.createElement(timeline.default, {
        pending: "Waiting", pendingContent: false, dot: false, reverse: true,
      }, React.createElement(timeline.TimelineItem, { dot: false }, "Shipped")));
      const emptyTimeline = renderToString(React.createElement(timeline.default, { pendingContent: false }));
      if (!history.includes("timeline-item-dot-solid") || !history.includes("-loading") || emptyTimeline.includes('role="listitem"'))
        throw new Error("Timeline conditional node rendering failed");
      if (!history.includes("timeline-item-last") || !history.includes("Waiting") || !history.includes("Shipped"))
        throw new Error("Timeline SSR failed");
      const groupEntry = await load(${JSON.stringify(pkg.name + "/progress-group")});
      const markup = renderToString(React.createElement(groupEntry.ProgressGroup, {
        ariaLabel:"Capacity", mode:"circle", items:[{value:70}, {value:50}], showText:true
      }));
      if (!markup.includes('stroke-dasharray="30 70"') || !markup.includes('aria-label="Capacity"') ||
          !markup.includes('aria-valuenow="50"') || !markup.includes("100%")) throw new Error("ProgressGroup SSR contract failed");
      const { resultProps } = await load(${JSON.stringify(pkg.name + "/result")});
      const root = await load(${JSON.stringify(pkg.name)});
      for (const [subpath, names] of ${JSON.stringify(componentAliases)}) {
        const entry = await load(${JSON.stringify(pkg.name)} + "/" + subpath);
        for (const name of names.split(" ")) {
          const alias = "_" + name + "Component";
          const target = name === "Message" || name === "Notification" ? name + "Component" : name;
          if (!entry[target] || entry[alias] !== entry[target] || root[alias] !== entry[target])
            throw new Error("Component alias mismatch in " + subpath + ": " + alias);
        }
      }
      const skeleton = await load(${JSON.stringify(pkg.name + "/skeleton")});
      if (skeleton.default !== root.Skeleton || skeleton.default.Line !== root.SkeletonLine ||
          skeleton.default.Shape !== root.SkeletonShape || skeleton.skeletonProps !== root.skeletonProps ||
          !renderToString(React.createElement(skeleton.default.Line, {widths:["120"]})).includes("width:120px")) throw new Error("Skeleton package contract failed");
      const space = await load(${JSON.stringify(pkg.name + "/space")});
      if (space.default !== root.Space || space._SpaceComponent !== root.Space ||
          root.spaceProps !== space.spaceProps || !renderToString(React.createElement(space.default, null, "A")).includes("mp-space--block")) throw new Error("Space package contract failed");
      const divider = await load(${JSON.stringify(pkg.name + "/divider")});
      if (root.Divider !== divider.default || root._DividerComponent !== divider.default ||
          root.dividerProps !== divider.dividerProps || !renderToString(React.createElement(divider.default,
            {orientation: "vertical", spacing: [3, 7]})).includes("margin-inline-end:7px")) throw new Error("Divider package contract failed");
      const safeAreaEntry = await load(${JSON.stringify(pkg.name + "/safe-area")});
      if (root.SafeArea !== safeAreaEntry.default || safeAreaEntry._SafeAreaComponent !== root.SafeArea ||
          safeAreaEntry.safeAreaProps !== root.safeAreaProps || safeAreaEntry.setSafeAreaInsets !== root.SafeArea.setInsets)
        throw new Error("SafeArea public entry mismatch");
      for (const bottom of [34, 0]) {
        const html = renderToString(React.createElement(root.SafeArea, {tag: "footer", edges: ["bottom"], insets: {bottom}}));
        if (!html.startsWith("<footer") || !html.includes("--mp-safe-area-bottom:" + bottom + "px"))
          throw new Error("SafeArea per-request SSR failed");
      }
      const avatars = await load(${JSON.stringify(pkg.name + "/avatar")});
      if (root.avatarProps !== avatars.avatarProps || root.avatarGroupProps !== avatars.avatarGroupProps ||
          !avatars.avatarProps.objectFit.validator("scale-down") || avatars.avatarProps.size.validator(-1) ||
          avatars.avatarGroupProps.maxCount.validator(0.5)) throw new Error("Avatar metadata mismatch");
      root.Avatar.Group.setPropsDefaults({shape:"square", maxCount:1});
      try {
        const markup = renderToString(React.createElement(avatars.AvatarGroup, null,
          React.createElement(avatars.Avatar, {}, "A"), React.createElement(avatars.Avatar, {}, "B")));
        if (!markup.includes("avatar--square") || !markup.includes("+1")) throw new Error("AvatarGroup defaults failed");
      } finally {
        root.Avatar.Group.setPropsDefaults({shape:undefined, maxCount:undefined});
      }
      const triggerMetadataEntry = await load(${JSON.stringify(pkg.name + "/trigger")});
      if (root.triggerProps !== triggerMetadataEntry.triggerProps) throw new Error("Trigger metadata identity mismatch");
      const explicitTip = renderToString(React.createElement(root.Tooltip, {open:true, popupContainer:false, content:"Details",
        renderReference:({bindReference})=>React.createElement("div",null,React.createElement("button",bindReference({"aria-describedby":"original"})))}));
      if (!/aria-describedby="original [^"]+"/.test(explicitTip) || !explicitTip.includes('role="tooltip"')) throw Error("Nested tooltip SSR relationship");
      if (!explicitTip.includes('trigger-placement="top"') || !explicitTip.includes('trigger--placement-top')) throw Error("Tooltip SSR placement missing");
      root.Trigger.setPropsDefaults({ defaultOpen: true, popupContainer: false });
      try {
        const output = renderToString(React.createElement(triggerMetadataEntry.default, { content: "consumer-panel" }, React.createElement("button")));
        if (!output.includes("consumer-panel")) throw new Error("Trigger defaults missing from SSR");
      } finally {
        root.Trigger.setPropsDefaults({ defaultOpen: undefined, popupContainer: undefined });
      }
      const arrowHtml = renderToString(React.createElement(root.Tooltip,
        {open:true, popupContainer:false, content:"Hint", arrowStyle:{width:14, "--arrow-tone":"teal"}},
        React.createElement("button", null, "Item")));
      if (!arrowHtml.includes("width:14px") || !arrowHtml.includes("--arrow-tone:teal"))
        throw new Error("Tooltip SSR must retain arrow lengths and custom properties");
      const tooltipMetadataEntry = await load(${JSON.stringify(pkg.name + "/tooltip")});
      if (root.tooltipProps !== tooltipMetadataEntry.tooltipProps) throw new Error("Tooltip metadata identity mismatch");
      root.Tooltip.setPropsDefaults({ defaultOpen: true, popupContainer: false });
      try {
        const output = renderToString(React.createElement(tooltipMetadataEntry.default, { content: "consumer-panel" }, React.createElement("button")));
        if (!output.includes("consumer-panel")) throw new Error("Tooltip defaults missing from SSR");
      } finally {
        root.Tooltip.setPropsDefaults({ defaultOpen: undefined, popupContainer: undefined });
      }
      const popoverMetadataEntry = await load(${JSON.stringify(pkg.name + "/popover")});
      if (root.popoverProps !== popoverMetadataEntry.popoverProps) throw new Error("Popover metadata identity mismatch");
      root.Popover.setPropsDefaults({ defaultOpen: true, popupContainer: false });
      try {
        const output = renderToString(React.createElement(popoverMetadataEntry.default, { content: "consumer-panel" }, React.createElement("button")));
        if (!output.includes("consumer-panel")) throw new Error("Popover defaults missing from SSR");
      } finally {
        root.Popover.setPropsDefaults({ defaultOpen: undefined, popupContainer: undefined });
      }
      const detailsEntry = await load(${JSON.stringify(pkg.name + "/form-details")});
      if (root.formDetailsProps !== detailsEntry.formDetailsProps || root.formDetailsProps.errorMessage.default !== "" ||
          root.formDetailsProps.extraMessage.default !== "") throw new Error("FormDetails prop metadata mismatch");
      root.FormDetails.setPropsDefaults({ errorMessage: "Missing address" });
      try {
        const defaultMarkup = renderToString(React.createElement(detailsEntry.default));
        const clearedMarkup = renderToString(React.createElement(detailsEntry.default, { errorMessage: "" }));
        if (!defaultMarkup.includes('role="alert"') || !defaultMarkup.includes("Missing address") || clearedMarkup !== "")
          throw new Error("FormDetails message defaults or instance override failed");
      } finally {
        root.FormDetails.setPropsDefaults({ errorMessage: undefined });
      }
      const switchEntry = await load(${JSON.stringify(pkg.name + "/switch")});
      if (root.switchProps !== switchEntry.switchProps || !root.switchProps.variant.validator("tonal") ||
          root.switchProps.size.validator("xs") || root.switchProps.checkedValue.default !== true)
        throw new Error("Switch metadata differs across package entries");
      root.Switch.setPropsDefaults({ shape: "rounded", variant: "outline", readOnly: true });
      try {
        const markup = renderToString(React.createElement(switchEntry.default, { defaultValue: true }));
        if (!markup.includes("switch--shape-rounded") || !markup.includes("switch--variant-outline") || !markup.includes('aria-readonly="true"') || !markup.includes('aria-checked="true"'))
          throw new Error("Switch configured defaults failed");
      } finally {
        root.Switch.setPropsDefaults({ shape: undefined, variant: undefined, readOnly: undefined });
      }
      const formEntry = await load(${JSON.stringify(pkg.name + "/form")});
      const explicitLabel = renderToString(React.createElement(root.Form.Item, {label:"Delivery",htmlFor:"consumer-input"},
        React.createElement("input",{id:"consumer-input"})));
      if (!/<label[^>]* for="consumer-input"/.test(explicitLabel) || root.formItemProps.htmlFor !== String || "labelAttrs" in root.formItemProps)
        throw Error("FormItem explicit native label target");
      if (!root.formProps.editMode.validator("popup") || root.formItemProps.editMode.validator("dblclick") || !root.switchProps.editMode.validator("popup")) throw new Error("Mobile edit modes mismatch");
      if (typeof root.Form.useForm !== "function" || root.Form.useForm !== formEntry.Form.useForm ||
          typeof root.Form.useValidation !== "function" || root.Form.useValidation !== formEntry.Form.useValidation ||
          root.useFormItem !== formEntry.useFormItem || root.Form.useFormItem !== formEntry.useFormItem ||
          root.Form.Item.useFormItem !== formEntry.useFormItem || root.formProps !== formEntry.formProps || root.formItemProps !== formEntry.formItemProps ||
          root.Form.Item !== formEntry.FormItem || root.formProps.layout.default !== "vertical")
        throw new Error("Form metadata or aliases differ in the packed consumer");
      for (const [status, iconPath, iconName] of [
        ["validating", "loading", "IconLoading"],
        ["warning", "exclamation-circle-fill", "IconExclamationCircleFill"],
        ["success", "check-circle-fill", "IconCheckCircleFill"],
        ["danger", "close-circle-fill", "IconCloseCircleFill"]
      ]) {
        const icon = await load("@maple-design/icons-react/icon-" + iconPath);
        const feedback = renderToString(React.createElement(root.Form, null,
          React.createElement(root.Form.Item, { feedback: true, validateStatus: status }, React.createElement(root.Input))));
        if (!feedback.includes(renderToString(React.createElement(icon[iconName]))))
          throw new Error("Missing packed Input feedback icon for " + status);
      }
      const referenceIcon = await load("@maple-design/icons-react/icon-right");
      const reference = renderToString(React.createElement(root.Input, { editMode: "popup", size: "xl", defaultValue: "Saved notes" }));
      if (!reference.includes("mp-field-presentation__reference--size-xl") ||
          !reference.includes(renderToString(React.createElement(referenceIcon.IconRight))))
        throw new Error("Packed field reference size or icon differs from the requested presentation");
      for (const visible of [false, true]) {
        const icon = await load("@maple-design/icons-react/icon-" + (visible ? "eye-invisible" : "eye"));
        const password = renderToString(React.createElement(root.InputPassword, { visibility: visible }));
        if (!password.includes(renderToString(React.createElement(visible ? icon.IconEyeInvisible : icon.IconEye))))
          throw new Error("Missing packed password visibility icon");
      }
      root.Form.setPropsDefaults({ layout: "inline" });
      root.Form.Item.setPropsDefaults({ htmlFor: "delivery-note", labelComponent: "span", feedback: true });
      try {
        const html = renderToString(React.createElement(formEntry.default, null,
          React.createElement(formEntry.FormItem, { label: "Address", validateStatus: "warning" }, React.createElement(root.Input))));
        if (!html.includes("form-layout-inline") || !html.includes("input-feedback--warning") || !html.includes("<span"))
          throw new Error("Form default settings failed in SSR");
      } finally {
        root.Form.setPropsDefaults({ layout: undefined });
        root.Form.Item.setPropsDefaults({ htmlFor: "delivery-note", labelComponent: undefined, feedback: undefined });
      }
      const providerModule = await load(${JSON.stringify(pkg.name + "/locale-provider")});
      if (root.localeProviderProps !== providerModule.localeProviderProps) throw new Error("Provider metadata identity mismatch");
      root.LocaleProvider.setPropsDefaults({ dir: "rtl" });
      try {
        const markup = renderToString(React.createElement(providerModule.default, {}, "Shipping"));
        if (!markup.includes('dir="rtl"') || !markup.includes("Shipping")) throw new Error("Provider defaults failed in SSR");
      } finally { root.LocaleProvider.setPropsDefaults({ dir: undefined }); }
      const peopleMeta = await load(${JSON.stringify(pkg.name + "/people-select")});
      if (root.peopleSelectProps !== peopleMeta.peopleSelectProps ||
          root.peopleSelectProps.defaultValue.default() !== "" ||
          root.peopleSelectProps.defaultValue.default({multiple:true}) === root.peopleSelectProps.defaultValue.default({multiple:true}))
        throw new Error("PeopleSelect defaults or export identity mismatch");
      root.PeopleSelect.setPropsDefaults({ multiple: true, isLabel: true });
      try {
        const markup = renderToString(React.createElement(peopleMeta.default, { renderRead: ({value}) => JSON.stringify(value) }));
        if (markup !== "[]") throw new Error("PeopleSelect multiple default failed");
      } finally { root.PeopleSelect.setPropsDefaults({ multiple: undefined, isLabel: undefined }); }
      const emptyEntry = await load(${JSON.stringify(pkg.name + "/empty")});
      const loadingEntry = await load(${JSON.stringify(pkg.name + "/loading")});
      if (root.emptyProps !== emptyEntry.emptyProps || root.loadingProps !== loadingEntry.loadingProps ||
          root.emptyProps.imageSize.default !== "md" || root.loadingProps.type.default !== "circle")
        throw new Error("Empty or Loading prop metadata mismatch");
      root.Empty.setPropsDefaults({imageSize:32, description:"No parcels"});
      root.Loading.setPropsDefaults({loading:true, tip:"Loading parcels", hideIcon:true});
      try {
        const empty = renderToString(React.createElement(emptyEntry.default));
        const busy = renderToString(React.createElement(loadingEntry.default, {}, "Parcel list"));
        const idle = renderToString(React.createElement(loadingEntry.default, {loading:false}, "Parcel list"));
        if (!empty.includes("width:32px") || !empty.includes("No parcels") ||
            !busy.includes('aria-busy="true"') || !busy.includes("Loading parcels") ||
            busy.includes("loading__indicator") || idle.includes("Loading parcels"))
          throw new Error("Empty or Loading configured SSR defaults failed");
        for (const component of ["input", "textarea"]) {
          const field = await load(${JSON.stringify(pkg.name + "/")} + component);
          const markup = renderToString(React.createElement(field.default, {readPretty:true, loading:true, defaultValue:"Saved"}));
          if (!markup.includes("Saved") || !markup.includes('role="status"') ||
              !markup.includes("Loading parcels") || markup.includes("loading__circle"))
            throw new Error(component + " read view lost configured Loading feedback");
          const reference = renderToString(React.createElement(field.default, {editMode:"popup", loading:true, defaultValue:"Saved"}));
          if (!reference.includes("mp-pending-feedback") || !reference.includes("Loading parcels") ||
              !reference.includes("mp-loading__tip--sm") || reference.includes("loading__circle"))
            throw new Error(component + " popup reference lost configured Loading feedback");
        }
      } finally {
        root.Empty.setPropsDefaults({imageSize:undefined, description:undefined});
        root.Loading.setPropsDefaults({loading:undefined, tip:undefined, hideIcon:undefined});
      }
      const tagEntry = await load(${JSON.stringify(pkg.name + "/tag")});
      if (root.Tag !== tagEntry.default || root.Tag !== tagEntry._TagComponent ||
          root.tagProps !== tagEntry.tagProps || !root.tagProps.variant.validator("outline"))
        throw new Error("Tag public entry mismatch");
      root.Tag.setPropsDefaults({ variant:"outline", closable:true });
      try {
        const markup = renderToString(React.createElement(tagEntry.default, {checkable:true, value:false}, "Parcel"));
        if (!markup.includes("tag--variant-outline") || !markup.includes('aria-checked="false"') ||
            !markup.includes("tag__close-btn") || markup.includes("fade-enter"))
          throw new Error("Tag configured defaults or SSR mismatch");
      } finally {
        root.Tag.setPropsDefaults({variant:undefined, closable:undefined});
      }
      const alertEntry = await load(${JSON.stringify(pkg.name + "/alert")});
      const alertMarkup = renderToString(React.createElement(alertEntry.default, {status:"default", closable:true}));
      if (root.Alert !== alertEntry.default || root.Alert !== alertEntry._AlertComponent ||
          root.alertProps !== alertEntry.alertProps || !alertMarkup.includes("alert__icon") ||
          (alertMarkup.match(/<svg/g) ?? []).length !== 2) throw new Error("Alert public entry or SSR mismatch");
      const paperEntry = await load(${JSON.stringify(pkg.name + "/paper")});
      const paperMarkup = renderToString(React.createElement(paperEntry.default, {width: "1.2e2", elevation: true, bordered: true}));
      if (root.Paper !== paperEntry.default || root.Paper !== paperEntry._PaperComponent ||
          root.paperProps !== paperEntry.paperProps || !paperMarkup.includes("width:120px") ||
          !paperMarkup.includes("elevation--2") || !paperMarkup.includes("paper--bordered"))
        throw new Error("Paper public entry or SSR mismatch");
      const rowEntry = await load(${JSON.stringify(pkg.name + "/row")});
      const colEntry = await load(${JSON.stringify(pkg.name + "/col")});
      const gridMarkup = renderToString(React.createElement(rowEntry.default, {gutter: [10, 8]},
        React.createElement(colEntry.default, {sm: {span: 12, order: -1}})));
      if (rowEntry.default !== root.Row || rowEntry._RowComponent !== root.Row ||
          colEntry.default !== root.Col || colEntry._ColComponent !== root.Col ||
          root.rowProps !== rowEntry.rowProps || root.colProps !== colEntry.colProps ||
          !gridMarkup.includes("padding-left:5px") || !gridMarkup.includes("col--span-sm-12"))
        throw new Error("Row and Col package contract failed");
      const badge = await load(${JSON.stringify(pkg.name + "/badge")});
      const badgeMarkup = renderToString(React.createElement(badge.default, {content: 105}));
      if (root.badgeProps !== badge.badgeProps || root.Badge !== badge._BadgeComponent ||
          badge.default !== root.Badge || !badgeMarkup.includes("99+")) throw new Error("Badge package contract failed");
      if (root.resultProps !== resultProps || resultProps.status.default !== "info" ||
          !resultProps.animation.default || !root.resultStatuses.every(resultProps.status.validator) ||
          resultProps.status.validator("invalid")) throw new Error("Result prop metadata contract failed");
      const languages = await load(localeEntry);
      const provider = (await load(providerEntry)).default;
      const pagination = await load(${JSON.stringify(pkg.name + "/pagination")});
      if (pagination.default !== ui.Pagination || pagination.paginationProps !== ui.paginationProps)
        throw new Error("Pagination exports differ across entries");
      const pagesHtml = renderToString(React.createElement(provider, {locale:"en-US",messages:{"en-US":languages.enUS}},
        React.createElement(pagination.default, {total:23, defaultValue:2, showTotal:true})));
      if (!pagesHtml.includes('aria-current="page"') || !pagesHtml.includes('aria-label="Next page"') || !pagesHtml.includes("Total: 23"))
        throw new Error("Pagination scoped locale and current page SSR failed");
      const bar = await load(${JSON.stringify(pkg.name + "/loading-bar")});
      if (bar.default !== ui.LoadingBar || bar.loadingBarProps !== ui.loadingBarProps)
        throw new Error("LoadingBar service differs across package entries");
      bar.default.start();
      bar.default.finish();
      bar.default.error();
      const notice = await load(${JSON.stringify(pkg.name + "/notice-bar")});
      if (ui.NoticeBar !== notice.default || ui.noticeBarProps !== notice.noticeBarProps)
        throw new Error("NoticeBar exports differ across entries");
      const noticeHtml = renderToString(React.createElement(provider, {locale:"en-US",messages:{"en-US":languages.enUS}},
        React.createElement(notice.default, {closable:true, scrollable:true, text:"Delivery notice"})));
      if (!noticeHtml.includes('aria-label="Close"') || !noticeHtml.includes('aria-live="off"') || !noticeHtml.includes("Delivery notice"))
        throw new Error("NoticeBar scoped locale and scroll status SSR failed");
      const Alert = (await load(${JSON.stringify(pkg.name + "/alert")})).default;
      const html = renderToString(React.createElement(provider, {"locale":"en-US",messages:{"en-US":languages.enUS}}, React.createElement(Alert, {closable:true})));
      if (!html.includes('aria-label="Close"')) throw new Error("Scoped locale is not reaching the Alert subpath");
      const Avatar = avatars.default;
      if (Avatar.Group !== avatars.AvatarGroup) throw new Error("Avatar.Group does not match the named export");
      const groupHtml = renderToString(React.createElement(avatars.AvatarGroup, {maxCount:1},
        React.createElement(Avatar, null, "A"), React.createElement(Avatar, null, "B")));
      if (!groupHtml.includes("+1") || !groupHtml.includes('aria-expanded="false"')) throw new Error("AvatarGroup SSR failed");
      const avatarHtml = renderToString(React.createElement(Avatar, { imageUrl:"/profile.png", alt:"Ada", lazy:true }));
      if (!avatarHtml.includes('alt="Ada"') || !avatarHtml.includes('loading="lazy"')) throw new Error("Avatar SSR failed");
      const Empty = (await load(${JSON.stringify(pkg.name + "/empty")})).default;
      const { Loading, LoadingOverlay } = await load(${JSON.stringify(pkg.name + "/loading")});
      const feedbackHtml = renderToString(React.createElement(provider, {"locale":"en-US",messages:{"en-US":languages.enUS}},
        React.createElement(Empty), React.createElement(Loading), React.createElement(LoadingOverlay, { host: null, loading: true })));
      if (!feedbackHtml.includes("No Data") || !feedbackHtml.includes('role="status"') || feedbackHtml.includes("loading-directive")) {
        throw new Error("Empty, Loading or LoadingOverlay failed server rendering");
      }
    }
    for (const api of [rootESM, rootCJS]) {
      for (const [field, count] of [["Date", 1], ["DateRange", 2], ["Time", 1], ["TimeRange", 2]]) {
        const markup = renderToString(React.createElement(api.FormItem, { validateStatus: "danger" },
          React.createElement(api[field], { editMode: "direct", status: "default", "aria-invalid": "spelling" })));
        const inputs = (markup.match(/<input[^>]*>/g) ?? []).filter(tag => tag.includes('role="combobox"'));
        if (inputs.length !== count || inputs.some(tag => !tag.includes('aria-invalid="spelling"')))
          throw Error(field + " failed packed field validation precedence");
      }
      try {
        api.FieldDecorator.setPropsDefaults({hint:true});
        for (const Embedded of [api.Input, api.InputNumber, api.Textarea]) {
          const html = renderToString(React.createElement(Embedded,{placeholder:"Sample"}));
          if (!html.includes("__placeholder")) throw new Error("Embedded field ignored configured hint");
        }
      } finally {
        api.FieldDecorator.setPropsDefaults({hint:undefined});
      }
      const lazyEntry = api === rootESM ? await import("${pkg.name}/lazy") : require("${pkg.name}/lazy");
      const lazyImage = renderToString(React.createElement(lazyEntry.default,{src:"/future.png"},ref=>React.createElement("img",{ref,alt:"Preview"})));
      if (lazyEntry.default !== api.Lazy || lazyEntry.useLazyRef !== api.useLazyRef || !lazyImage.includes('alt="Preview"') ||
          lazyImage.includes("/future.png")) throw new Error("Lazy public exports or initial server render failed");
      const rangeEntry = api === rootESM ? await import("${pkg.name}/time-range") : require("${pkg.name}/time-range");
      const endpointWheel = renderToString(React.createElement(rangeEntry.TimeRangePicker,{rangeGrouping:"endpoint",format:"HH:mm",defaultValue:["22:00","02:00"]}));
      if ((endpointWheel.match(/role="listbox"/g) ?? []).length !== 2 || !endpointWheel.includes('aria-pressed="true"') ||
          rangeEntry.timeRangeProps.rangeGrouping.default !== "part" || rangeEntry.timeRangePickerProps.rangeGrouping.default !== "part")
        throw Error("TimeRange endpoint grouping SSR or defaults");
      const rangeWheel = renderToString(React.createElement(rangeEntry.TimeRangePicker,{format:"HH:mm",defaultValue:["22:00","02:00"],showNextDay:true}));
      for (const value of ["22:00", "02:00"]) {
        if (!rangeWheel.includes("<dd>" + value + "</dd>") || !endpointWheel.includes("<span>" + value + "</span>"))
          throw Error("TimeRange draft captions and switch values differ from the selection");
      }
      const rangeField = renderToString(React.createElement(rangeEntry.default,{format:"HH:mm",defaultValue:["22:00","02:00"]}));
      const directRange = renderToString(React.createElement(rangeEntry.default,{editMode:"direct",format:"HH:mm",placeholder:["Opening time","Closing time"]}));
      if("inputAttrs" in rangeEntry.timeRangeProps || !directRange.includes('placeholder="Opening time"') || !directRange.includes('placeholder="Closing time"') || api.timeRangeProps !== rangeEntry.timeRangeProps || api.timeRangePickerProps !== rangeEntry.timeRangePickerProps) throw Error("TimeRange direct inputs or prop exports");
      if(rangeEntry.default !== api.TimeRange || api.TimeRange.Picker !== api.TimeRangePicker || !rangeField.includes("22:00 ~ 02:00") || (rangeWheel.match(/role="listbox"/g) ?? []).length !== 4 || !rangeWheel.includes('role="status"')) throw Error("TimeRange packed exports or SSR");
      const timeEntry = api === rootESM ? await import("${pkg.name}/time") : require("${pkg.name}/time");
      const timeField = renderToString(React.createElement(timeEntry.default,{editMode:"direct",defaultValue:"12:30",format:"HH:mm"}));
      const defaultTime = renderToString(React.createElement(timeEntry.default,{defaultValue:"14:00",format:"HH:mm"}));
      if (!defaultTime.includes('aria-haspopup="dialog"') || !defaultTime.includes(">14:00<")) throw Error("Time default popup reference");
      const timeWheel = renderToString(React.createElement(api.TimePicker,{format:"HH:mm"}));
      if(api.timeProps !== timeEntry.timeProps || api.timePickerProps !== timeEntry.timePickerProps || timeEntry.default !== api.Time || api.Time.Picker !== timeEntry.TimePicker || !timeField.includes('value="12:30"') || (timeWheel.match(/role="listbox"/g) ?? []).length !== 2) throw Error("Time packed exports or SSR");
      const navEntry = api === rootESM ? await import("${pkg.name}/nav-menu") : require("${pkg.name}/nav-menu");
      const navMarkup = renderToString(React.createElement(navEntry.default,null,React.createElement(navEntry.NavMenuItem,{label:"Orders",options:[{key:0,label:"Pending"}]})));
      if(navEntry.default!==api.NavMenu || api.NavMenu.Item!==api.NavMenuItem || api.navMenuProps!==navEntry.navMenuProps || !navMarkup.includes("Orders") || !navMarkup.includes('aria-expanded="false"')) throw Error("NavMenu packed entry or SSR");
      const navInitial = renderToString(React.createElement(navEntry.default,{popupContainer:false},
        ...["First","Second"].map(label=>React.createElement(navEntry.NavMenuItem,{key:label,label,defaultOpen:true,options:[{key:0,label:label+" option"}]}))));
      if((navInitial.match(/aria-expanded="true"/g) ?? []).length!==1 || !navInitial.includes("First option") || navInitial.includes("Second option")) throw Error("NavMenu initial panel ownership");
      const mentionEntry = api === rootESM ? await import("${pkg.name}/mention") : require("${pkg.name}/mention");
      const mentionMarkup = renderToString(React.createElement(mentionEntry.default,{defaultValue:"@[42]",atomic:true}));
      if (mentionEntry.default !== api.Mention || mentionEntry.mentionProps !== api.mentionProps || mentionEntry.mentionProps.prefix.default !== "@" || !mentionMarkup.includes('value="@42"')) throw Error("Mention packed entry or SSR");
      const autoCompleteModule = api === rootESM ? await import("${pkg.name}/auto-complete") : require("${pkg.name}/auto-complete");
      const popupMarkup = renderToString(React.createElement(autoCompleteModule.default,{defaultValue:"Harbor"}));
      const directMarkup = renderToString(React.createElement(api.AutoComplete,{editMode:"direct",defaultValue:"Harbor"}));
      if (autoCompleteModule.default !== api.AutoComplete || api.autoCompleteProps !== autoCompleteModule.autoCompleteProps ||
        !popupMarkup.includes('aria-haspopup="dialog"') || !directMarkup.includes('role="combobox"') ||
        !directMarkup.includes('value="Harbor"')) throw new Error("AutoComplete SSR or export mismatch");
      const peopleModule = api === rootESM ? await import("${pkg.name}/people-select") : require("${pkg.name}/people-select");
      const peopleHtml = renderToString(React.createElement(peopleModule.default,{isLabel:true,value:"lin",options:[{value:"lin",label:"Duty owner"}]}));
      if(api.PeopleSelect !== peopleModule.default || !peopleHtml.includes("Duty owner")) throw Error("PeopleSelect packed entry or SSR");
      const selectModule = api === rootESM ? await import("${pkg.name}/select") : require("${pkg.name}/select");
      if(api.selectProps!==selectModule.selectProps) throw Error("Select property export mismatch");
      api.Select.setPropsDefaults({ editMode:"direct", size:"sm" });
      const directSelectMarkup=renderToString(React.createElement(selectModule.default,{value:"x",options:["x"]}));
      if(!directSelectMarkup.includes('role="combobox"') || !directSelectMarkup.includes("mp-field-decorator--size-sm")) throw Error("Select configured defaults missing in SSR");
      api.Select.setPropsDefaults({editMode:undefined,size:undefined});
      const selectMarkup = renderToString(React.createElement(selectModule.default, {defaultValue:"h"}, React.createElement(selectModule.Option,{value:"h"},"Harbor")));
      if (api.Select !== selectModule.default || api.Option !== selectModule.default.Option || api.Optgroup !== selectModule.default.OptGroup ||
        !selectMarkup.includes('aria-haspopup="dialog"') || !selectMarkup.includes("Harbor")) throw new Error("Select SSR or export mismatch");
      const searchModule = api === rootESM ? await import("${pkg.name}/search") : require("${pkg.name}/search");
      if (api.searchProps !== searchModule.searchProps) throw Error("Search property export mismatch");
      searchModule.Search.setPropsDefaults({ shape:"rounded" });
      const searchMarkup = renderToString(React.createElement(searchModule.default, {label:"Find stop", name:"keyword", defaultValue:"Harbor"}));
      searchModule.Search.setPropsDefaults({ shape:undefined });
      if (!searchMarkup.includes("mp-search--shape-rounded") || api.Search !== searchModule.default || !searchMarkup.includes('name="keyword"') || !searchMarkup.includes('value="Harbor"')) throw new Error("Search SSR or export mismatch");
      const dialogModule = api === rootESM ? await import("${pkg.name}/dialog") : require("${pkg.name}/dialog");
      const ssrDialog = dialogModule.default.alert("Server notice");
      ssrDialog.close();
      if (await ssrDialog !== undefined) throw new Error("Unexpected dialog action during SSR");
      const modal = renderToString(React.createElement(dialogModule.default, {open:true,popupContainer:false,title:"Archive draft"}));
      if (api.Dialog !== dialogModule.default || !modal.includes('role="dialog"') || !modal.includes('aria-label="Archive draft"')) throw new Error("Dialog SSR or export mismatch");
      const directedDialog = renderToString(React.createElement(api.LocaleProvider, {dir:"rtl"},
        React.createElement(dialogModule.default, {open:true,popupContainer:false,title:"Inherited"}),
        React.createElement(dialogModule.default, {open:true,popupContainer:false,dir:"ltr",title:"Explicit"})));
      if ((directedDialog.match(/dir="rtl"/g) ?? []).length !== 2 ||
          (directedDialog.match(/dir="ltr"/g) ?? []).length !== 1) throw new Error("Dialog SSR reading direction failed");
      const message = api === rootESM ? await import("${pkg.name}/message") : require("${pkg.name}/message");
      const { position, duration, popupContainer } = message.messageProps;
      if (position.default !== "top" || !["top", "center", "bottom"].every(position.validator) || position.validator("left"))
        throw new Error("Message position contract mismatch");
      if (duration.default !== 3000 || ![0, 0.5, 3000].every(duration.validator) || [-1, Infinity, NaN, "0"].some(duration.validator))
        throw new Error("Message duration contract mismatch");
      if (!popupContainer.validator(false) || !popupContainer.validator("#feedback") || popupContainer.validator(true))
        throw new Error("Message popup container contract mismatch");
      const waitingMessage = renderToString(React.createElement(message.default.Component,{open:true,popupContainer:false,
        status:"primary",variant:"standard",loading:true,overlay:true,overlayClass:"draft-mask"}));
      if (typeof message.default.primary !== "function" || !waitingMessage.includes("draft-mask") ||
          !waitingMessage.includes("mp-message-spinner") || !waitingMessage.includes("mp-message--variant-standard"))
        throw new Error("Missing Message overlay or loading contract");
      const feedback = renderToString(React.createElement(message.default.Component, {open:true,popupContainer:false,content:"Draft saved"}));
      if (api.Message !== message.default || !feedback.includes('role="alert"') || !feedback.includes("Draft saved")) throw new Error("Message SSR or export mismatch");
      const indexBar = api === rootESM ? await import("${pkg.name}/index-bar") : require("${pkg.name}/index-bar");
      const directory = renderToString(React.createElement(indexBar.default, {sticky:false}, React.createElement(indexBar.IndexAnchor, {index:"A"}, "Airport")));
      if (api.IndexBar !== indexBar.default || api.IndexBar.Anchor !== indexBar.IndexAnchor || !directory.includes("<nav") || !directory.includes("Airport")) throw new Error("IndexBar SSR or export mismatch");
      const carousel = api === rootESM ? await import("${pkg.name}/carousel") : require("${pkg.name}/carousel");
      carousel.CarouselItem.setPropsDefaults({});
      const slides = renderToString(React.createElement(carousel.default, null, React.createElement(carousel.CarouselItem, null, "Trip")));
      if (api.Carousel !== carousel.default || api.Carousel.Item !== carousel.CarouselItem || !slides.includes('aria-roledescription="slide"') || !slides.includes("Trip")) throw new Error("Carousel SSR or export mismatch");
      const upload = api === rootESM ? await import("${pkg.name}/upload") : require("${pkg.name}/upload");
      const uploadEditor = renderToString(React.createElement(upload.default, {editMode:"popup",
        defaultValue:[{uid:"receipt",name:"receipt.pdf",status:"success",percent:100}]}));
      if (!uploadEditor.includes("receipt.pdf") || !uploadEditor.includes('aria-haspopup="dialog"') ||
          uploadEditor.includes('type="file"')) throw Error("Upload popup trigger SSR failed");
      const removeMarkup=renderToString(React.createElement(upload.default, {
        defaultValue:[{uid:"a",name:"receipt.pdf",status:"ready",percent:0}],
        renderRemoveButton:({file,index,remove})=>React.createElement("button",{onClick:remove},"Remove "+index+" "+file.name),
      }));
      if(!removeMarkup.includes(">Remove 0 receipt.pdf<"))throw Error("Custom Upload removal SSR failed");
      const attachmentCard=renderToString(React.createElement(upload.default,{
        listType:"picture",showDownloadButton:true,value:[{uid:"photo",name:"Photo",type:"image/png",
          url:"/full.png",thumbnailUrl:"/small.png",status:"success",percent:100}],
      }));
      if(!attachmentCard.includes('src="/small.png"') || !attachmentCard.includes('href="/full.png"'))
        throw Error("Upload must render the thumbnail and download the original attachment");
      const readUploadHtml=renderToString(React.createElement(upload.default,{value:null,readPretty:true,emptyText:"No receipts"}));
      if(!readUploadHtml.includes("No receipts") || readUploadHtml.includes('type="file"'))throw Error("Upload read-mode SSR failed");
      if(upload.uploadProps!==api.uploadProps)throw Error("Upload property export mismatch");
      api.Upload.setPropsDefaults({elevation:true,triggerPosition:"before"});
      const uploadHtml = renderToString(React.createElement(upload.default, {defaultValue:[{uid:"a",name:"invoice.pdf",percent:0,status:"ready"},{uid:"v",name:"clip.mp4",size:2048,duration:65,percent:100,status:"success"}]}));
      api.Upload.setPropsDefaults({elevation:undefined,triggerPosition:undefined});
      if(!uploadHtml.includes("mp-elevation--2") || uploadHtml.indexOf("mp-upload__trigger")>uploadHtml.indexOf("mp-upload__list"))throw Error("Upload configured defaults missing in SSR");
      if(upload.default!==api.Upload || api.useUploader!==upload.useUploader || !uploadHtml.includes("invoice.pdf") || !uploadHtml.includes("01:05") || !uploadHtml.includes("2.0 KB") || !uploadHtml.includes('type="file"'))throw Error("Upload exports or SSR failed");
      const cascader = api === rootESM ? await import("${pkg.name}/cascader") : require("${pkg.name}/cascader");
      if(api.cascaderProps!==cascader.cascaderProps || api.cascaderPanelProps!==cascader.cascaderPanelProps)
        throw Error("Cascader field or panel property export mismatch");
      cascader.CascaderPanel.setPropsDefaults({options:[{value:"Harbor"}]});
      cascader.Cascader.setPropsDefaults({editMode:"direct",size:"sm"});
      const panel = renderToString(React.createElement(cascader.CascaderPanel));
      const cascadeField = renderToString(React.createElement(cascader.default));
      cascader.CascaderPanel.setPropsDefaults({options:undefined});
      cascader.Cascader.setPropsDefaults({editMode:undefined,size:undefined});
      if (!cascadeField.includes('role="combobox"') || !cascadeField.includes("mp-field-decorator--size-sm"))
        throw Error("Cascader field defaults were not applied");
      if (cascader.default !== api.Cascader || api.Cascader.CascaderPanel !== api.CascaderPanel ||
          !panel.includes('role="menuitemradio"') || !panel.includes("Harbor")) throw new Error("Cascader exports or panel SSR failed");
      const hintedCascader = React.createElement(cascader.default, {
        editMode:"direct", hint:true, value:"harbor", options:[{value:"harbor",label:"Harbor"}], placeholder:"Choose a port"
      });
      const withoutLabel = renderToString(hintedCascader);
      const withLabel = renderToString(React.createElement(api.Form, null,
        React.createElement(api.Form.Item, {label:"Destination"}, hintedCascader)));
      if (!withoutLabel.includes("mp-field-decorator--floating") || withLabel.includes("mp-field-decorator--floating") ||
          !withLabel.includes(">Destination<")) throw new Error("Cascader must use the Form.Item label in place of its floating hint");
      const picker = renderToString(React.createElement(api.Picker,{columns:[[{text:"Morning"}]],toolbar:false}));
      if (!picker.includes('role="listbox"') || !picker.includes("Morning") || typeof api.showPicker.close !== "function") throw new Error("Picker SSR or public exports failed");
      if (!renderToString(React.createElement(api.Fab,{popupContainer:false,defaultOpen:true},"Save")).includes('aria-expanded="true"') || api.fabProps.position.default !== "bottom-right") throw new Error("Fab SSR or public exports failed");
      const floatingPanel = api === rootESM
        ? await import("${pkg.name}/floating-panel")
        : require("${pkg.name}/floating-panel");
      const panelMarkup = renderToString(React.createElement(api.LocaleProvider, {dir:"rtl"},
        React.createElement(floatingPanel.default, {popupContainer:false,anchors:[50,240],value:240}, "Details")));
      if (floatingPanel.default !== api.FloatingPanel || floatingPanel.floatingPanelProps !== api.floatingPanelProps ||
          !/mp-floating-panel/.test(panelMarkup) || (panelMarkup.match(/dir="rtl"/g) ?? []).length !== 2 ||
          !panelMarkup.includes("100% - 240px") || api.floatingPanelProps.duration.default !== 300 ||
          ![0, 0.5, 240].every(api.floatingPanelProps.value.validator) ||
          [-1, NaN, Infinity, "240"].some(api.floatingPanelProps.value.validator))
        throw new Error("FloatingPanel direction, value metadata or exports failed");
      if (!renderToString(React.createElement(api.Drag,{popupContainer:false},"Move")).includes("mp-drag--local") || api.dragProps.axis.default !== "xy") throw new Error("Drag inline SSR or public exports failed");
      const drag = api === rootESM ? await import("${pkg.name}/drag") : require("${pkg.name}/drag");
      const dragMarkup = renderToString(React.createElement(api.LocaleProvider, {dir:"rtl"},
        React.createElement(drag.default, {popupContainer:false}, "Inherited"),
        React.createElement(drag.default, {popupContainer:false,dir:"ltr"}, "Explicit")));
      if (drag.default !== api.Drag || (dragMarkup.match(/dir="rtl"/g) ?? []).length !== 2 ||
          (dragMarkup.match(/dir="ltr"/g) ?? []).length !== 1) throw new Error("Drag SSR reading direction failed");
      const swipe = renderToString(React.createElement(api.SwipeCell,{right:"Pin",loading:true},"Delivery"));
      if (!swipe.includes("Delivery") || !swipe.includes("Pin") || !swipe.includes('inert=""') || !swipe.includes('aria-busy="true"') ||
        api.swipeCellProps.rightWidth.default !== "auto") throw new Error("SwipeCell server rendering or exports failed");
      for (const name of ["dateProps", "dateRangeProps", "timeProps", "timeRangeProps"]) {
        const field = api[name];
        if (field.loadingMode.default !== "default" || !field.loadingMode.validator("line") ||
            field.loadingMode.validator("unknown") || field.size.default !== "md") throw new Error("Field appearance metadata mismatch for " + name);
      }
      const field = renderToString(React.createElement(api.FieldDecorator, {tag:"span",id:"order-code",placeholder:"Order",hint:true,value:0,clearable:true,loading:true,loadingMode:"line"}));
      if (!field.startsWith("<span") || !field.includes('for="order-code"') || !field.includes("__clear-btn") ||
        !field.includes("__loading-line") || api.fieldDecoratorProps.hintCenter.default !== true)
        throw new Error("FieldDecorator exports or server rendering failed");
    }
    for (const entry of ${JSON.stringify(imports)}) {
      const esm = await import(entry);
      const cjs = require(entry);
      if (entry.endsWith("/date") || entry.endsWith("/date-range")) {
        const name = entry.endsWith("/date") ? "DatePicker" : "DateRangePicker";
        if (!esm[name] || rootESM[name] !== esm[name] || rootCJS[name] !== cjs[name]) throw new Error(entry + " picker exports");
        for (const Picker of [esm[name], cjs[name]]) {
          const html = renderToString(React.createElement(Picker, {defaultPickerValue:"2026-12-02",
            shortcuts:[{label:"Shipping preset", value:name==="DatePicker" ? "2026-12-02" : ["2026-12-02","2026-12-04"]}]}));
          if (!html.includes("2026") || !html.includes("mp-date-panel-actions__quick") || html.includes("Shipping preset"))
            throw new Error(entry + " picker SSR with collapsed presets");
          if (name === "DateRangePicker") {
            const range = renderToString(React.createElement(Picker, {rangeGrouping:"endpoint", showTime:true,
              defaultValue:["2026-12-01 09:00:00","2026-12-04 16:30:00"], timeFields:["hour","minute"]}));
            if (!range.includes('aria-description="结束时间"') || !range.includes('aria-label="选择时间 09:00"') ||
                !range.includes('mp-date-range-picker__summary-date">2026-12-04</span>') || range.includes("__summary-time"))
              throw new Error(entry + " endpoint date and footer time SSR mismatch");
          }
        }
        const fieldName = name.replace("Picker", "");
        for (const surface of [esm, cjs]) {
          if (surface.default !== surface[fieldName] || surface.default.Picker !== surface[name])
            throw new Error(entry + " field exports");
          const root = surface === esm ? rootESM : rootCJS;
          if (name === "DatePicker") {
            const provider = { locale: "en-US", messages: { "en-US": root.Locale.enUS } };
            const calendar = renderToString(React.createElement(root.LocaleProvider, provider,
              React.createElement(surface.DatePicker, {defaultValue:"2026-12-03", dayStartOfWeek:1})));
            if (!calendar.includes("December 2026") || !calendar.includes('class="mp-calendar-viewport__weekday">M</span>'))
              throw new Error(entry + " localized calendar header SSR");
          }
          const line = renderToString(React.createElement(root.LocaleProvider, {
            locale: "zh-CN", messages: { "zh-CN": root.Locale.zhCN },
          }, React.createElement(surface[name], {
            interactiveMode: "line", dayStartOfWeek: 1,
            pickerValue: name === "DatePicker" ? "2026-12-03" : ["2026-12-03", "2027-01-03"],
          })));
          const weekdays = ["一", "二", "三", "四", "五", "六", "日"]
            .map(day => '<span class="mp-calendar-viewport__weekday">' + day + '</span>').join("");
          if (!line.includes(weekdays)) throw new Error(entry + " localized linear week header SSR");
          const propName = fieldName[0].toLowerCase() + fieldName.slice(1) + "Props";
          const pickerPropName = propName.replace("Props", "PickerProps");
          if (surface["_" + fieldName + "Component"] !== surface.default || surface["_" + name + "Component"] !== surface[name] ||
              root[propName] !== surface[propName] || root[pickerPropName] !== surface[pickerPropName] ||
              surface[propName].abbreviation.default !== true || surface[pickerPropName].abbreviation.default !== true ||
              surface[propName].panelType.default !== "calendar" || surface[pickerPropName].disableConfirm.default !== true ||
              (fieldName === "DateRange" && (surface[propName].rangeGrouping.default !== "part" ||
                surface[pickerPropName].rangeGrouping.default !== "part" || !surface[pickerPropName].rangeGrouping.validator("part"))))
            throw new Error(entry + " public date property definitions or aliases");
          const html = renderToString(React.createElement(surface.default, {defaultValue: fieldName === "DateRange" ? ["2026-12-02","2026-12-04"] : "2026-12-02"}));
          if (!html.includes("2026-12-02") || !html.includes('role="combobox"')) throw new Error(entry + " date field SSR");
        }
      }
      const primary = Object.keys(esm).find(name => name !== "default" && esm[name] === esm.default);
      if (!primary || rootESM[primary] !== esm.default || !cjs.default || rootCJS[primary] !== cjs.default) {
        throw new Error(entry + " does not expose the same component from its root and subpath");
      }
    }
  `);
  execFileSync(process.execPath, ["--no-experimental-require-module", runtimeCheckFile], { cwd: consumer, stdio: "inherit" });
  const paletteImports = uiBuild.modules.filter(name => name.startsWith("themes/"))
    .map((name, index) => `import palette${index} from "${pkg.name}/${name}";\nthemes.push(palette${index});`);
  await writeFile(path.join(consumer, "date-types.tsx"), [
    'import { createRef } from "react";',
    'import { DatePicker, type DatePickerInstance, type DatePickerType, type DateProps } from "@maple-design/ui-react/date";',
    'import DateRange, { DateRangePicker, type DateRangePickerInstance, type DateRangePickerPresentation, type DateRangeEditMode, type DateRangeProps } from "@maple-design/ui-react/date-range";',
    'import { TimeRangePicker, type TimeRangePickerProps } from "@maple-design/ui-react/time-range";',
    'const complete = (values: string[], dates: Date[]) => [values, dates];',
    '// @ts-expect-error An endpoint can be absent during selection',
    'const partial: TimeRangePickerProps["onSelect"] = complete;',
    'export const timeRange = <TimeRangePicker onSelect={(values, dates) => values.map((value, i) => [value?.trim(), dates[i]?.getTime()])} onChange={complete} onConfirm={complete}/>;',
    'const mode: DateRangeEditMode = "direct"; const view: DateRangePickerPresentation = "calendar"; const kind: DatePickerType = "week";',
    'import type { DatePickerOptions, DatePopupOptions } from "@maple-design/ui-react/date";',
    'import type { DateRangePickerOptions, DateRangePopupOptions } from "@maple-design/ui-react/date-range";',
    'export const popup: DateRangePopupOptions = {placement:"bottom-start",popupClass:["delivery",{compact:true}]} satisfies DatePopupOptions;',
    '// @ts-expect-error Date owns its reference',
    'export const nestedReference: DatePopupOptions = {renderReference:()=>null};',
    '// @ts-expect-error The field owns lifecycle callbacks',
    'export const nestedClose: DateRangePopupOptions = {onClose:()=>{}};',
    'const popupWithOpen = {placement:"bottom-start" as const,open:true};',
    '// @ts-expect-error Date controls its popup through the field.',
    'export const invalidDateFieldPopup: DateProps = {popupProps:popupWithOpen};',
    'const popupWithClose = {placement:"bottom-start" as const,onClose:()=>{}};',
    '// @ts-expect-error DateRange keeps lifecycle callbacks on the field.',
    'export const invalidRangeFieldPopup: DateRangeProps = {popupProps:popupWithClose};',
    'export const wheel: DatePickerOptions = {pickerProps:{optionCount:3}};',
    'export const rangeWheel: DateRangePickerOptions = {exchangeTime:false, pickerProps:{optionHeight:32}, datePickerProps:{color:"teal"}};',
    '// @ts-expect-error The field owns the model',
    'export const nestedModel: DatePickerOptions = {value:"2026-12-02"};',
    '// @ts-expect-error The field owns range grouping',
    'export const nestedGrouping: DateRangePickerOptions = {rangeGrouping:"part"};',
    'const optionsWithModel = {elevation:true,value:"2026-12-02"};',
    '// @ts-expect-error Nested options cannot supply the model from a variable.',
    'export const variableDatePanel: DateProps = {datePickerProps:optionsWithModel};',
    'const optionsWithListener = {pickerProps:{optionHeight:32},onPickerValueChange:()=>{}};',
    '// @ts-expect-error DateRange owns viewport notifications.',
    'export const variableRangePanel: DateRangeProps = {dateRangePickerProps:optionsWithListener};',
    'const optionsWithRendererState = {className:"delivery",rangeField:false};',
    '// @ts-expect-error The renderer owns whether its field is a range.',
    'export const variableRendererState: DateRangePickerOptions = optionsWithRendererState;',
    'export const examples = [<DatePicker type={kind} ref={createRef<DatePickerInstance>()}/>, <DateRange editMode={mode} popupProps={popup}/>, <DateRangePicker ref={createRef<DateRangePickerInstance>()} presentation={view}/>];',
  ].join("\n"));
  await writeFile(path.join(consumer, "time-types.tsx"), [
    'import {createRef} from "react";',
    'import {Time, TimePicker, type TimePickerInstance, type TimeExpose, type TimeReadSlotProps, type TimeActionsSlotProps} from "@maple-design/ui-react/time";',
    'import {TimeRange, TimeRangePicker, type TimeRangePickerInstance, type TimeRangeExpose, type TimeRangeReadSlotProps, type TimeRangeActionsSlotProps} from "@maple-design/ui-react/time-range";',
    'import type {TimePickerInstance as RootPicker, TimeRangePickerInstance as RootRange} from "@maple-design/ui-react";',
    'import type {TimePanelPresentationProps,TimePopupPresentationProps,TimeWheelPresentationProps,TimePickerProps} from "@maple-design/ui-react/time";',
    'const panelOptions: TimePanelPresentationProps<TimePickerProps> = {className:"delivery-panel", title:"Delivery hours"};',
    'export const styled = <Time timePickerProps={panelOptions} popupProps={{placement:"top"}}/>;',
    '// @ts-expect-error Time bounds belong to the field',
    'export const wrongTime = <Time timePickerProps={{min:"20:00"}}/>;',
    '// @ts-expect-error The field owns opening',
    'export const wrongTrigger: TimePopupPresentationProps<{open:boolean}> = {open:true};',
    '// @ts-expect-error The time field owns its reference',
    'export const wrongReference: TimePopupPresentationProps<import("@maple-design/ui-react/trigger").TriggerProps> = {renderReference:()=>null};',
    '// @ts-expect-error The panel owns the wheel model',
    'export const wrongWheel: TimeWheelPresentationProps<{value:string[]}> = {value:[]};',
    'import type {TimeSuffixIconSlotProps} from "@maple-design/ui-react/time";',
    'const timeIcon = ({focus,popupOpen}:TimeSuffixIconSlotProps) => <span>{focus && popupOpen ? "Close" : "Open"}</span>;',
    'export const directFields = [<Time editMode="direct" renderSuffixIcon={timeIcon} renderSelected={()=> "Morning"}/>, <TimeRange editMode="direct" renderSuffixIcon={timeIcon} renderSeparator={()=> "to"}/>];',
    'const single = createRef<TimePickerInstance>(), range = createRef<TimeRangePickerInstance>();',
    'const singleRoot: RootPicker | null = single.current, rangeRoot: RootRange | null = range.current;',
    'export const panels = [<TimePicker ref={single}/>, <TimeRangePicker ref={range}/>];',
    'export const fields = [<Time ref={createRef<TimeExpose>()} renderRead={(s:TimeReadSlotProps)=>s.text} renderActions={(s:TimeActionsSlotProps)=><button disabled={!s.canConfirm} onClick={s.confirm}/>}/>, <TimeRange ref={createRef<TimeRangeExpose>()} renderRead={(s:TimeRangeReadSlotProps)=>s.text} renderActions={(s:TimeRangeActionsSlotProps)=><button disabled={!s.canConfirm} onClick={s.confirm}/>}/>];',
    'import {CascaderPanel, type CascaderPanelInstance} from "@maple-design/ui-react/cascader";',
    'import {Thead,Tbody,Tr,Th,Td,type TheadInstance,type TbodyInstance,type TrInstance,type ThInstance,type TdInstance} from "@maple-design/ui-react/table";',
    'import type {TimePickerField,TimeRangeEditMode,TimeRangePickerPresentation} from "@maple-design/ui-react/time-range";',
    'const columns: TimePickerField[] = ["hour","minute"], mode: TimeRangeEditMode = "direct", presentation: TimeRangePickerPresentation = "picker";',
    'export const controls = [<TimeRange editMode={mode} timeFields={columns}/>,<TimeRangePicker presentation={presentation}/>,<CascaderPanel ref={createRef<CascaderPanelInstance>()}/>,<table><Thead ref={createRef<TheadInstance>()}><Tr ref={createRef<TrInstance>()}><Th ref={createRef<ThInstance>()}/></Tr></Thead><Tbody ref={createRef<TbodyInstance>()}><Tr><Td ref={createRef<TdInstance>()}/></Tr></Tbody></table>];',
  ].join("\n"));
  await writeFile(path.join(consumer, "hover-types.tsx"), [
    'import {createRef, type CSSProperties} from "react";',
    `import Hover, {type HoverInstance, type HoverOverlayInstance, type HoverValue} from "${pkg.name}/hover";`,
    'const styles: CSSProperties = {color:"teal"}; const value: HoverValue = styles;',
    'const binding = createRef<HoverInstance>(); const overlay = createRef<HoverOverlayInstance>();',
    'export const sample = <Hover ref={binding} value={value}>{ref=><button ref={ref}><Hover.Overlay ref={overlay} focusing/></button>}</Hover>;',
  ].join("\n"));
  await writeFile(path.join(consumer, "theme-types.tsx"), [
    `import ThemeProvider, { type StyleVars, type ThemeProviderDefaults } from "${pkg.name}/theme-provider";`,
    'const factory: NonNullable<ThemeProviderDefaults["styleVars"]> = () => ({"--mp-provider-check": "11px"});',
    'ThemeProvider.setPropsDefaults({styleVars: factory});',
    'export const own = <ThemeProvider styleVars={{"--mp-provider-check": "12px"}} />;',
    '// @ts-expect-error CSS variable factories configure defaults and are not instance props',
    'export const invalid = <ThemeProvider styleVars={factory} />;',
    "const themes: StyleVars[] = [];", ...paletteImports,
  ].join("\n"));
  await writeFile(path.join(consumer, "tsconfig.json"), JSON.stringify({
    compilerOptions: {
      strict: true, noEmit: true, module: "ESNext", moduleResolution: "bundler", jsx: "react-jsx",
      lib: ["ES2022", "DOM", "DOM.Iterable", "ESNext.Disposable"], types: ["react"],
    },
    files: ["main.tsx", "time-types.tsx", "date-types.tsx", "hover-types.tsx", "theme-types.tsx", ...demoFiles],
  }));
  execFileSync(path.resolve("node_modules/.bin/tsc"), ["-p", consumer], { stdio: "inherit" });
  const commonJsTypes = path.join(consumer, "node16-require.cts");
  const esmTypes = path.join(consumer, "node16-import.mts");
  await writeFile(commonJsTypes, dualEntries.map((entry, i) =>
    `import entry${i} = require(${JSON.stringify(entry)});`).join("\n"));
  await writeFile(esmTypes, dualEntries.map((entry, i) =>
    `import * as entry${i} from ${JSON.stringify(entry)};`).join("\n"));
  const node16Config = path.join(consumer, "tsconfig.node16.json");
  await writeFile(node16Config, JSON.stringify({
    compilerOptions: { module: "node16", strict: true, noEmit: true },
    files: ["node16-require.cts", "node16-import.mts"],
  }));
  execFileSync(path.resolve("node_modules/.bin/tsc"), ["-p", node16Config], { stdio: "inherit" });
  using compiler = new API();
  using program = compiler.createProgram([esmTypes, commonJsTypes], {
    module: ModuleKind.Node16,
    strict: true,
  });
  const { checker } = program.getProject();
  function declarationNames(entry, consumerFile, mode, suffix) {
    const declaration = program.getResolvedModule(consumerFile, entry, mode)?.resolvedFileName;
    if (!declaration?.endsWith(suffix)) {
      throw new Error(`${entry} resolved to ${declaration ?? "nothing"} instead of a ${suffix} declaration`);
    }
    const moduleSymbol = checker.getSymbolOfSourceFile(declaration);
    if (!moduleSymbol) throw new Error(`No module declaration for ${entry} at ${declaration}`);
    const names = new Set(checker.getExportsOfModule(moduleSymbol).map(symbol => symbol.name));
    // Default-only CommonJS entries model module.exports with TypeScript's export assignment.
    if (moduleSymbol.getExports().has("export=")) names.add("default");
    return names;
  }
  for (const entry of dualEntries) {
    const esmNames = declarationNames(entry, esmTypes, ModuleKind.ESNext, ".d.ts");
    const cjsNames = declarationNames(entry, commonJsTypes, ModuleKind.CommonJS, ".d.cts");
    const esmOnly = [...esmNames.difference(cjsNames)];
    const cjsOnly = [...cjsNames.difference(esmNames)];
    if (esmOnly.length || cjsOnly.length) {
      throw new Error(`Declaration exports differ for ${entry} (import only: ${esmOnly.join(", ")}; require only: ${cjsOnly.join(", ")})`);
    }
  }
  console.log(`Node16 declaration resolution and export names match for ${dualEntries.length} packed entries`);
  await build({
    configFile: false,
    root: consumer,
    logLevel: "warn",
    build: { outDir: path.join(consumer, "dist") },
  });
  const assets = path.join(consumer, "dist/assets");
  const cssFiles = (await readdir(assets)).filter((file) =>
    file.endsWith(".css"),
  );
  const consumerCss = (
    await Promise.all(
      cssFiles.map((file) => readFile(path.join(assets, file), "utf8")),
    )
  ).join("");
  if (!consumerCss.includes("text-size-adjust:100%") || !consumerCss.includes("summary{display:list-item}"))
    throw new Error("Consumer bundle is missing the Maple reset rules");
  if (!consumerCss.includes("margin-inline-end:var(--mp-tag-icon-margin-right)") ||
      !consumerCss.includes("margin-inline-start:var(--mp-tag-close-margin-left)"))
    throw new Error("Packed Tag must retain direction-aware icon spacing");
  if (
    !consumerCss.includes("--mp-input-caret-color") ||
    !consumerCss.includes(".mp-action-sheet__action-item") ||
    !consumerCss.includes(".mp-popup__content") ||
    !consumerCss.includes(".mp-cell__action") ||
    !consumerCss.includes(".mp-image-preview__stage") ||
    !consumerCss.includes(".mp-input")
  )
    throw new Error("Consumer CSS was tree-shaken");
} finally {
  await rm(consumer, { recursive: true, force: true });
}
console.log("Exports, CJS, CSS and independent consumer build passed");
