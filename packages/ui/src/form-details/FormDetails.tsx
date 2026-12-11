"use client";
import { transitionCompletion, transitionDuration } from "../_utils/motion-duration";
import { inertAttribute } from "../_utils/inert";
import { withPropsDefaults } from "../_utils/with-props-defaults";
import { formDetailsProps } from "./props";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { forwardRef, useImperativeHandle, useRef, useState, type HTMLAttributes, type ReactNode } from "react";

function useLeaving(content: ReactNode, visible: boolean) {
  const ref = useRef<HTMLDivElement>(null);
  const [snapshot, setSnapshot] = useState({mounted: visible, content});
  if (visible && (!snapshot.mounted || snapshot.content !== content)) {
    setSnapshot({mounted:true, content});
  }
  const retained = snapshot.mounted;
  useLayoutEffect(() => {
    if (visible || !retained) return;
    const node = ref.current;
    if (!node) return;
    const remove = () => setSnapshot({mounted:false, content:null});
    const view = node.ownerDocument.defaultView;
    if (!view) { remove(); return; }
    const motion = transitionCompletion(view.getComputedStyle(node));
    if (!motion.duration) { remove(); return; }
    const onEnd = (event: TransitionEvent) => {
      if (event.target === node && !event.pseudoElement && motion.endsWithTransition(event.propertyName)) remove();
    };
    const onCancel = (event: TransitionEvent) => {
      if (event.target === node && !event.pseudoElement && !transitionDuration(view.getComputedStyle(node))) remove();
    };
    node.addEventListener("transitionend", onEnd);
    node.addEventListener("transitioncancel", onCancel);
    const timer = view.setTimeout(remove, motion.duration);
    return () => {
      view.clearTimeout(timer);
      node.removeEventListener("transitionend", onEnd);
      node.removeEventListener("transitioncancel", onCancel);
    };
  }, [visible, retained]);
  return {ref, mounted: visible || retained, content: visible ? content : snapshot.content};
}

export interface FormDetailsProps extends HTMLAttributes<HTMLDivElement> {
  errorMessage?: string;
  extraMessage?: ReactNode;
}
export type FormDetailsInstance = HTMLDivElement;

export const FieldDetails = forwardRef<HTMLDivElement, FormDetailsProps & {errorId?: string}>(function FieldDetails({
  errorId, errorMessage, extraMessage, children, className, ...attrs
}, forwardedRef) {
  const extra = children ?? extraMessage;
  const hasExtra = extra !== undefined && extra !== null && extra !== "" && typeof extra !== "boolean";
  const hasError = !!errorMessage;
  const visible = hasError || hasExtra;
  const root = useLeaving(null, visible);
  const error = useLeaving(errorMessage, hasError);
  const detail = useLeaving(extra, hasExtra);
  useImperativeHandle<HTMLDivElement | null, HTMLDivElement | null>(forwardedRef, () => root.mounted ? root.ref.current : null, [root.mounted, root.ref]);
  if (!root.mounted) return null;
  return <div {...attrs} {...(!visible ? inertAttribute : {})} ref={root.ref} aria-hidden={visible ? attrs["aria-hidden"] : true}
    className={["mp-form-details", !visible && "mp-form-details-leave-active mp-form-details-leave-to", className].filter(Boolean).join(" ")}>
    <div className="mp-form-details__error-message">
      {error.mounted && <div ref={error.ref} id={hasError ? errorId : undefined} role="alert" aria-hidden={!hasError || undefined}
        className={hasError ? undefined : "mp-form-details__message-leave-active mp-form-details__message-leave-to"}>{error.content}</div>}
    </div>
    <div className="mp-form-details__extra-message">
      {detail.mounted && <div {...(!hasExtra ? inertAttribute : {})} ref={detail.ref} aria-hidden={!hasExtra || undefined}
        className={hasExtra ? undefined : "mp-form-details__message-leave-active mp-form-details__message-leave-to"}>{detail.content}</div>}
    </div>
  </div>;
});

const FormDetailsControl = forwardRef<HTMLDivElement, FormDetailsProps>(function FormDetails(props, ref) {
  return <FieldDetails {...props} ref={ref} />;
});

export const FormDetails = withPropsDefaults<FormDetailsProps, FormDetailsInstance>(FormDetailsControl, formDetailsProps);
