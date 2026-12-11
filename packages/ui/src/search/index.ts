import type { SearchProps } from "./Search";
export { Search, Search as default, Search as _SearchComponent } from "./Search";
export type { SearchProps, SearchInstance, SearchEditMode, SearchShape, SearchActionType } from "./Search";
export type { SearchField, SearchResult } from "./useSearchControl";
export { searchProps } from "./props";

export type { SearchInstance as SearchExpose } from "./Search";
export type SearchEmits = Pick<SearchProps,
  "onValueChange" | "onFieldChange" | "onModelChange" | "onInput" | "onChange" | "onCommit" |
  "onClear" | "onSearch" | "onCancel" | "onFocus" | "onBlur"
>;
export type SearchSlots = Pick<SearchProps,
  "prefix" | "suffix" | "renderClearIcon" | "renderRead" | "renderLabel" | "action" | "buttonContent" | "buttonIcon"
>;
