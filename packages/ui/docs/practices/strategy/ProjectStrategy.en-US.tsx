import { useMemo, useState } from "react";
import { Message } from "@maple-design/ui-react";

interface MobileRule {
  id: string;
  cluster: string;
  name: string;
  limit: number;
  unit: string;
  enabled: boolean;
}

const clusterOptions = [
  {
    label: "East Grid Region",
    value: "east",
    children: [
      { label: "Shanghai Supercharge Cluster", value: "east-sh" },
      { label: "Jiangsu Swap Cluster", value: "east-js" },
    ],
  },
  {
    label: "South Grid Region",
    value: "south",
    children: [{ label: "Guangzhou-Shenzhen Corridor", value: "south-gd" }],
  },
];

const initialRules: MobileRule[] = [
  { id: "R-01", cluster: "east-sh", name: "Connector thermal power derating", limit: 85, unit: "°C", enabled: true },
  { id: "R-02", cluster: "east-sh", name: "Overnight battery SOC balance target", limit: 92, unit: "%", enabled: true },
  { id: "R-03", cluster: "east-js", name: "Swap queue busy guidance trigger", limit: 80, unit: "%", enabled: true },
  { id: "R-04", cluster: "south-gd", name: "Peak-hour storage discharge cap", limit: 75, unit: "%", enabled: false },
];

export default function ProjectStrategy() {
  const [cluster, setCluster] = useState("east-sh");
  const [rules, setRules] = useState(initialRules);
  const [tuning, setTuning] = useState<MobileRule | null>(null);

  const scoped = useMemo(() => rules.filter((r) => r.cluster === cluster), [rules, cluster]);

  function saveTune() {
    if (!tuning) return;
    setRules((prev) => prev.map((r) => (r.id === tuning.id ? tuning : r)));
    Message.success(`Threshold updated to ${tuning.limit}${tuning.unit}`);
    setTuning(null);
  }

  return (
    <MpSpace direction="column" block size="md">
      <MpCard>
        <MpPageHeader title="Mobile Cluster Policy Tuning">
          Select cluster scope via Cascader sheet instead of a desktop sidebar tree
        </MpPageHeader>
      </MpCard>

      <MpCard>
        <MpForm layout="horizontal" labelColFlex="5rem">
          <MpFormItem label="Cluster">
            <MpCascader
              aria-label="Target Cluster"
              value={cluster}
              options={clusterOptions}
              onValueChange={(val) => val && setCluster(String(Array.isArray(val) ? val[val.length - 1] : val))}
            />
          </MpFormItem>
        </MpForm>
      </MpCard>

      <MpSection title="Active Policy Rules">
        <MpSpace direction="column" block size="sm">
          {scoped.map((item) => (
            <MpCard
              key={item.id}
              title={item.name}
              subtitle={`${item.id} · Current threshold: ${item.limit}${item.unit}`}
              titleAction={
                <MpSwitch
                  aria-label={`Enable ${item.name}`}
                  value={item.enabled}
                  onValueChange={(checked) => {
                    setRules((prev) => prev.map((r) => (r.id === item.id ? { ...r, enabled: Boolean(checked) } : r)));
                    Message.info(`${item.name} ${checked ? "enabled" : "disabled"}`);
                  }}
                />
              }
              footer={
                <MpButton size="sm" variant="outline" block onClick={() => setTuning({ ...item })}>
                  Tune Threshold
                </MpButton>
              }
            />
          ))}
        </MpSpace>
      </MpSection>

      <MpPopup open={!!tuning} placement="bottom" onOpenChange={(open) => !open && setTuning(null)}>
        {tuning && (
          <MpCard
            title={`Tune Threshold · ${tuning.id}`}
            footer={
              <MpSpace direction="column" block size="xs">
                <MpButton status="primary" variant="default" block onClick={saveTune}>
                  Push to Gateways
                </MpButton>
                <MpButton variant="outline" block onClick={() => setTuning(null)}>
                  Cancel
                </MpButton>
              </MpSpace>
            }
          >
            <MpSpace direction="column" block size="md">
              <MpCell title="Policy" border>{tuning.name}</MpCell>
              <MpCell title={`Target: ${tuning.limit}${tuning.unit}`}>
                <MpSlider
                  aria-label="Threshold slider"
                  value={tuning.limit}
                  min={50}
                  max={100}
                  onValueChange={(val) => setTuning({ ...tuning, limit: Number(Array.isArray(val) ? val[0] : val) })}
                />
              </MpCell>
            </MpSpace>
          </MpCard>
        )}
      </MpPopup>
    </MpSpace>
  );
}
