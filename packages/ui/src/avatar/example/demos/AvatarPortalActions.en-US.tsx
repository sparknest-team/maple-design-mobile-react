import { useRef, useState } from "react";
import { createPortal } from "react-dom";

export default function AvatarPortalActions() {
  const avatar = useRef<HTMLDivElement>(null);
  const [host, setHost] = useState<HTMLDivElement | null>(null);
  const [editing, setEditing] = useState(false);
  const [saved, setSaved] = useState(false);

  return (
    <section>
      <MpAvatar ref={avatar} size={52} triggerAriaLabel="Edit avatar" aria-expanded={editing}
        onClick={() => setEditing(true)} triggerIcon={<>
          <span aria-hidden="true">+</span>
          {editing && host && createPortal(
            <button type="button" onClick={() => {
              setSaved(true);
              setEditing(false);
              avatar.current?.focus();
            }}>Save initials</button>,
            host,
          )}
        </>}>
        {saved ? "AL" : "AD"}
      </MpAvatar>
      <div ref={setHost} />
      <p role="status">{saved ? "Avatar initials saved" : "Using the original initials"}</p>
    </section>
  );
}
