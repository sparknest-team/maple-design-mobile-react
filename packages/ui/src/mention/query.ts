import { getLastMeasureIndex, isValidSearch } from "./utils";
import { replaceMentionRange, type MentionSpan } from "./token-edit";
import { serializeMentionParts, type MentionPart, type MentionTokenValue } from "./token-codec";

export interface MentionQuery {
  start: number;
  end: number;
  prefix: string;
  text: string;
}

export function findMentionQuery(display: string, caret: number, prefix: string | string[], split: string,
  minimum: number, spans: readonly MentionSpan[] = []): MentionQuery | undefined {
  const before = display.slice(0, caret);
  const last = getLastMeasureIndex(before, prefix);
  if (last.location < 0 || spans.some(span => span.part.type === "mention" &&
    span.start <= last.location && last.location < span.end)) return;
  const text = before.slice(last.location + last.prefix.length);
  if (text.length < minimum || !isValidSearch(text, split)) return;
  return { start: last.location, end: before.length, prefix: last.prefix, text };
}

export function insertPlainMention(display: string, query: MentionQuery, value: string, split: string) {
  const before = display.slice(0,query.start), after = display.slice(query.end);
  const lead = before && !before.endsWith(split) && !before.endsWith("\n") ? split : "";
  const trailing = !after || (!after.startsWith(split) && !after.startsWith("\n")) ? split : "";
  const head = before + lead + query.prefix + value;
  return { model: head + trailing + after, caret: head.length + (trailing || (after.startsWith(split) ? split : "")).length };
}

export function insertAtomicMention(spans: readonly MentionSpan[], query: MentionQuery, value: MentionTokenValue, label: string) {
  const display = spans.map(span => span.text).join("");
  const following = display.slice(query.end, query.end + 1);
  const addSpace = !following || !/\s/.test(following);
  const parts: MentionPart[] = [{ type:"mention", value, ...(query.prefix === "@" ? {} : {prefix:query.prefix}) }];
  if (addSpace) parts.push({type:"text",text:" "});
  const edit = replaceMentionRange(spans,query.start,query.end,parts);
  return { model:serializeMentionParts(edit.parts), caret:edit.start + query.prefix.length + label.length +
    (addSpace || following === " " ? 1 : 0) };
}
