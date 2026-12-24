import { useMemo, useState } from "react";
import { Message } from "@maple-design/ui-react";

interface DeviceItem {
  id: string;
  name: string;
  status: "Charging" | "Idle" | "High load";
  load: number;
  starred: boolean;
}

const initialDevices: DeviceItem[] = [
  { id: "CHG-01", name: "Hongqiao #1 Liquid-Cooled Supercharger", status: "Charging", load: 84, starred: true },
  { id: "CHG-02", name: "Jiading #4 Fast Charger", status: "Idle", load: 12, starred: false },
  { id: "CHG-03", name: "Shenzhen Bay V2G Bidirectional Charger", status: "High load", load: 95, starred: true },
];

const actions = [
  { name: "Apply Smart Power Derating" },
  { name: "Fetch Gateway Diagnostic Logs" },
  { name: "Soft-Reboot Comm Module" },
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
        const kw = keyword.trim().toLowerCase();
        const hitKw = !kw || d.name.toLowerCase().includes(kw) || d.id.toLowerCase().includes(kw);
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
      Message.success(`Executed on ${currentDevice.id}: ${action.name}`);
    }
  }

  return (
    <MpSpace direction="column" block size="md">
      <MpCard>
        <MpPageHeader title="Terminal Equipment Status Cards" showBack={false}>
          Live load progress monitoring and bottom ActionSheet remote commands
        </MpPageHeader>
      </MpCard>

      <MpSearch
        aria-label="Search terminals"
        value={keyword}
        placeholder="Search terminal name or ID"
        onValueChange={(val) => setKeyword(val ?? "")}
      />

      <MpRadioGroup
        aria-label="Terminal filter"
        value={filter}
        variant="enclosed"
        size="sm"
        options={[
          { label: "All", value: "all" },
          { label: "Starred", value: "star" },
          { label: "High load", value: "High load" },
        ]}
        onValueChange={(val) => setFilter(String(val ?? "all"))}
      />

      {filtered.length === 0 ? (
        <MpEmpty description="No matching terminal cards" />
      ) : (
        <MpSpace direction="column" block size="sm">
          {filtered.map((item) => (
            <MpCard
              key={item.id}
              title={item.name}
              subtitle={item.id}
              titleAction={
                <MpTag
                  color={item.status === "High load" ? "red" : item.status === "Charging" ? "brand" : "green"}
                  size="sm"
                >
                  {item.status}
                </MpTag>
              }
              footer={
                <MpSpace align="center">
                  {detailHref && (
                    <MpLink data-docs-link href={detailHref(item.id)} status="primary" size="sm">
                      Details
                    </MpLink>
                  )}
                  <MpButton size="sm" variant="outline" onClick={() => toggleStar(item.id)}>
                    {item.starred ? "Unstar" : "Star"}
                  </MpButton>
                  <MpButton size="sm" status="primary" variant="default" onClick={() => openActions(item)}>
                    Commands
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
        title={`Remote Control · ${currentDevice?.id || ""}`}
        actions={actions}
        safeArea
        onSelect={onSelectAction}
      />
    </MpSpace>
  );
}
