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

const initialRules: MobileRule[] = [
  { id: "R-01", cluster: "east-sh", name: "枪线过温自动降功率阈值", limit: 85, unit: "°C", enabled: true },
  { id: "R-02", cluster: "east-sh", name: "电池仓夜间 SOC 均衡目标", limit: 92, unit: "%", enabled: true },
  { id: "R-03", cluster: "east-js", name: "换电排队繁忙引导阈值", limit: 80, unit: "%", enabled: true },
  { id: "R-04", cluster: "south-gd", name: "微网储能峰段放电上限", limit: 75, unit: "%", enabled: false },
];

export default function ProjectStrategy() {
  const [cluster, setCluster] = useState("east-sh");
  const [rules, setRules] = useState(initialRules);
  const [tuning, setTuning] = useState<MobileRule | null>(null);

  const scoped = useMemo(() => rules.filter((r) => r.cluster === cluster), [rules, cluster]);

  function saveTune() {
    if (!tuning) return;
    setRules((prev) => prev.map((r) => (r.id === tuning.id ? tuning : r)));
    Message.success(`阈值已更新为 ${tuning.limit}${tuning.unit}`);
    setTuning(null);
  }

  return (
    <MpSpace direction="column" block size="md">
      <MpCard>
        <MpPageHeader title="区域集群移动策略配置">
          通过 Cascader 级联弹层定位集群作用域，替代桌面端左侧常驻树
        </MpPageHeader>
      </MpCard>

      <MpCard>
        <MpForm layout="horizontal" labelColFlex="5rem">
          <MpFormItem label="目标集群">
            <MpCascader
              aria-label="目标集群"
              value={cluster}
              options={clusterOptions}
              onValueChange={(val) => val && setCluster(String(Array.isArray(val) ? val[val.length - 1] : val))}
            />
          </MpFormItem>
        </MpForm>
      </MpCard>

      <MpSection title="生效策略清单">
        <MpSpace direction="column" block size="sm">
          {scoped.map((item) => (
            <MpCard
              key={item.id}
              title={item.name}
              subtitle={`${item.id} · 当前设定值：${item.limit}${item.unit}`}
              titleAction={
                <MpSwitch
                  aria-label={`启用 ${item.name}`}
                  value={item.enabled}
                  onValueChange={(checked) => {
                    setRules((prev) => prev.map((r) => (r.id === item.id ? { ...r, enabled: Boolean(checked) } : r)));
                    Message.info(`${item.name} 已${checked ? "启用" : "停用"}`);
                  }}
                />
              }
              footer={
                <MpButton size="sm" variant="outline" block onClick={() => setTuning({ ...item })}>
                  调整阈值参数
                </MpButton>
              }
            />
          ))}
        </MpSpace>
      </MpSection>

      <MpPopup open={!!tuning} placement="bottom" onOpenChange={(open) => !open && setTuning(null)}>
        {tuning && (
          <MpCard
            title={`阈值微调 · ${tuning.id}`}
            footer={
              <MpSpace direction="column" block size="xs">
                <MpButton status="primary" variant="default" block onClick={saveTune}>
                  确认下发网关
                </MpButton>
                <MpButton variant="outline" block onClick={() => setTuning(null)}>
                  取消
                </MpButton>
              </MpSpace>
            }
          >
            <MpSpace direction="column" block size="md">
              <MpCell title="策略名称" border>{tuning.name}</MpCell>
              <MpCell title={`当前设定：${tuning.limit}${tuning.unit}`}>
                <MpSlider
                  aria-label="阈值滑块"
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
