"use client";
import { createPortal } from 'react-dom'
import { withPropsDefaults } from "../_utils/with-props-defaults";
import { dialogProps } from "./props";
import { useLayoutEffect } from '../_utils/use-layout-effect'
import { forwardRef, useId, useImperativeHandle, useRef, useState } from 'react'
import type { CSSProperties, HTMLAttributes, MouseEvent as ReactMouseEvent, ReactNode, Ref } from 'react'
import { Button, type ButtonProps } from '../button'
import { Loading } from '../loading'
import { Icon } from "../icon/Icon";
import { MessageIcon } from '../message/MessageIcon'
import { CardAncestors } from '../card/floating'
import { PopupParent } from '../trigger/popup-scope'
import { useOverlayPhase } from '../overlay/phase'
import { useLayerSurface } from '../utils/layer-surface'
import { ModalScrollBranches, useModalFocus } from '../utils/modal-focus'
import { dialogDefaults } from '../locale/defaults/dialog'
import { useI18n } from '../locale/runtime'
import { usePortalDirection } from '../locale-provider/direction'
import { useDialogDrag } from './useDialogDrag'
import { useDialogActions, type DialogAction, type DialogBeforeClose } from './useDialogActions'

export interface DialogInstance {
  close(): void
  confirm(event?: Event): void
  cancel(event?: Event): void
}
export const dialogStatuses = ['info', 'success', 'warning', 'danger'] as const
export type DialogStatus = (typeof dialogStatuses)[number]
export type DialogTitleAlign = 'start' | 'center'
export type DialogMessageAlign = 'left' | 'center' | 'right'
export interface DialogProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title' | 'onConfirm' | 'onCancel'> {
  ref?: Ref<DialogInstance>
  open?: boolean
  defaultOpen?: boolean
  title?: ReactNode
  message?: ReactNode
  status?: DialogStatus
  simple?: boolean
  width?: number | string
  top?: number | string
  titleAlign?: DialogTitleAlign
  messageAlign?: DialogMessageAlign
  alignCenter?: boolean
  footer?: boolean | ((actions: DialogInstance) => ReactNode)
  confirmButton?: boolean
  cancelButton?: boolean
  confirmButtonText?: string
  cancelButtonText?: string
  confirmButtonProps?: ButtonProps
  cancelButtonProps?: ButtonProps
  confirmButtonLoading?: boolean
  cancelButtonLoading?: boolean
  confirmButtonDisabled?: boolean
  cancelButtonDisabled?: boolean
  closable?: boolean
  closeButtonAriaLabel?: string
  overlay?: boolean
  overlayClosable?: boolean
  overlayClass?: string
  overlayStyle?: CSSProperties
  escToClose?: boolean
  lockScroll?: boolean
  closeOnRouteChange?: boolean
  popupContainer?: HTMLElement | string | false
  dialogClass?: string
  dialogStyle?: CSSProperties
  bodyClass?: string
  bodyStyle?: CSSProperties
  topDivider?: boolean
  bottomDivider?: boolean
  flush?: boolean
  hideTitle?: boolean
  draggable?: boolean
  fullscreen?: boolean
  unmountOnClose?: boolean
  zIndex?: number
  overlayAnimationName?: string
  dialogAnimationName?: string
  beforeClose?: DialogBeforeClose
  onGuardError?: (error: unknown, action: DialogAction) => void
  onConfirm?: (event: Event) => void
  onCancel?: (event: Event) => void
  onOpenChange?: (open: boolean) => void
  onOpen?: () => void
  onOpened?: () => void
  onClose?: () => void
  onClosed?: () => void
  onClickOverlay?: (event: Event) => void
  onKeyEscape?: (event: KeyboardEvent) => void
}
const classes = (...values: (string | false | undefined)[]) => values.filter(Boolean).join(' ')
function size(value: string | number | undefined) {
  return typeof value === 'string' && /^[-+]?\d+$/.test(value) ? value+'px' : value
}
const DialogControl = forwardRef<DialogInstance, DialogProps>(function Dialog({ open, defaultOpen = false, title, message, children, status, simple,
  width, top, titleAlign = 'center', messageAlign = 'left', alignCenter = true, footer = true,
  confirmButton = true, cancelButton = true, confirmButtonText, cancelButtonText, confirmButtonProps,
  cancelButtonProps, confirmButtonLoading, cancelButtonLoading, confirmButtonDisabled, cancelButtonDisabled,
  closable = true, closeButtonAriaLabel = 'Close dialog', overlay = true, overlayClosable = true, overlayClass,
  overlayStyle, escToClose = true, lockScroll = true, closeOnRouteChange, popupContainer, dialogClass, dialogStyle,
  bodyClass, bodyStyle, topDivider, bottomDivider, flush, hideTitle, draggable = false, fullscreen = false, unmountOnClose, zIndex,
  overlayAnimationName = 'mp-fade', dialogAnimationName = 'mp-pop-center', beforeClose, onGuardError, onConfirm, onCancel,
  onOpenChange, onOpen, onOpened, onClose, onClosed, onClickOverlay, onKeyEscape, dir, className, style, ...attrs }, ref) {
  const actions = useDialogActions({ open, defaultOpen, beforeClose, onGuardError, onConfirm, onCancel,
    confirmDisabled: confirmButtonDisabled || confirmButtonProps?.disabled,
    cancelDisabled: cancelButtonDisabled || cancelButtonProps?.disabled,
    commitClose() { onOpenChange?.(false) } })
  const { open: shown, isOpen, request, pending } = actions
  const api = { close: actions.close, confirm: (e?: Event) => { void request('confirm',e) },
    cancel: (e?: Event) => { void request('cancel',e) } }
  useImperativeHandle(ref, () => api)
  const [panel,setPanel] = useState<HTMLDivElement | null>(null)
  const [backdrop,setBackdrop] = useState<HTMLDivElement | null>(null)
  const drag = useDialogDrag(shown && draggable, fullscreen, popupContainer)
  const focusAfterEnter = useRef<(() => void) | null>(null)
  const { phase } = useOverlayPhase(shown,panel,{onOpen,onOpened() { focusAfterEnter.current?.(); onOpened?.() },onClose,onClosed: () => { drag.reset(); onClosed?.() }},dialogAnimationName,'*')
  const { phase: backdropPhase } = useOverlayPhase(shown && overlay,backdrop,{},overlayAnimationName)
  const closing = phase === 'closing' || backdropPhase === 'closing'
  const layer = useLayerSurface(shown,lockScroll,popupContainer,zIndex,'',{},true,closing)
  const readingDirection = usePortalDirection(layer.anchor, dir)
  const visible = shown || closing
  const branches = useModalFocus(panel,visible,{open:shown,lockScroll,isTop:layer.isTop,isTopForScroll:layer.isTopModal},focusAfterEnter)
  const pressed = useRef(false)
  const { owner, isTop } = layer
  useLayoutEffect(() => {
    pressed.current = false
    if (!shown || !owner) return
    const key = (e: KeyboardEvent) => {
      if (!isOpen() || e.key !== 'Escape' || e.isComposing || e.keyCode === 229 || e.defaultPrevented || !isTop(e)) return
      onKeyEscape?.(e)
      if (escToClose) { e.preventDefault(); void request('close',e) }
    }
    const route = (e: Event) => { if (isOpen() && closeOnRouteChange && isTop(e)) void request('close',e) }
    owner.addEventListener('keydown',key)
    owner.defaultView?.addEventListener('hashchange',route)
    owner.defaultView?.addEventListener('popstate',route)
    return () => { owner.removeEventListener('keydown',key); owner.defaultView?.removeEventListener('hashchange',route); owner.defaultView?.removeEventListener('popstate',route) }
  }, [shown,owner,isOpen,isTop,escToClose,closeOnRouteChange,onKeyEscape,request])
  const { t } = useI18n(dialogDefaults)
  const titleId = useId()
  const showFooter = Boolean(footer && (confirmButton || cancelButton || typeof footer === 'function'))
  function button(kind: 'confirm' | 'cancel') {
    const confirming = kind === 'confirm'
    const props = confirming ? confirmButtonProps : cancelButtonProps
    const loading = pending === kind || (confirming ? confirmButtonLoading : cancelButtonLoading) || props?.loading
    const disabled = !!pending || (confirming ? confirmButtonDisabled : cancelButtonDisabled) || props?.disabled
    return <Button variant={confirming ? 'default' : 'outline'} status={confirming ? 'primary' : undefined}
      {...props} loading={loading} disabled={disabled} mp-dialog-cover=""
      className={classes('mp-dialog__button','mp-dialog__'+kind+'-button',props && 'mp-dialog--with-button-props',props?.className)}
      onClick={(e: ReactMouseEvent<HTMLButtonElement | HTMLAnchorElement>) => {
        if (props?.component === 'a') props.onClick?.(e as ReactMouseEvent<HTMLAnchorElement>)
        else props?.onClick?.(e as ReactMouseEvent<HTMLButtonElement>)
        if (!e.defaultPrevented) void request(kind,e.nativeEvent)
      }}>
      {confirming ? confirmButtonText ?? t('dialogConfirmButtonText') : cancelButtonText ?? t('dialogCancelButtonText')}
    </Button>
  }
  const body = (!unmountOnClose || visible) && <div {...layer.theme} ref={layer.setNode}
    dir={readingDirection}
    className={classes('mp--box mp-popup mp-dialog__popup',!overlay && 'mp-popup--pointer-events-none')}
    style={{...layer.theme?.style,zIndex:layer.level,display:visible ? undefined : 'none'}}>
    {overlay && <div ref={setBackdrop} role="presentation" className={classes('mp-popup__overlay',overlayClass)} style={{zIndex:layer.level-1,...overlayStyle,display:shown || backdropPhase === 'closing' ? overlayStyle?.display : 'none'}}
      onPointerDown={e => { pressed.current = e.target === e.currentTarget }} onPointerCancel={() => { pressed.current=false }}
      onClick={e => { const valid=pressed.current && e.target===e.currentTarget; pressed.current=false
        if (valid && isOpen() && isTop(e.nativeEvent)) { onClickOverlay?.(e.nativeEvent); if (overlayClosable) void request('close',e.nativeEvent) } }}/>}
    <div role="dialog" aria-modal="true" tabIndex={-1} data-modal-focus-root="" ref={setPanel} aria-busy={!!pending || undefined}
      aria-label={typeof title === 'string' ? title : undefined} aria-labelledby={typeof title !== 'string' && title != null && !hideTitle && !attrs['aria-label'] ? titleId : undefined}
      {...attrs} className={classes('mp--box mp-dialog',status && 'mp-dialog--status-'+status,simple && 'mp-dialog--simple',flush && 'mp-dialog--flush',
        alignCenter && 'mp-dialog--align-center',draggable && !fullscreen && 'mp-dialog--draggable',fullscreen && 'mp-dialog--fullscreen',dialogClass,className)}
      style={{width:fullscreen ? undefined : size(width),top:alignCenter || fullscreen ? undefined : size(top),transform:drag.transform,zIndex:layer.level,...dialogStyle,...style,display:shown || phase === 'closing' ? style?.display ?? dialogStyle?.display : 'none'}}>
      {!hideTitle && (title != null || closable) && <div onPointerDown={drag.pointerDown} className={classes('mp-dialog__title','mp-dialog__title--'+titleAlign,topDivider && 'mp-dialog__title--divider')}>
        {title != null && <div id={titleId} className="mp-dialog__title-content">{status && <Icon className="mp-dialog__title-icon" size={20}><MessageIcon name={status}/></Icon>}{title}</div>}
        {closable && <button type="button" aria-label={closeButtonAriaLabel} className="mp-dialog__close-button" onClick={e=>void request('close',e.nativeEvent)}><MessageIcon name="close"/></button>}
      </div>}
      <div className={classes('mp-dialog__message',bodyClass,bottomDivider && showFooter && 'mp-dialog__message--bottom-divider')} style={{textAlign:messageAlign,...bodyStyle}}>
        {pending && (pending==='close' || !showFooter || typeof footer==='function') && <span className="mp-pending-feedback"><Loading size="sm"/></span>}
        {children ?? message}
      </div>
      {showFooter && <div className="mp-dialog__actions">{typeof footer === 'function' ? footer({...api,close:()=>void request('close')}) :
        <>{cancelButton && button('cancel')}{confirmButton && button('confirm')}</>}</div>}
    </div>
  </div>
  return <CardAncestors.Provider value={layer.ancestry}><PopupParent.Provider value={layer.value}><ModalScrollBranches.Provider value={branches}>
    <span hidden ref={layer.setAnchor}/>{layer.host ? createPortal(body,layer.host) : layer.hydrating && popupContainer===false ? body : null}
  </ModalScrollBranches.Provider></PopupParent.Provider></CardAncestors.Provider>
});

export const DialogComponent = withPropsDefaults<DialogProps, DialogInstance>(DialogControl, dialogProps);
