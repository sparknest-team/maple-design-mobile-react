import { useState } from "react";

export default function AddressCell() {
  const [open, setOpen] = useState(false);
  const [pinned, setPinned] = useState(false);
  const [spaceOnly, setSpaceOnly] = useState(false);
  return (
    <div>
      <MpCheckbox
        checked={spaceOnly}
        onValueChange={(next) => setSpaceOnly(next === true)}
      >
        键盘操作仅使用空格
      </MpCheckbox>
      <MpCell
        title="配送地址"
        description="北门入口"
        clickable
        ripple
        border
        borderOffset={16}
        actionAriaLabel="查看配送地址"
        onKeyDown={(event) => {
          if (spaceOnly && event.key === "Enter") event.preventDefault();
        }}
        onClick={() => setOpen((value) => !value)}
        extra={
          <MpButton
            size="sm"
            status={pinned ? "primary" : "default"}
            variant={pinned ? "tonal" : "outline"}
            aria-pressed={pinned}
            onKeyDown={(event) => event.stopPropagation()}
            onClick={(event) => {
              event.stopPropagation();
              setPinned((value) => !value);
            }}
          >
            固定地址
          </MpButton>
        }
      />
      <MpCell title="预约配送" description="工作日 9:00–18:00" />
      {open && <p>请从北门入口配送。</p>}
    </div>
  );
}
