import { useState } from "react";
const droplist = [
  { path: "/goods", label: "Goods" },
  { path: "/wallet", label: "Wallet" },
];
const routes = [
  { path: "/", label: "Home" },
  { path: "/channel", label: "Channel", children: droplist },
  { path: "/news", label: "News" },
];

export default function BreadcrumbDemo() {
  const [selectedPath, setSelectedPath] = useState("");
  return (
    <MpSpace direction="column">
      <MpBreadcrumb
        routes={routes}
        onClick={(event) => {
          event.preventDefault();
        }}
        onSelect={(route) => setSelectedPath(route.path)}
      />
      {selectedPath && <span>Selected: {selectedPath}</span>}
      <MpBreadcrumb>
        <MpBreadcrumb.Item>Home</MpBreadcrumb.Item>
        <MpBreadcrumb.Item droplist={droplist}>{"Channel "}</MpBreadcrumb.Item>
        <MpBreadcrumb.Item>News</MpBreadcrumb.Item>
      </MpBreadcrumb>
      <MpBreadcrumb>
        <MpBreadcrumb.Item>Home</MpBreadcrumb.Item>
        <MpBreadcrumb.Item
          dropdownContent={
            <>
              <MpMenuOption>Option 1</MpMenuOption>
              <MpMenuOption>Option 2</MpMenuOption>
              <MpMenuOption>Option 3</MpMenuOption>
            </>
          }
        >
          {"Channel "}
        </MpBreadcrumb.Item>
        <MpBreadcrumb.Item>News</MpBreadcrumb.Item>
      </MpBreadcrumb>
    </MpSpace>
  );
}
