import { useMemo, useState } from "react";
import { Message } from "@maple-design/ui-react";

interface StrategyRule {
  id: string;
  cluster: string;
  name: string;
  limit: number;
  enabled: boolean;
}

const clusterOptions = [
  {
    label: "华东运营大区",
    value: "east",
    children: [
      { label: "上海超充集群", value: "east-sh" },
      { label: "江苏换电集群", value: "east-js" },
    ],
  },
  {
    label: "华南运营大区",
    value: "south",
    children: [{ label: "广深高速干线群", value: "south-gd" }],
  },
];

const initialStrategies: StrategyRule[] = [
  { id: "R-01", cluster: "east-sh", name: "枪线过温自动降功率 (°C)", limit: 85, enabled: true },
  { id: "R-02", cluster: "east-sh", name: "电池仓夜间 SOC 均衡目标 (%)", limit: 92, enabled: true },
  { id: "R-03", cluster: "east-js", name: "换电排队繁忙预警阈值 (%)", limit: 80, enabled: true },
  { id: "R-04", cluster: "south-gd", name: "微网储能峰段放电上限 (%)", limit: 75, enabled: false },
];

export default function ProjectStrategy() {
  const [cluster, setCluster] = useState("east-sh");
  const [popupOpen, setPopupOpen] = useState(false);
  const [editItem, setEditItem] = useState({ id: "", name: "", limit: 85 });
  const [strategies, setStrategies] = useState(initialStrategies);

  const scopedList = useMemo(
    () => strategies.filter((s) => s.cluster === cluster),
    [strategies, cluster],
  );

  function toggleSwitch(item: StrategyRule, val: boolean) {
    setStrategies((prev) => prev.map((s) => (s.id === item.id ? { ...s, enabled: val } : s)));
    Message.info(`${item.name} 已${val ? "启用" : "停用"}`);
  }

  function openTune(item: StrategyRule) {
    setEditItem({ id: item.id, name: item.name, limit: item.limit });
    setPopupOpen(true);
  }

  function saveTune() {
    setStrategies((prev) => prev.map((s) => (s.id === editItem.id ? { ...s, limit: editItem.limit } : s)));
    setPopupOpen(false);
    Message.success(`阈值已更新为 ${editItem.limit}`);
  }

  return (
    <MpSpace direction="column" block size="md">
      <MpCard>
        <MpPageHeader title="区域集群移动策略配置" showBack={false}>
          通过 Cascader 级联弹层定位集群，替代桌面端左侧目录树
        </MpPageHeader>
      </MpCard>

      <MpCard>
        <MpForm layout="horizontal" labelColFlex="5rem">
          <MpFormItem label="目标集群">
            <MpCascader
              aria-label="目标集群"
              value={cluster}
              options={clusterOptions}
              placeholder="选择区域运营集群"
              onValueChange={(val) =>
                val && setCluster(String(Array.isArray(val) ? val[val.length - 1] : val))
              }
            />
          </MpFormItem>
        </MpForm>
      </MpCard>

      <MpSection title="生效策略清单">
        <MpSpace direction="column" block size="sm">
          {scopedList.map((item) => (
            <MpCard
              key={item.id}
              title={item.name}
              subtitle={`${item.id} · 当前阈值：${item.limit}`}
              titleAction={
                <MpSwitch
                  aria-label={`启用 ${item.name}`}
                  value={item.enabled}
                  onValueChange={(v) => toggleSwitch(item, Boolean(v))}
                />
              }
              footer={
                <MpButton size="sm" variant="outline" block onClick={() => openTune(item)}>
                  调整阈值参数
                </MpButton>
              }
            />
          ))}
        </MpSpace>
      </MpSection>

      <MpPopup open={popupOpen} placement="bottom" onOpenChange={setPopupOpen}>
        <MpCard
          title={`阈值微调 · ${editItem.id}`}
          footer={
            <MpSpace direction="column" block size="xs">
              <MpButton status="primary" variant="default" block onClick={saveTune}>
                确认下发
              </MpButton>
              <MpButton variant="outline" block onClick={() => setPopupOpen(false)}>
                取消
              </MpButton>
            </MpSpace>
          }
        >
          <MpSpace direction="column" block size="md">
            <MpCell title="策略项" border>{editItem.name}</MpCell>
            <MpCell title={`设定值：${editItem.limit}`}>
              <MpSlider
                aria-label="阈值滑块"
                value={editItem.limit}
                min={50}
                max={100}
                onValueChange={(val) =>
                  setEditItem({ ...editItem, limit: Number(Array.isArray(val) ? val[0] : val) })
                }
              />
            </MpCell>
          </MpSpace>
        </MpCard>
      </MpPopup>
    </MpSpace>
  );
}
