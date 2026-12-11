import { readFileSync } from "node:fs";
import { expect, it } from "vitest";
import { autoCompleteProps, type AutoCompleteEmits, type AutoCompleteSlots, type AutoCompleteExpose } from "..";

const events = {onInput:true,onValueChange:true,onChange:true,onSearch:true,onSelect:true,onCommit:true,onClear:true,onLoadError:true,
  onKeyDown:true,onBlur:true,onFocus:true,onOpenChange:true,onDropdownScroll:true,onDropdownReachBottom:true} satisfies Record<keyof AutoCompleteEmits,boolean>;
const slots = {renderOption:true,renderEmpty:true,footer:true,prefix:true,suffix:true,renderClearIcon:true,renderRead:true} satisfies Record<keyof AutoCompleteSlots,boolean>;
const methods = {focus:true,blur:true,refresh:true} satisfies Record<keyof AutoCompleteExpose,boolean>;

it.each(["zh-CN.md","en-US.md"])("documents the published field contract in %s", filename => {
  const text=readFileSync("packages/ui/src/auto-complete/docs/"+filename,"utf8");
  for (const key of [...Object.keys(autoCompleteProps),...Object.keys(events),...Object.keys(slots),...Object.keys(methods)])
    expect(text).toContain(key);
});
