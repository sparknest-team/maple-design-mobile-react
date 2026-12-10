import { useState } from "react";

export default function BreadcrumbLinks() {
  const [lastAction, setLastAction] = useState("尚未操作");
  function record(label: string) {
    setLastAction(`已选择 ${label}`);
  }
  return (
    <MpSpace direction="column">
      <div>纯文本：仅展示路径</div>
      <MpBreadcrumb>
        <MpBreadcrumb.Item>Home</MpBreadcrumb.Item>
        <MpBreadcrumb.Item>Channel</MpBreadcrumb.Item>
        <MpBreadcrumb.Item>News</MpBreadcrumb.Item>
      </MpBreadcrumb>
      <div>链接：悬停或聚焦查看反馈</div>
      <MpBreadcrumb>
        <MpBreadcrumb.Item
          href="#/home"
          onClick={(event) => {
            event.preventDefault();
            record("Home");
          }}
        >
          Home
        </MpBreadcrumb.Item>
        <MpBreadcrumb.Item
          href="#/channel"
          onClick={(event) => {
            event.preventDefault();
            record("Channel");
          }}
        >
          Channel
        </MpBreadcrumb.Item>
        <MpBreadcrumb.Item>News</MpBreadcrumb.Item>
      </MpBreadcrumb>
      <div>点击操作：支持 Enter / 空格</div>
      <MpBreadcrumb>
        <MpBreadcrumb.Item
          onClick={() => record("Home")}
        >
          Home
        </MpBreadcrumb.Item>
        <MpBreadcrumb.Item
          onClick={() => record("Channel")}
        >
          Channel
        </MpBreadcrumb.Item>
        <MpBreadcrumb.Item>News</MpBreadcrumb.Item>
      </MpBreadcrumb>
      <span role="status">{lastAction}</span>
    </MpSpace>
  );
}
