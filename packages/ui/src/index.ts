import manifest from "../package.json";

export const version: string = manifest.version;

export { Button, ButtonGroup, _ButtonComponent, _ButtonGroupComponent, buttonProps, buttonGroupProps } from "./button";
export type {
  ButtonProps,
  ButtonInstance,
  ButtonVariant,
  ButtonShape,
  ButtonLoadingMode,
  ButtonGroupProps,
  ButtonGroupInstance,
} from "./button";
export { componentSizes, controlShapes, buttonShapes, semanticStatuses } from "./utils/constants";
export type { ComponentSize, SemanticStatus } from "./utils/constants";

export {
  Input,
  InputPassword,
  InputGroup,
  InputGroupLabel,
  _InputComponent, _InputPasswordComponent, _InputGroupComponent, _InputGroupLabelComponent,
  inputProps, inputPasswordProps, inputGroupProps,
  inputTypes,
  inputVariants,
} from "./input";
export type {
  InputProps,
  InputHandle, InputInstance, InputPasswordInstance, InputGroupInstance, InputGroupLabelInstance, WordLength, WordSlice,
  InputPasswordProps,
  InputGroupProps,
  InputType,
  InputVariant,
  InputMaxLength,
  InputClearIconSlotProps,
  InputEmits, InputSlots, InputExpose, InputGroupSlots,
  InputPasswordEmits, InputPasswordSlots, InputPasswordExpose,
} from "./input";
export * from "./badge";
export * from "./space";
export * from "./divider";
export * from "./skeleton";
export * from "./paper";
export * from "./row";
export * from "./col";
export * from "./safe-area";
export * from "./tag";
export * from "./alert";
export * from "./notice-bar";
export * from "./loading-bar";
export * from "./pagination";
export * from "./steps";
export * from "./watermark";
export * from "./textarea";
export * from "./number-keyboard";
export * from "./tabs";
export * from "./tab-bar";
export * from "./pull-refresh";
export * from "./code";
export * from "./date";
export * from "./date-range";
export * from "./signature";
export * from "./input-number";
export * from "./input-tag";
export * from "./slider";
export * from "./verification-code";
export * from "./locale";
export * from "./highlighter-provider";
export * from "./locale-provider";
export * from "./empty";
export { Loading, LoadingOverlay, type LoadingOverlayProps, type LoadingDirectiveOptions } from "./loading";
export type { LoadingProps, LoadingSize, LoadingInstance } from "./loading";
export * from "./avatar";
export * from "./popover";
export * from "./tooltip";
export * from "./form";
export * from "./switch";
export * from "./trigger";

export * from "./form-details";
export * from "./link";
export * from "./result";
export * from "./progress";
export * from "./progress-group";
export * from "./timeline";
export * from "./card";
export * from "./count-to";
export * from "./statistic";
export * from "./countdown";
export * from "./breadcrumb";
export * from "./menu";
export * from "./split-button";
export * from "./page-header";
export * from "./section";
export * from "./back-top";
export * from "./infinite-scroll";
export * from "./affix";
export * from "./collapse";
export * from "./ellipsis";
export * from "./checkbox";
export * from "./radio";
export * from "./rate";
export * from "./icon";
export * from "./grid";
export * from "./ripple";
export * from "./hover";
export * from "./overlay";
export * from "./context";
export * from "./theme-provider";
export { Themes, fromSeed, type ThemeSeed } from "./themes";

export * from "./image";
export * from "./cell";

export * from "./popup";
export * from "./action-sheet";
export * from "./list";

export * from "./field-decorator";
export * from "./swipe-cell";
export * from "./lazy";

export * from "./drag";
export * from "./floating-panel";
export * from "./fab";
export * from "./carousel";
export * from "./index-bar";
export * from "./select";
export * from "./search";
export * from "./auto-complete";
export * from "./mention";
export * from "./time";
export * from "./time-range";
export * from "./dialog";
export * from "./message";
import { Message as messageService } from "./message";
// The root already exposes Message as the locale dictionary type.
export type Message = import("./locale").Message;
export const Message = messageService;
export * from "./upload";
export * from "./cascader";
export * from "./picker";
export * from "./nav-menu";

export * from "./table";

export * from "./people-select";
export * from "./map";
export { _LoadingComponent, loadingProps } from "./loading";
export { _ThemesComponent } from "./themes";

export type { PopupContainer } from "./trigger/AnchoredPopup";
