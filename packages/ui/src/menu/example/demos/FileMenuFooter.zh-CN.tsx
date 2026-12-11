import { useRef, useState } from "react";
import type { MenuInstance } from "@maple-design/ui-react/menu";

const actions = [
  { value: "copy", label: "复制链接" },
  { value: "archive", label: "归档" },
];

export default function FileMenuFooter() {
  const menu = useRef<MenuInstance>(null);
  const saved = useRef<MenuInstance | null>(null);
  const [open, setOpen] = useState<boolean | null>(null);
  const readStatus = () => setOpen(saved.current?.computedOpen ?? null);
  return (
    <div>
      <button type="button" onClick={() => { saved.current = menu.current; }}>保存菜单实例</button>
      <button type="button" onClick={readStatus}>读取菜单状态</button>
      <MpMenu ref={menu} options={actions} footer={
        <div style={{ padding: 8 }}>
          <MpButton size="xs" onClick={() => { menu.current?.close(); menu.current?.focusReference(); }}>
            关闭操作菜单
          </MpButton>
          <MpButton size="xs" onClick={readStatus}>在菜单内读取状态</MpButton>
        </div>
      }>
        <MpButton>文件操作</MpButton>
      </MpMenu>
      <output aria-live="polite">{open === null ? "尚未读取" : open ? "菜单已打开" : "菜单已关闭"}</output>
    </div>
  );
}
