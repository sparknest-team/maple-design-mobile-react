import { eventOriginatesWithin } from "../_utils/event-origin";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { useCallback, useRef, type KeyboardEvent, type KeyboardEventHandler, type ReactNode, type SyntheticEvent } from "react";
import { VirtualList, type ListVirtualListProps, type ListExpose } from "../list/VirtualList";
import { Scrollbar, type ListScrollbarProps, type ScrollbarInstance } from "../_components/selection-scrollbar/Scrollbar";
import type { OptionEntry } from "./options";
import { useI18n } from "../locale-provider/LocaleProvider";
import { useOptionRows, type OptionListProps } from "./OptionList";

export interface SelectMenuProps {
  scrollbar?:boolean | ListScrollbarProps;
  virtualListProps?: ListVirtualListProps<OptionEntry>;
  header?: ReactNode;
  footer?: ReactNode;
  renderEmpty?: () => ReactNode;
  showHeaderOnEmpty?: boolean;
  showFooterOnEmpty?: boolean;
  onDropdownScroll?: (event: Event) => void;
  onDropdownReachBottom?: (event: Event) => void;
}

interface MenuProps extends OptionListProps {
  presentation: SelectMenuProps;
  active?: boolean;
  busy: boolean;
  scrollActive:boolean;
  viewportRef:(node:HTMLDivElement | null)=>void;
  onInteract(): void;
  tabIndex?: number;
  onKeyDown?: KeyboardEventHandler<HTMLDivElement>;
}

export function SelectMenu({presentation, active = true, busy, viewportRef, onInteract, tabIndex, onKeyDown, scrollActive, ...list}: MenuProps) {
  const {t} = useI18n();
  const empty = !list.entries.length;
  const virtual = presentation.virtualListProps;
  const controller = useRef<ListExpose>(null);
  function containsKey(entry:OptionEntry):boolean {
    return "options" in entry ? entry.options.some(containsKey) : entry.key === list.activeKey;
  }
  const activeIndex = virtual && list.activeKey ? list.entries.findIndex(containsKey) : -1;
  useLayoutEffect(() => {
    if (active && !busy && scrollActive && activeIndex >= 0) controller.current?.scrollIntoView({index:activeIndex,align:"auto"});
  },[active,busy,activeIndex,scrollActive,list.activeKey,virtual]);
  const rows = useOptionRows(list);
  const itemKey = useCallback((entry:OptionEntry) => rows.ids.get(entry)!,[rows.ids]);
  const scrollRef=useCallback((instance:ScrollbarInstance | null)=>viewportRef(instance?.containerRef ?? null),[viewportRef]);
  function interact(event: SyntheticEvent<HTMLDivElement>) {
    if (eventOriginatesWithin(event)) onInteract();
  }
  const interactions = {
    tabIndex,
    onKeyDown: onKeyDown && ((event: KeyboardEvent<HTMLDivElement>) => {
      if (eventOriginatesWithin(event)) onKeyDown(event);
    }),
    onWheel: interact,
    onTouchStart: interact,
    onPointerDown: interact,
  };
  function scroll(event:Event) {
    if (!active) return;
    const {scrollTop,scrollHeight,clientHeight}=event.target as HTMLElement;
    if (scrollHeight-scrollTop-clientHeight<=0) presentation.onDropdownReachBottom?.(event);
    presentation.onDropdownScroll?.(event);
  }
  function ordinaryList() {
    const content=<ul role="listbox" id={list.id} className="mp-select-dropdown-list" aria-multiselectable={list.multiple}>
      {list.entries.map(rows.render)}
    </ul>;
    const attrs={className:"mp-select-dropdown-list-wrapper",...interactions,style:empty ? {display:"none"} : undefined};
    const scrollbarOptions=typeof presentation.scrollbar==="object" ? presentation.scrollbar : undefined;
    return presentation.scrollbar===false
      ? <div {...attrs} ref={viewportRef} onScroll={event=>scroll(event.nativeEvent)}>{content}</div>
      : <Scrollbar {...scrollbarOptions} {...attrs} hide={!active || scrollbarOptions?.hide} outerStyle={empty ? {...scrollbarOptions?.outerStyle,display:"none"} : scrollbarOptions?.outerStyle}
          ref={scrollRef} onScroll={scroll}>{content}</Scrollbar>;
  }
  return <>
    {presentation.header != null && (!empty || presentation.showHeaderOnEmpty) &&
      <div className="mp-select-dropdown-header">{presentation.header}</div>}
    {busy ? <div className="mp-select-dropdown-loading" role="status">{t("loading")}</div> : <>
      {virtual && !empty ? <div ref={viewportRef} id={list.id} role="listbox" aria-multiselectable={list.multiple}
        {...interactions}>
        <VirtualList ref={controller} data={list.entries} options={{...virtual,itemKey:virtual.itemKey ?? itemKey}} contentRole="presentation"
          renderItem={({item}) => rows.render(item)} onScroll={event => {
            if (!active) return;
            const target = event.target as HTMLElement;
            const bottom = Math.floor(target.scrollHeight - target.scrollTop - target.clientHeight);
            presentation.onDropdownScroll?.(event);
            if (target.isConnected && bottom <= 0) presentation.onDropdownReachBottom?.(event);
          }}/>
      </div> : ordinaryList()}
      {empty && <div className="mp-select-dropdown-empty">{presentation.renderEmpty ? presentation.renderEmpty() : t("emptyDescription")}</div>}
    </>}
    {presentation.footer != null && (!empty || presentation.showFooterOnEmpty) &&
      <div className="mp-select-dropdown-footer">{presentation.footer}</div>}
  </>;
}
