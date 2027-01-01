export {
  dialogStatuses,
  DialogComponent,
  type DialogInstance,
  type DialogStatus,
  type DialogProps,
} from './Dialog'
export {
  Dialog,
  Dialog as default,
  Dialog as _DialogComponent,
  type DialogConfig,
  type DialogUpdateConfig,
  type DialogReturn,
  type DialogMethod,
  type DialogService,
} from './service'
export type { DialogBeforeClose, DialogAction } from './useDialogActions'
export { dialogProps } from './props'
export type { ActionGuardContext as DialogBeforeHookContext, BeforeHookDone as DialogBeforeHookDone } from "../utils/before-hook";
