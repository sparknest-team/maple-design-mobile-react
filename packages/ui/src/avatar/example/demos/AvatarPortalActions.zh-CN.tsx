import { useRef, useState } from "react";
import { createPortal } from "react-dom";

export default function AvatarPortalActions() {
  const avatar = useRef<HTMLDivElement>(null);
  const [host, setHost] = useState<HTMLDivElement | null>(null);
  const [editing, setEditing] = useState(false);
  const [saved, setSaved] = useState(false);

  return (
    <section>
      <MpAvatar ref={avatar} size={52} triggerAriaLabel="编辑头像" aria-expanded={editing}
        onClick={() => setEditing(true)} triggerIcon={<>
          <span aria-hidden="true">+</span>
          {editing && host && createPortal(
            <MpButton size="sm" onClick={() => {
              setSaved(true);
              setEditing(false);
              avatar.current?.focus();
            }}>保存缩写</MpButton>,
            host,
          )}
        </>}>
        {saved ? "林" : "刘"}
      </MpAvatar>
      <div ref={setHost} />
      <p role="status">{saved ? "已保存头像缩写" : "使用初始头像缩写"}</p>
    </section>
  );
}
