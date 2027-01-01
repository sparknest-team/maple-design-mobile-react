import { getTimeCommitValue, type TimeCommitRules } from "../time/time-commit";
import { formatTimeValue, getFormattedTimeChoices, sameTimeValue, type TimeValue } from "../time/time-value";

export type TimeRangeModelValue = (TimeValue | undefined)[] | null | undefined;

export function sameRange(left: TimeRangeModelValue, right: TimeRangeModelValue) {
  return left === right || Boolean(left && right && left.length === right.length && Array.from(left).every((v,i) =>
    sameTimeValue(v,right[i])));
}

export function initialRange(value: TimeRangeModelValue, rules: TimeCommitRules) {
  if (value && value.length > 2) return undefined;
  const empty = (v?: TimeValue | null) => v == null || v === "";
  if (value?.length === 2 && !empty(value[0]) && !empty(value[1])) return value;
  const filled = [0,1].map(i => empty(value?.[i]) ? getFormattedTimeChoices(value?.[1-i],rules).value : formatTimeValue(value?.[i],rules));
  return Array.isArray(getTimeCommitValue(filled,rules,true)) ? filled : undefined;
}
