import { useState } from "react";

import Message from "@maple-design/ui-react/message";
import "@maple-design/ui-react/message/style";

export default function TabBarFab() {
  const [active, setActive] = useState<string | number>(0);
  const [even, setEven] = useState(true);
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState("");
  return (
    <>
      <p>Use the floating action button to publish, take a photo or create an item. Click the plus sign to open the composer and keep the current tab.</p>
      <MpSpace wrap role="group" aria-label="Floating button position">
        <MpButton variant={even ? "default" : "outline"} aria-pressed={even} onClick={() => setEven(true)}>4 navigation items: centered button</MpButton>
        <MpButton variant={!even ? "default" : "outline"} aria-pressed={!even} onClick={() => setEven(false)}>5 navigation items: right-aligned button</MpButton>
      </MpSpace>
      <MpTabBar value={active} onValueChange={setActive} style={{ marginTop: 40 }}
        fab={<MpIcon size={24}><MIconPlus /></MpIcon>} fabProps={{ "aria-label": "Post update" }}
        onFabClick={() => setOpen(true)}>
        <MpTabBar.Item label="Home" renderIcon={<MpIcon size={22}><MIconHomeFill /></MpIcon>} />
        <MpTabBar.Item label="Discover" renderIcon={<MpIcon size={22}><MIconSearch /></MpIcon>} />
        <MpTabBar.Item label="Favorite" renderIcon={<MpIcon size={22}><MIconHeartFill /></MpIcon>} />
        <MpTabBar.Item label="Message" renderIcon={<MpIcon size={22}><MIconBellFill /></MpIcon>} />
        {!even && <MpTabBar.Item label="Profile" renderIcon={<MpIcon size={22}><MIconUserCircleFill /></MpIcon>} />}
      </MpTabBar>
      <MpDialog open={open} onOpenChange={setOpen} title="Post update" confirmButtonText="Post update" onConfirm={() => {
        Message.success({ content: "Publish demo complete" });
        setDraft("");
      }}>
        <p>Try the publishing interaction locally. No content is sent to a server.</p>
        <MpTextarea value={draft} onChange={value => setDraft(value ?? "")} placeholder="Share your thoughts" aria-label="Share your thoughts" />
      </MpDialog>
    </>
  );
}
