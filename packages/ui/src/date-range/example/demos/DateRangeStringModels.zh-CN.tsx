import { useState } from "react";
import { zhCN } from "@maple-design/ui-react/locale";

const monthDayFields = ["month", "day"] as const;

export default function DateRangeStringModels() {
  const [date, setDate] = useState<string | undefined>(JSON.stringify("2026-09-10"));
  const [month, setMonth] = useState<string | undefined>(JSON.stringify("2026-09"));
  const [fullDate, setFullDate] = useState<string | undefined>(JSON.stringify("2024-02-28"));
  const [fullRange, setFullRange] = useState<string | undefined>(JSON.stringify(["2024-02-28", "2024-03-01"]));
  const [monthDayRange, setMonthDayRange] = useState<string | undefined>(JSON.stringify(["09-10", "10-10"]));

  return (
    <MpLocaleProvider locale="zh-CN" messages={{ "zh-CN": zhCN }}>
      <MpSpace direction="column">
        <MpDate aria-label="日期字符串" editMode="direct" defaultValue="2026-09-10"
          format="YYYY-MM-DD" valueFormat="YYYY-MM-DD" onValueChange={value => setDate(JSON.stringify(value))} />
        <output aria-label="已保存日期">{date}</output>
        <MpDate aria-label="月份字符串" editMode="direct" type="month" defaultValue="2026-09"
          format="YYYY-MM" valueFormat="YYYY-MM" onValueChange={value => setMonth(JSON.stringify(value))} />
        <output aria-label="已保存月份">{month}</output>
        <MpDate aria-label="隐藏年份的完整日期" editMode="popup" interactiveMode="picker" dateFields={monthDayFields}
          defaultValue="2024-02-28" format="MM-DD" valueFormat="YYYY-MM-DD"
          onValueChange={value => setFullDate(JSON.stringify(value))} />
        <output aria-label="已保存完整日期">{fullDate}</output>
        <MpDateRange aria-label="隐藏年份的完整日期范围" editMode="popup" interactiveMode="picker" rangeGrouping="endpoint"
          dateFields={monthDayFields} defaultValue={["2024-02-28", "2024-03-01"]} format="MM-DD" valueFormat="YYYY-MM-DD"
          onValueChange={value => setFullRange(JSON.stringify(value))} />
        <output aria-label="已保存完整日期范围">{fullRange}</output>
        <MpDateRange aria-label="月日范围" editMode="direct" placeholder={["开始月日", "结束月日"]}
          defaultValue={["09-10", "10-10"]} format="MM/DD" valueFormat="MM-DD"
          onValueChange={value => setMonthDayRange(JSON.stringify(value))} />
        <output aria-label="已保存月日范围">{monthDayRange}</output>
      </MpSpace>
    </MpLocaleProvider>
  );
}
