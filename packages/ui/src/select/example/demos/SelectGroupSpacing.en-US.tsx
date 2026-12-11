import type { SelectOption } from "@maple-design/ui-react/select";

const options = [
  {
    isGroup: true,
    label: "North China",
    options: [
      { value: "beijing", label: "Beijing" },
      { value: "tianjin", label: "Tianjin" },
    ],
  },
  {
    isGroup: true,
    label: "East China",
    options: [
      { value: "shanghai", label: "Shanghai" },
      { value: "hangzhou", label: "Hangzhou" },
    ],
  },
] satisfies readonly SelectOption[];

export default function SelectGroupSpacing() {
  return <MpSelect aria-label="Grouped suggestions" placeholder="Grouped suggestions" options={options} style={{ width: 280 }} />;
}
