import type { MenuOptionData } from "@maple-design/ui-react/menu";

const actionOptions: MenuOptionData[] = [
  { label: "编辑", value: "edit" },
  { label: "复制", value: "copy" },
  { type: "divider" },
  { label: "删除", value: "delete" },
];

export default function MenuDemo() {
  return (
    <MpMenu options={actionOptions}>
      <MpButton
        variant="tonal"
        elevation={false}
        aria-label="更多操作"
        icon={
          <MpIcon>
            <MIconMore />
          </MpIcon>
        }
      />
    </MpMenu>
  );
}
