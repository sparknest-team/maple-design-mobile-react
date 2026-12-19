import { ActionSheetComponent } from "./ActionSheet";
import { showActionSheet } from "./service";
export {
  actionSheetProps,
  type ActionSheetItem,
  type ActionSheetInstance,
  type ActionSheetProps,
} from "./ActionSheet";
export {
  showActionSheet,
  showActionSheet as default,
  type ActionSheetActions,
  type ActionSheetOptions,
} from "./service";
export { ActionSheetComponent as _ActionSheetComponent };
export const ActionSheet = Object.assign(ActionSheetComponent, {
  Component: ActionSheetComponent,
  open: showActionSheet,
  close: showActionSheet.close,
  setDefaultOptions: showActionSheet.setDefaultOptions,
  resetDefaultOptions: showActionSheet.resetDefaultOptions,
});
