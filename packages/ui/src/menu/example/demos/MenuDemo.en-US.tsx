import type { MenuOptionData } from "@maple-design/ui-react/menu";

const actionOptions: MenuOptionData[] = [
  { label: "Edit", value: "edit" },
  { label: "Copy", value: "copy" },
  { type: "divider" },
  { label: "Remove", value: "delete" },
];

export default function MenuDemo() {
  return (
    <MpMenu options={actionOptions}>
      <MpButton
        variant="tonal"
        elevation={false}
        aria-label="More actions"
        icon={
          <MpIcon>
            <MIconMore />
          </MpIcon>
        }
      />
    </MpMenu>
  );
}
