import { useState } from "react";

export default function BreadcrumbLinks() {
  const [lastAction, setLastAction] = useState("No action yet");
  function record(label: string) {
    setLastAction(`Selected ${label}`);
  }
  return (
    <MpSpace direction="column">
      <div>Plain text: show path only</div>
      <MpBreadcrumb>
        <MpBreadcrumb.Item>Home</MpBreadcrumb.Item>
        <MpBreadcrumb.Item>Channel</MpBreadcrumb.Item>
        <MpBreadcrumb.Item>News</MpBreadcrumb.Item>
      </MpBreadcrumb>
      <div>Link: hover or focus for feedback</div>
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
      <div>Actions support Enter / Space</div>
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
