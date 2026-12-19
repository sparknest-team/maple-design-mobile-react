import { useLayoutEffect } from "../_utils/use-layout-effect";
import { notifyService } from "../_utils/notify-service";
import { useRef, useState } from "react";
import type { ReactNode } from "react";
import type { InputTagFieldNames, InputTagOption, InputTagData, TagValue } from "./SelectedTags";

export type TagOptionsLoader = (query: string, context: {signal: AbortSignal}) => readonly InputTagOption[] | Promise<readonly InputTagOption[]>;
export interface TagCandidate {
  raw: InputTagData; value: TagValue; key: string; label: string; disabled: boolean; index: number; tagProps?: InputTagData["tagProps"]; render?: () => ReactNode; origin: "options";
}
export interface PositionedCandidate extends TagCandidate { position: number }
export type CandidateNode = {path: string; option: PositionedCandidate} | {path: string; label: string; children: CandidateNode[]};
export function tagCandidates(options: readonly InputTagOption[], fields: InputTagFieldNames = {}, filter = "") {
  const candidates: PositionedCandidate[] = [];
  const sourceIndices = new Map<TagValue,number>();
  const query = filter.toLowerCase();
  function visit(items: readonly InputTagOption[], parent: string): CandidateNode[] {
    const nodes: CandidateNode[] = [];
    for (const [position,option] of items.entries()) {
      const path = parent+"-"+position;
      if (typeof option === "object" && option.isGroup === true && Array.isArray(option.options)) {
        const children = visit(option.options,path);
        if (children.length) nodes.push({path,label:String(option.label ?? ""),children});
        continue;
      }
      const primitive = typeof option !== "object";
      const raw = primitive ? {value:option,label:String(option),disabled:false} : option as InputTagData;
      const value = primitive ? option : raw[fields.value ?? "value"];
      if (typeof value !== "number" && typeof value !== "string") continue;
      const label = String(raw[fields.label ?? "label"] ?? value);
      const index = sourceIndices.get(value) ?? sourceIndices.size;
      sourceIndices.set(value,index);
      if (query && !label.toLowerCase().includes(query)) continue;
      const candidate: PositionedCandidate = {raw,value,label,key:"option:"+JSON.stringify([typeof value,value]),
        index,position:candidates.length,tagProps:raw[fields.tagProps ?? "tagProps"] as InputTagData["tagProps"],
        render:typeof raw.render === "function" ? raw.render as () => ReactNode : undefined,
        disabled:Boolean(raw[fields.disabled ?? "disabled"]),origin:"options"};
      candidates.push(candidate);
      nodes.push({path,option:candidate});
    }
    return nodes;
  }
  const groups = visit(options,"group");
  return {candidates,groups};
}
const empty: readonly InputTagOption[] = [];
export function useTagSearch(source: readonly InputTagOption[] | TagOptionsLoader | undefined,
  query: string, visible: boolean, threshold: number, delay: number, canSearch: () => boolean, onError?: (error: unknown) => void) {
  const loader = typeof source === "function" ? source : undefined;
  const [request,setRequest] = useState({loader,query,visible,threshold,delay});
  if (request.loader !== loader || request.query !== query || request.visible !== visible || request.threshold !== threshold) {
    setRequest({loader,query,visible,threshold,delay});
  }
  const [result,setResult] = useState<{request:typeof request; options:readonly InputTagOption[]; failed:boolean}>();
  const searchAllowed = useRef(canSearch);
  useLayoutEffect(() => { searchAllowed.current = canSearch; });
  const errorHandler = useRef(onError);
  useLayoutEffect(() => { errorHandler.current = onError; },[onError]);
  useLayoutEffect(() => {
    const {loader,query,visible,delay} = request;
    if (!visible || !loader) return;
    const controller = new AbortController();
    let pending = true;
    const isCurrent = () => !controller.signal.aborted && searchAllowed.current();
    const run = async () => {
      if (!isCurrent()) return;
      try {
        const data = await loader(query,{signal:controller.signal});
        pending = false;
        if (!Array.isArray(data)) throw new TypeError("Candidate loader must return an array");
        if (isCurrent()) setResult({request,options:data,failed:false});
      } catch (error) {
        pending = false;
        if (!isCurrent()) return;
        setResult({request,options:empty,failed:true});
        notifyService(globalThis.document,errorHandler.current,error);
      }
    };
    const timer = delay > 0 ? setTimeout(run,delay) : undefined;
    if (timer === undefined) void run();
    return () => { clearTimeout(timer); if (pending) controller.abort(); };
  },[request]);
  const settled = result?.request === request;
  return {
    options: typeof source === "function" ? settled ? result.options : empty : source ?? empty,
    loading: Boolean(loader && visible && !settled),
    failed: Boolean(loader && settled && result.failed),
  };
}
