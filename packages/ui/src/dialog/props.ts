import { popupContainerProp } from "../_utils/popup-container-prop";
const dialogStatuses = ['info', 'success', 'warning', 'danger'] as const;
export const dialogProps = {
  topDivider: Boolean, bottomDivider: Boolean, flush: Boolean, dir: String,
  open: { type: Boolean, default: undefined }, defaultOpen: Boolean, title: String, message: String,
  status: { type: String, validator: (value: string) => dialogStatuses.includes(value as typeof dialogStatuses[number]) }, simple: Boolean, width: [Number,String], top: [Number,String],
  titleAlign: { type: String, default: 'center' }, messageAlign: { type: String, default: 'left' },
  alignCenter: { type: Boolean, default: true }, footer: { type: Boolean, default: true },
  confirmButton: { type: Boolean, default: true }, cancelButton: { type: Boolean, default: true },
  closable: { type: Boolean, default: true }, confirmButtonText: String, cancelButtonText: String,
  confirmButtonProps: Object, cancelButtonProps: Object, confirmButtonLoading: Boolean, cancelButtonLoading: Boolean,
  confirmButtonDisabled: Boolean, cancelButtonDisabled: Boolean, overlay: { type: Boolean, default: true },
  overlayClass: String, overlayStyle: Object, overlayClosable: { type: Boolean, default: true },
  escToClose: { type: Boolean, default: true }, lockScroll: { type: Boolean, default: true },
  closeOnRouteChange: Boolean, popupContainer: popupContainerProp, dialogClass: String, dialogStyle: Object,
  bodyClass: String, bodyStyle: Object, hideTitle: Boolean, unmountOnClose: Boolean, draggable: Boolean, fullscreen: Boolean,
  overlayAnimationName: { type: String, default: 'mp-fade' }, dialogAnimationName: { type: String, default: 'mp-pop-center' },
  'aria-label': String, closeButtonAriaLabel: { type: String, default: 'Close dialog' }, zIndex: Number, beforeClose: Function,
} as const
