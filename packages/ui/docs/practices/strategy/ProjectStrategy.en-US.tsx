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
    label: "East Region",
    value: "east",
    children: [
      { label: "Shanghai Superchargers", value: "east-sh" },
      { label: "Jiangsu Swap Hubs", value: "east-js" },
    ],
  },
  {
    label: "South Region",
    value: "south",
    children: [{ label: "Greater Bay Corridor", value: "south-gd" }],
  },
];

const initialStrategies: StrategyRule[] = [
  { id: "R-01", cluster: "east-sh", name: "Cable thermal derating (C)", limit: 85, enabled: true },
  { id: "R-02", cluster: "east-sh", name: "Overnight SOC target (%)", limit: 92, enabled: true },
  { id: "R-03", cluster: "east-js", name: "Swap queue alert ratio (%)", limit: 80, enabled: true },
  { id: "R-04", cluster: "south-gd", name: "Peak storage discharge cap (%)", limit: 75, enabled: false },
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
    Message.info(`${item.name} ${val ? "enabled" : "disabled"}`);
  }

  function openTune(item: StrategyRule) {
    setEditItem({ id: item.id, name: item.name, limit: item.limit });
    setPopupOpen(true);
  }

  function saveTune() {
    setStrategies((prev) => prev.map((s) => (s.id === editItem.id ? { ...s, limit: editItem.limit } : s)));
    setPopupOpen(false);
    Message.success(`Updated threshold to ${editItem.limit}`);
  }

  return (
    <MpSpace direction="column" block size="md">
      <MpCard>
        <MpPageHeader title="Regional Cluster Policy Config" showBack={false}>
          Cascader hierarchy selection and bottom-sheet threshold slider tuning
        </MpPageHeader>
      </MpCard>

      <MpCard>
        <MpForm layout="horizontal" labelColFlex="5.5rem">
          <MpFormItem label="Target Cluster">
            <MpCascader
              aria-label="Target Cluster"
              value={cluster}
              options={clusterOptions}
              placeholder="Select regional cluster"
              onValueChange={(val) =>
                val && setCluster(String(Array.isArray(val) ? val[val.length - 1] : val))
              }
            />
          </MpFormItem>
        </MpForm>
      </MpCard>

      <MpSection title="Scoped Policies">
        <MpSpace direction="column" block size="sm">
          {scopedList.map((item) => (
            <MpCard
              key={item.id}
              title={item.name}
              subtitle={`${item.id} · Threshold: ${item.limit}`}
              titleAction={
                <MpSwitch
                  aria-label={`Toggle ${item.name}`}
                  value={item.enabled}
                  onValueChange={(v) => toggleSwitch(item, Boolean(v))}
                />
              }
              footer={
                <MpButton size="sm" variant="outline" block onClick={() => openTune(item)}>
                  Tune Threshold
                </MpButton>
              }
            />
          ))}
        </MpSpace>
      </MpSection>

      <MpPopup open={popupOpen} placement="bottom" onOpenChange={setPopupOpen}>
        <MpCard
          title={`Tune Threshold · ${editItem.id}`}
          footer={
            <MpSpace direction="column" block size="xs">
              <MpButton status="primary" variant="default" block onClick={saveTune}>
                Apply
              </MpButton>
              <MpButton variant="outline" block onClick={() => setPopupOpen(false)}>
                Cancel
              </MpButton>
            </MpSpace>
          }
        >
          <MpSpace direction="column" block size="md">
            <MpCell title="Policy" border>{editItem.name}</MpCell>
            <MpCell title={`Value: ${editItem.limit}`}>
              <MpSlider
                aria-label="Threshold slider"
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
