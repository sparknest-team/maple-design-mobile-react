import { useMemo, useState } from "react";
import { Message } from "@maple-design/ui-react";

interface DeviceItem {
  id: string;
  name: string;
  status: "充电中" | "空闲" | "高负载";
  load: number;
  starred: boolean;
}

const initialDevices: DeviceItem[] = [
  { id: "CHG-01", name: "虹桥站 1 号液冷超充桩", status: "充电中", load: 84, starred: true },
  { id: "CHG-02", name: "嘉定站 4 号快充终端", status: "空闲", load: 12, starred: false },
  { id: "CHG-03", name: "深圳湾站 V2G 双向桩", status: "高负载", load: 95, starred: true },
];

const actions = [
  { name: "下发智能降功率保护" },
  { name: "远程拉取网关诊断日志" },
  { name: "软重启通讯模组" },
];

export default function ProjectCards({ detailHref }: { detailHref?: (id: string) => string } = {}) {
  const [keyword, setKeyword] = useState("");
  const [filter, setFilter] = useState("all");
  const [sheetOpen, setSheetOpen] = useState(false);
  const [currentDevice, setCurrentDevice] = useState<DeviceItem | null>(null);
  const [devices, setDevices] = useState(initialDevices);

  const filtered = useMemo(
    () =>
      devices.filter((d) => {
        const kw = keyword.trim();
        const hitKw = !kw || d.name.includes(kw) || d.id.includes(kw);
        const hitFilter = filter === "all" || (filter === "star" ? d.starred : d.status === filter);
        return hitKw && hitFilter;
      }),
    [devices, keyword, filter],
  );

  function toggleStar(id: string) {
    setDevices((prev) => prev.map((d) => (d.id === id ? { ...d, starred: !d.starred } : d)));
  }

  function openActions(item: DeviceItem) {
    setCurrentDevice(item);
    setSheetOpen(true);
  }

  function onSelectAction(action: { name: string }) {
    if (currentDevice) {
      Message.success(`已对 ${currentDevice.id} 执行：${action.name}`);
    }
  }

  return (
    <MpSpace direction="column" block size="md">
      <MpCard>
        <MpPageHeader title="终端设备状态卡片" showBack={false}>
          实时负载进度监控与底部动作面板远程控制指令
        </MpPageHeader>
      </MpCard>

      <MpSearch
        aria-label="搜索终端"
        value={keyword}
        placeholder="搜索终端名称或编号"
        onValueChange={(val) => setKeyword(val ?? "")}
      />

      <MpRadioGroup
        aria-label="终端筛选"
        value={filter}
        variant="enclosed"
        size="sm"
        options={[
          { label: "全部", value: "all" },
          { label: "重点关注", value: "star" },
          { label: "高负载", value: "高负载" },
        ]}
        onValueChange={(val) => setFilter(String(val ?? "all"))}
      />

      {filtered.length === 0 ? (
        <MpEmpty description="暂无匹配的终端卡片" />
      ) : (
        <MpSpace direction="column" block size="sm">
          {filtered.map((item) => (
            <MpCard
              key={item.id}
              title={item.name}
              subtitle={item.id}
              titleAction={
                <MpTag
                  color={item.status === "高负载" ? "red" : item.status === "充电中" ? "brand" : "green"}
                  size="sm"
                >
                  {item.status}
                </MpTag>
              }
              footer={
                <MpSpace align="center">
                  {detailHref && (
                    <MpLink data-docs-link href={detailHref(item.id)} status="primary" size="sm">
                      详情
                    </MpLink>
                  )}
                  <MpButton size="sm" variant="outline" onClick={() => toggleStar(item.id)}>
                    {item.starred ? "取消关注" : "关注"}
                  </MpButton>
                  <MpButton size="sm" status="primary" variant="default" onClick={() => openActions(item)}>
                    远程指令
                  </MpButton>
                </MpSpace>
              }
            >
              <MpProgress percent={item.load} status={item.load > 90 ? "danger" : "primary"} />
            </MpCard>
          ))}
        </MpSpace>
      )}

      <MpActionSheet
        open={sheetOpen}
        onOpenChange={setSheetOpen}
        title={`远程控制 · ${currentDevice?.id || ""}`}
        actions={actions}
        safeArea
        onSelect={onSelectAction}
      />
    </MpSpace>
  );
}
