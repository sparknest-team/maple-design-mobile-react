import type { SelectOption } from "@maple-design/ui-react/select";

const options = [
  {
    isGroup: true,
    label: "华北",
    options: [
      { value: "beijing", label: "北京" },
      { value: "tianjin", label: "天津" },
    ],
  },
  {
    isGroup: true,
    label: "华东",
    options: [
      { value: "shanghai", label: "上海" },
      { value: "hangzhou", label: "杭州" },
    ],
  },
] satisfies readonly SelectOption[];

export default function SelectGroupSpacing() {
  return <MpSelect aria-label="分组候选" placeholder="分组候选" options={options} style={{ width: 280 }} />;
}
