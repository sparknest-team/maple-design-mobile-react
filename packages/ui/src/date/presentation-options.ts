import type { TriggerProps } from "../trigger";
import type { DatePickerProps, DateRangePickerProps } from "./DatePicker";

const fieldOwned = [
  'value',
  'modelValue',
  'defaultValue',
  'emptyValue',
  'open',
  'visible',
  'popupVisible',
  'defaultOpen',
  'defaultVisible',
  'defaultPopupVisible',
  'disabled',
  'readonly',
  'readOnly',
  'type',
  'mode',
  'presentation',
  'panelType',
  'interactiveMode',
  'editMode',
  'format',
  'valueFormat',
  'timeZone',
  'showTime',
  'dateFields',
  'timeFields',
  'min',
  'max',
  'disabledDate',
  'disabledTime',
  'multiple',
  'range',
  'rangeGrouping',
  'dateRangePickerProps',
  'disableConfirm',
  'showConfirmBtn',
] as const
const internalPanelKeys = [
  'children', 'rootAttrs', 'panelRef', 'rangeField', 'rangePanel',
  'hosted', 'canInteract', 'initialEndpoint', 'timeOnly',
] as const
const rangePanelOptions = ['datePickerProps', 'exchangeTime'] as const
const reserved = new Set<string>([...fieldOwned, ...internalPanelKeys, ...rangePanelOptions])
const presentationKey = (key: string) => key.replace(/-([a-z])/g, (_, letter: string) => letter.toUpperCase());
type FieldOwned = typeof fieldOwned[number] | `on${string}`;
type ReservedPanelKey = FieldOwned | typeof internalPanelKeys[number];
type ReservedSinglePanelKey = ReservedPanelKey | typeof rangePanelOptions[number];

export type DatePickerOptions = Omit<DatePickerProps, ReservedSinglePanelKey>
  & Partial<Record<ReservedSinglePanelKey, never>>;
export type DateRangePickerOptions = Omit<DateRangePickerProps, ReservedPanelKey>
  & Partial<Record<ReservedPanelKey, never>>;

/** Nested objects configure presentation, never the field's model, rules or event owner. */
export function datePresentationOptions(options?: object) {
  return Object.fromEntries(
    Object.entries(options ?? {}).filter(([key]) => {
      const name = presentationKey(key)
      return !reserved.has(name) && !/^on[A-Z]|^onUpdate:/.test(name)
    }),
  )
}

const popupOwned = [
  "trigger", "reference", "renderReference", "content", "closeOnClickReference",
  "preventFocus", "popupOffset", "unmountOnClose", "readUncontrolledOpen", "getReferenceSemantics", "fitPopupHeight",
] as const;
const popupReserved = new Set<string>(popupOwned);
type PopupOwned = ReservedSinglePanelKey | typeof popupOwned[number];

export type DatePopupOptions = Omit<TriggerProps, PopupOwned> & Partial<Record<PopupOwned, never>>;

export function datePopupPresentationOptions(options?: TriggerProps): DatePopupOptions {
  return Object.fromEntries(Object.entries(datePresentationOptions(options)).filter(([key]) =>
    !popupReserved.has(presentationKey(key)),
  ));
}
