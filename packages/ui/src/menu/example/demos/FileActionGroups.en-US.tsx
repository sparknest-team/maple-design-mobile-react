import type { MenuOptionData } from "@maple-design/ui-react/menu";

const groupOptions: MenuOptionData[] = [
  {
    type: "group",
    label: "File actions",
    children: [
      { label: "Create", value: "new" },
      { label: "Open", value: "open" },
    ],
  },
  {
    type: "group",
    label: "Edit actions",
    children: [
      { label: "Copy", value: "copy" },
      { label: "Paste", value: "paste" },
    ],
  },
];

const submenuOptions: MenuOptionData[] = [
  { label: "Home", value: "home" },
  {
    label: "Product",
    children: [
      { label: "Product overview", value: "overview" },
      {
        label: "Solutions",
        children: [
          { label: "Enterprise", value: "enterprise" },
          { label: "Team plan", value: "team" },
        ],
      },
    ],
  },
  { label: "About us", value: "about" },
];

const inlineIcon = (text: string) => <span aria-hidden="true">{text}</span>;

const contentOptions: MenuOptionData[] = [
  { label: "Edit", value: "edit", icon: inlineIcon("✎"), extra: "⌘ E" },
  {
    label: ({ active }) => <strong>{active ? "Selected Copy" : "Copy"}</strong>,
    value: "copy",
    icon: inlineIcon("⧉"),
    extra: "⌘ C",
  },
  { label: "Remove", value: "delete", icon: inlineIcon("⌫"), extra: "⌫", disabled: true },
];

export default function FileActionGroups() {
  return (
    <div style={{ display: "grid", gap: 24, minWidth: 0, maxWidth: "100%" }}>
      <section data-comparison-scene="group" style={{ minWidth: 0, maxWidth: "100%" }}>
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>Option Group</h4>
        <MpMenu options={groupOptions}>
          <MpButton>group</MpButton>
        </MpMenu>
      </section>

      <section data-comparison-scene="submenu" style={{ minWidth: 0, maxWidth: "100%" }}>
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>Submenu</h4>
        <MpMenu options={submenuOptions}>
          <MpButton>submenu</MpButton>
        </MpMenu>
      </section>

      <section data-comparison-scene="option-content" style={{ minWidth: 0, maxWidth: "100%" }}>
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>Custom Option Content</h4>
        <MpMenu options={contentOptions}>
          <MpButton>option content</MpButton>
        </MpMenu>
      </section>
    </div>
  );
}
