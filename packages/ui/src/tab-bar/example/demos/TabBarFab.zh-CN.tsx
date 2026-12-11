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
      <p>悬浮按钮用于发布、拍摄或新建等主要操作。点击加号打开发布框，不切换当前导航。</p>
      <MpSpace wrap role="group" aria-label="悬浮按钮位置演示">
        <MpButton variant={even ? "default" : "outline"} aria-pressed={even} onClick={() => setEven(true)}>4 个导航项：按钮居中</MpButton>
        <MpButton variant={!even ? "default" : "outline"} aria-pressed={!even} onClick={() => setEven(false)}>5 个导航项：按钮靠右</MpButton>
      </MpSpace>
      <MpTabBar value={active} onValueChange={setActive} style={{ marginTop: 40 }}
        fab={<MpIcon size={24}><MIconPlus /></MpIcon>} fabProps={{ "aria-label": "发布动态" }}
        onFabClick={() => setOpen(true)}>
        <MpTabBar.Item label="首页" renderIcon={<MpIcon size={22}><MIconHomeFill /></MpIcon>} />
        <MpTabBar.Item label="发现" renderIcon={<MpIcon size={22}><MIconSearch /></MpIcon>} />
        <MpTabBar.Item label="收藏" renderIcon={<MpIcon size={22}><MIconHeartFill /></MpIcon>} />
        <MpTabBar.Item label="消息" renderIcon={<MpIcon size={22}><MIconBellFill /></MpIcon>} />
        {!even && <MpTabBar.Item label="我的" renderIcon={<MpIcon size={22}><MIconUserCircleFill /></MpIcon>} />}
      </MpTabBar>
      <MpDialog open={open} onOpenChange={setOpen} title="发布动态" confirmButtonText="发布动态" onConfirm={() => {
        Message.success({ content: "发布操作演示完成" });
        setDraft("");
      }}>
        <p>这是发布入口的交互演示，内容不会发送到服务器。</p>
        <MpTextarea value={draft} onChange={value => setDraft(value ?? "")} placeholder="分享此刻的想法" aria-label="分享此刻的想法" />
      </MpDialog>
    </>
  );
}
