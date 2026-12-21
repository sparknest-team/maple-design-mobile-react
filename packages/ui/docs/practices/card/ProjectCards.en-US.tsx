import { useMemo, useState } from "react";
import { Message } from "@maple-design/ui-react";

interface ClusterCard {
  id: string;
  name: string;
  zone: string;
  powerKw: number;
  load: number;
  active: boolean;
}

const initialClusters: ClusterCard[] = [
  { id: "CL-01", name: "Hongqiao T2 Liquid-Cooled Cluster", zone: "East · Shanghai", powerKw: 720, load: 84, active: true },
  { id: "CL-02", name: "Binjiang Solar-Storage Microgrid", zone: "East · Hangzhou", powerKw: 480, load: 62, active: true },
  { id: "CL-03", name: "Nanshan Robotic Swap Array", zone: "South · Shenzhen", powerKw: 600, load: 0, active: false },
];

export default function ProjectCards({ detailHref }: { detailHref?: (id: string) => string } = {}) {
  const [clusters, setClusters] = useState(initialClusters);
  const [keyword, setKeyword] = useState("");
  const [filter, setFilter] = useState<"all" | "active" | "paused">("all");
  const [inspecting, setInspecting] = useState<ClusterCard | null>(null);

  const visible = useMemo(
    () =>
      clusters.filter((item) => {
        if (keyword.trim() && !item.name.toLowerCase().includes(keyword.trim().toLowerCase())) return false;
        if (filter === "active" && !item.active) return false;
        if (filter === "paused" && item.active) return false;
        return true;
      }),
    [clusters, keyword, filter],
  );

  function toggleCluster(id: string, next: boolean) {
    setClusters((prev) =>
      prev.map((item) => (item.id === id ? { ...item, active: next, load: next ? 58 : 0 } : item)),
    );
    Message.success(`${id} ${next ? "connected to grid" : "switched to standby"}`);
  }

  return (
    <MpSpace direction="column" block size="md">
      <MpCard>
        <MpPageHeader title="Supercharge & Microgrid Cards">
          Monitor rated power, live load, and remote grid-connect switches on mobile
        </MpPageHeader>
      </MpCard>

      <MpSearch
        aria-label="Search cluster cards"
        value={keyword}
        placeholder="Search cluster name"
        clearable
        onValueChange={(val) => setKeyword(val ?? "")}
      />

      <MpRadioGroup
        aria-label="Cluster status filter"
        editMode="direct"
        variant="enclosed"
        size="sm"
        value={filter}
        options={[
          { label: "All", value: "all" },
          { label: "Active", value: "active" },
          { label: "Standby", value: "paused" },
        ]}
        onValueChange={(val) => setFilter(val as typeof filter)}
      />

      {visible.length === 0 ? (
        <MpCard>
          <MpEmpty description="No matching cluster cards">
            <MpButton size="sm" variant="outline" onClick={() => { setKeyword(""); setFilter("all"); }}>
              Reset Filters
            </MpButton>
          </MpEmpty>
        </MpCard>
      ) : (
        <MpSpace direction="column" block size="sm">
          {visible.map((item) => (
            <MpCard
              key={item.id}
              title={item.name}
              subtitle={`${item.id} · ${item.zone}`}
              titleAction={
                <MpTag size="sm" color={item.active ? "green" : "gray"}>
                  {item.active ? "Active" : "Standby"}
                </MpTag>
              }
              footer={
                <MpSpace align="center">
                  {detailHref && (
                    <a className="ds-md-link" data-docs-link href={detailHref(item.id)}>
                      Archive
                    </a>
                  )}
                  <MpButton size="sm" variant="outline" onClick={() => setInspecting(item)}>
                    Telemetry
                  </MpButton>
                </MpSpace>
              }
            >
              <MpSpace direction="column" block size="sm">
                <MpSpace align="center" style={{ justifyContent: "space-between", width: "100%" }}>
                  <span>Rated Capacity: {item.powerKw} kW</span>
                  <MpSwitch
                    aria-label={`Toggle ${item.name}`}
                    value={item.active}
                    onValueChange={(checked) => toggleCluster(item.id, Boolean(checked))}
                  />
                </MpSpace>
                <MpProgress percent={item.load} status={item.load > 80 ? "warning" : "primary"} />
              </MpSpace>
            </MpCard>
          ))}
        </MpSpace>
      )}

      <MpPopup open={!!inspecting} placement="bottom" onOpenChange={(open) => !open && setInspecting(null)}>
        {inspecting && (
          <MpCard
            title={`Telemetry Snapshot · ${inspecting.name}`}
            footer={
              <MpButton variant="outline" block onClick={() => setInspecting(null)}>
                Close
              </MpButton>
            }
          >
            <MpCell title="Cluster ID" border>{inspecting.id}</MpCell>
            <MpCell title="Zone" border>{inspecting.zone}</MpCell>
            <MpCell title="Rated Power" border>{inspecting.powerKw} kW</MpCell>
            <MpCell title="Live Load" border>{inspecting.load}%</MpCell>
            <MpCell title="Gateway Health">{inspecting.active ? "MQTT Connected (18ms)" : "Standby Muted"}</MpCell>
          </MpCard>
        )}
      </MpPopup>
    </MpSpace>
  );
}
