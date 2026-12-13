"use client";
import { orientationProp } from "../_utils/orientation-prop";
import { fieldEditModeProp } from "../_components/field-edit-mode";
import { popupContainerProp } from "../_utils/popup-container-prop";
import { withPropsDefaults } from "../_utils/with-props-defaults";
import type { FieldEditorHandle } from "../_components/FieldEditor";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { forwardRef, useImperativeHandle, useRef, useState, type CSSProperties } from "react";
import { ChoicePresentation, splitPresentation, useChoiceModel, type ChoicePresentationProps } from "../checkbox/ChoicePresentation";
import { mergeDescription, useFieldEmptyValues, useFormField } from "../form/context";
import { positiveLength } from "../utils/size-length";
import { semanticStatuses, type SemanticStatus } from "../utils/constants";
import { SliderTrack, type SliderInstance, type SliderTrackProps } from "./SliderTrack";
import type { SliderValue } from "./model";

export type SliderOrientation = NonNullable<SliderTrackProps["orientation"]>;
export type SliderTooltipFormatter = NonNullable<SliderTrackProps["formatTooltip"]>;
export type SliderTooltipVisibility = NonNullable<SliderTrackProps["showTooltip"]>;
export type SliderModelValue = SliderValue | [] | null;
type Value = SliderModelValue;
export interface SliderProps extends Omit<SliderTrackProps, "onChange" | "value">, ChoicePresentationProps<Value> {
  value?: Value;
  onValueChange?: (value: Value) => void;
  onChange?: (value: Value) => void;
  activeColor?: string;
  trackColor?: string;
  thumbColor?: string;
  labelColor?: string;
  labelTextColor?: string;
  trackHeight?: number | string;
  thumbSize?: number | string;
}
const inheritedBoolean = { type: Boolean, default: undefined } as const;

export const sliderProps = {
  value: [Number, Array], defaultValue: { default: 0 }, step: { default: 1 }, min: { default: 0 }, max: { default: 100 },
  range: Boolean, marks: Object, orientation: orientationProp, showTicks: Boolean, showInput: Boolean, showTooltip: { type: [Boolean, String], default: true, validator: (value: unknown) => typeof value === "boolean" || value === "always" },
  disabled: inheritedBoolean, readOnly: inheritedBoolean, error: inheritedBoolean, status: { type: String, validator: (value: SemanticStatus) => semanticStatuses.includes(value) }, formatTooltip: Function, ariaLabel: [String, Array],
  activeColor: String, trackColor: String, thumbColor: String, labelColor: String, labelTextColor: String,
  trackHeight: [String, Number], thumbSize: [String, Number], readPretty: inheritedBoolean, editMode: fieldEditModeProp,
  emptyText: String, emptyValues: Array, emptyValue: { default: undefined }, clearable: Boolean,
  open: { default: undefined }, defaultOpen: Boolean, beforeCommit: Function, popupContainer: popupContainerProp,
} as const;

function trackValue(value: Value): SliderValue | null {
  return Array.isArray(value) && value.length === 0 ? null : value;
}

const SliderComponent = forwardRef<SliderInstance, SliderProps>(function Slider(props, ref) {
  const { control, presentation } = splitPresentation<Value, SliderProps>(props);
  const { value, defaultValue = 0, onValueChange, onChange, activeColor, trackColor, thumbColor, labelColor,
    labelTextColor, trackHeight, thumbSize, style, ...track } = control;
  const { current, readCurrent, publish } = useChoiceModel<Value>(value, defaultValue, next => onChange?.(next), onValueChange);
  const { settings, controlId } = useFormField(props.id);
  useFieldEmptyValues(settings, props.emptyValues);
  const disabled = track.disabled ?? settings.disabled;
  const readOnly = track.readOnly ?? settings.readOnly;
  const error = track.error ?? settings.invalid;
  const status = track.status ?? settings.status;
  const editor = useRef<FieldEditorHandle>(null);
  const thumbs = useRef<SliderInstance>(null);
  const [focusRequest, setFocusRequest] = useState<{ index: number } | null>(null);
  useLayoutEffect(() => {
    if (!focusRequest) return;
    thumbs.current?.focus(focusRequest.index);
    setFocusRequest(null);
  }, [focusRequest]);
  useImperativeHandle(ref, () => ({
    focus(index = 0) {
      if (editor.current && !editor.current.requestOpen()) return;
      if (thumbs.current) thumbs.current.focus(index);
      else if (editor.current) setFocusRequest({ index });
    },
    blur() {
      setFocusRequest(null);
      if (editor.current) editor.current.blur();
      else thumbs.current?.blur();
    },
  }), []);
  const styles = {
    "--mp-slider-active-color": activeColor,
    "--mp-slider-track-color": trackColor,
    "--mp-slider-thumb-color": thumbColor,
    "--mp-slider-tooltip-background": labelColor,
    "--mp-slider-tooltip-color": labelTextColor,
    "--mp-slider-track-height": positiveLength(trackHeight, "") || undefined,
    "--mp-slider-thumb-size": positiveLength(thumbSize, "") || undefined,
    ...style,
  } as CSSProperties;
  const targetedLabel = settings.labelTarget === controlId ? settings.labelId : undefined;
  const singleLabel = track.ariaLabel == null && track["aria-label"] == null ? targetedLabel : undefined;
  const options = { ...track, style: styles, id: controlId, disabled, readOnly, error, status,
    "aria-labelledby": track["aria-labelledby"] ?? (track.range && track.role == null ? targetedLabel : undefined),
    "aria-describedby": mergeDescription(track["aria-describedby"], settings.descriptionId),
  };
  if (!(presentation.readPretty ?? settings.readPretty) && (presentation.editMode ?? settings.editMode ?? "direct") === "direct") {
    return <SliderTrack {...options} singleLabel={singleLabel} ref={thumbs} value={trackValue(current)}
      readValue={() => trackValue(readCurrent())} onChange={next => { publish(next); settings.notify?.("change"); }}
      onFocus={event => { track.onFocus?.(event); if (event.nativeEvent.composedPath().includes(event.currentTarget)) settings.notify?.("focus"); }}
      onBlur={event => { track.onBlur?.(event); if (event.nativeEvent.composedPath().includes(event.currentTarget)) settings.notify?.("blur"); }}/>;
  }
  return <ChoicePresentation editorRef={editor} presentation={{ ...presentation, renderRead: presentation.renderRead
    ? (next => presentation.renderRead!(next, Array.isArray(next) ? next.join(", ") : String(next ?? ""))) : undefined }}
    value={current} publish={publish} clearFallback={Array.isArray(current) ? [] : defaultValue} id={controlId} blocked={Boolean(disabled || readOnly)}
    attrs={{...options, "aria-label": typeof track.ariaLabel === "string" ? track.ariaLabel : track["aria-label"]}}
    resetControlOnClose
    renderControl={(draft, update, pending, readDraft, canInteract) => (
      <SliderTrack {...options} status={track.status} error={track.error} singleLabel={singleLabel} ref={thumbs} value={trackValue(draft)}
        readValue={() => trackValue(readDraft())} canInteract={canInteract} onChange={update} disabled={disabled || pending} />
    )}/>;
});

export const Slider = withPropsDefaults<SliderProps, SliderInstance>(
  SliderComponent, sliderProps,
);
