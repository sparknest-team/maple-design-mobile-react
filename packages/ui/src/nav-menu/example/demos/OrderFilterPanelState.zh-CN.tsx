import { useRef, useState } from "react";
import type { NavMenuInstance, NavMenuOption } from "@maple-design/ui-react/nav-menu";

const options: NavMenuOption[] = [
  { key: 0, label: "不限" },
  { key: "design", label: "设计资源" },
];

export default function OrderFilterPanelState() {
  const menu = useRef<NavMenuInstance>(null);
  const [unmountOnClose, setUnmountOnClose] = useState(false);

  return (
    <MpSpace direction="column" style={{ width: "100%" }}>
      <MpSpace>
        <span>关闭后卸载</span>
        <MpSwitch value={unmountOnClose} onValueChange={v => setUnmountOnClose(v === true)} aria-label="关闭后卸载" />
        <MpButton onClick={() => menu.current?.close()}>关闭当前面板</MpButton>
      </MpSpace>
      <MpNavMenu ref={menu} mode="horizontal" aria-label="面板状态菜单">
        <MpNavMenuItem
          label="草稿表单"
          unmountOnClose={unmountOnClose}
          renderContent={({ close }) => (
            <MpSpace direction="column" style={{ width: "100%" }}>
              <MpInput defaultValue="" placeholder="输入后关闭，再打开查看草稿" aria-label="面板内部草稿" />
              <MpButton onClick={close}>关闭并返回入口</MpButton>
            </MpSpace>
          )}
        />
        <MpNavMenuItem label="分类" options={options} />
      </MpNavMenu>
      <p style={{ margin: 0 }}>
        默认保留面板内部草稿；开启卸载后再次展开会重新创建。关闭面板不会提交或重置业务筛选值。
      </p>
    </MpSpace>
  );
}
