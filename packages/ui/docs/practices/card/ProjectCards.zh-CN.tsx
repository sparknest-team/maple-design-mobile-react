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
  { id: "CL-01", name: "虹桥 T2 液冷超充集群", zone: "华东 · 上海", powerKw: 720, load: 84, active: true },
  { id: "CL-02", name: "滨江园区光储充微网", zone: "华东 · 杭州", powerKw: 480, load: 62, active: true },
  { id: "CL-03", name: "南山科技园换电阵列", zone: "华南 · 深圳", powerKw: 600, load: 0, active: false },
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
    Message.success(`${id} 已${next ? "恢复并网投运" : "切入待机维护"}`);
  }

  return (
    <MpSpace direction="column" block size="md">
      <MpCard>
        <MpPageHeader title="超充与微网资源卡片">
          掌上监控集群额定功率、实时负载水位与远程并网开关
        </MpPageHeader>
      </MpCard>

      <MpSearch
        aria-label="搜索集群卡片"
        value={keyword}
        placeholder="搜索集群名称"
        clearable
        onValueChange={(val) => setKeyword(val ?? "")}
      />

      <MpRadioGroup
        aria-label="集群状态过滤"
        editMode="direct"
        variant="enclosed"
        size="sm"
        value={filter}
        options={[
          { label: "全部集群", value: "all" },
          { label: "并网投运", value: "active" },
          { label: "待机维护", value: "paused" },
        ]}
        onValueChange={(val) => setFilter(val as typeof filter)}
      />

      {visible.length === 0 ? (
        <MpCard>
          <MpEmpty description="无匹配的设备集群卡片">
            <MpButton size="sm" variant="outline" onClick={() => { setKeyword(""); setFilter("all"); }}>
              重置过滤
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
                  {item.active ? "并网中" : "待机"}
                </MpTag>
              }
              footer={
                <MpSpace align="center">
                  {detailHref && (
                    <a className="ds-md-link" data-docs-link href={detailHref(item.id)}>
                      档案页
                    </a>
                  )}
                  <MpButton size="sm" variant="outline" onClick={() => setInspecting(item)}>
                    遥测快照
                  </MpButton>
                </MpSpace>
              }
            >
              <MpSpace direction="column" block size="sm">
                <MpSpace align="center" style={{ justifyContent: "space-between", width: "100%" }}>
                  <span>额定总功率：{item.powerKw} kW</span>
                  <MpSwitch
                    aria-label={`切换 ${item.name}`}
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
            title={`遥测快照 · ${inspecting.name}`}
            footer={
              <MpButton variant="outline" block onClick={() => setInspecting(null)}>
                关闭
              </MpButton>
            }
          >
            <MpCell title="集群编号" border>{inspecting.id}</MpCell>
            <MpCell title="所属区域" border>{inspecting.zone}</MpCell>
            <MpCell title="额定功率" border>{inspecting.powerKw} kW</MpCell>
            <MpCell title="实时负载率" border>{inspecting.load}%</MpCell>
            <MpCell title="边缘网关状态">{inspecting.active ? "MQTT 在线 (18ms)" : "维护静默"}</MpCell>
          </MpCard>
        )}
      </MpPopup>
    </MpSpace>
  );
}
