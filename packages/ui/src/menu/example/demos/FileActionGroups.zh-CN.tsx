import type { MenuOptionData } from "@maple-design/ui-react/menu";

const groupOptions: MenuOptionData[] = [
  {
    type: "group",
    label: "文件操作",
    children: [
      { label: "新建", value: "new" },
      { label: "打开", value: "open" },
    ],
  },
  {
    type: "group",
    label: "编辑操作",
    children: [
      { label: "复制", value: "copy" },
      { label: "粘贴", value: "paste" },
    ],
  },
];

const submenuOptions: MenuOptionData[] = [
  { label: "首页", value: "home" },
  {
    label: "产品",
    children: [
      { label: "产品概览", value: "overview" },
      {
        label: "解决方案",
        children: [
          { label: "企业版", value: "enterprise" },
          { label: "团队版", value: "team" },
        ],
      },
    ],
  },
  { label: "关于我们", value: "about" },
];

const inlineIcon = (text: string) => <span aria-hidden="true">{text}</span>;

const contentOptions: MenuOptionData[] = [
  { label: "编辑", value: "edit", icon: inlineIcon("✎"), extra: "⌘ E" },
  {
    label: ({ active }) => <strong>{active ? "已选中复制" : "复制"}</strong>,
    value: "copy",
    icon: inlineIcon("⧉"),
    extra: "⌘ C",
  },
  { label: "删除", value: "delete", icon: inlineIcon("⌫"), extra: "⌫", disabled: true },
];

export default function FileActionGroups() {
  return (
    <div style={{ display: "grid", gap: 24, minWidth: 0, maxWidth: "100%" }}>
      <section data-comparison-scene="group" style={{ minWidth: 0, maxWidth: "100%" }}>
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>选项分组</h4>
        <MpMenu options={groupOptions}>
          <MpButton>选项分组</MpButton>
        </MpMenu>
      </section>

      <section data-comparison-scene="submenu" style={{ minWidth: 0, maxWidth: "100%" }}>
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>多级菜单</h4>
        <MpMenu options={submenuOptions}>
          <MpButton>多级菜单</MpButton>
        </MpMenu>
      </section>

      <section data-comparison-scene="option-content" style={{ minWidth: 0, maxWidth: "100%" }}>
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>自定义选项内容</h4>
        <MpMenu options={contentOptions}>
          <MpButton>自定义选项内容</MpButton>
        </MpMenu>
      </section>
    </div>
  );
}
