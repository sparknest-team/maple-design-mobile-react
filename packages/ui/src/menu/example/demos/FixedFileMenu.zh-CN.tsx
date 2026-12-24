import { useState } from "react";
import type { MenuOptionData, MenuStrategy } from "@maple-design/ui-react/menu";

const options: MenuOptionData[] = [
  {
    label: "操作",
    children: [
      {
        label: "导出",
        children: [
          { label: "CSV", value: "csv" },
          { label: "JSON", value: "json" },
        ],
      },
      { label: "复制", value: "copy" },
    ],
  },
];

export default function FixedFileMenu() {
  const [strategy, setStrategy] = useState<MenuStrategy>("fixed");

  return (
    <MpSpace direction="column">
      <MpButton onClick={() => setStrategy(current => (current === "fixed" ? "absolute" : "fixed"))}>
        切换定位：{strategy}
      </MpButton>
      <MpMenu
        strategy={strategy}
        options={options}
        submenuTrigger="click"
        footer={
          <MpButton
            variant="text"
            onClick={event => {
              event.stopPropagation();
              setStrategy(current => (current === "fixed" ? "absolute" : "fixed"));
            }}
          >
            展开时切换：{strategy}
          </MpButton>
        }
      >
        <MpButton>打开三级菜单</MpButton>
      </MpMenu>
      <small>所有层级继承同一定位策略；挂载容器仍由 popupContainer 单独控制。</small>
    </MpSpace>
  );
}
