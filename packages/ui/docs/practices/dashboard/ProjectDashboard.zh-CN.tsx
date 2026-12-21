import { useMemo, useState } from "react";
import { Message } from "@maple-design/ui-react";

interface MobileTask {
  id: string;
  region: "east" | "south";
  title: string;
  station: string;
  level: "P0" | "P1";
  done: boolean;
}

const initialTasks: MobileTask[] = [
  { id: "SH-101", region: "east", title: "虹桥枢纽 4 号超充桩液冷流量现场复核", station: "上海虹桥超充站", level: "P0", done: false },
  { id: "HZ-108", region: "east", title: "滨江园区储能阵列晚高峰放电确认", station: "杭州滨江储能站", level: "P1", done: false },
  { id: "SZ-204", region: "south", title: "南山科技园换电仓机械臂零点校准", station: "深圳南山换电站", level: "P0", done: false },
];

export default function ProjectDashboard({ detailHref }: { detailHref?: (id: string) => string } = {}) {
  const [region, setRegion] = useState<"all" | "east" | "south">("all");
  const [refreshing, setRefreshing] = useState(false);
  const [tasks, setTasks] = useState(initialTasks);

  const scoped = useMemo(
    () => tasks.filter((item) => region === "all" || item.region === region),
    [region, tasks],
  );
  const pendingCount = scoped.filter((item) => !item.done).length;
  const onlineRate = Number((98.4 + (scoped.length - pendingCount) * 0.4).toFixed(1));

  function handleRefresh() {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
      Message.success("场站遥测指标已刷新");
    }, 300);
  }

  function handleResolve(id: string) {
    setTasks((prev) => prev.map((item) => (item.id === id ? { ...item, done: true } : item)));
    Message.success(`工单 ${id} 已接单闭环`);
  }

  return (
    <MpPullRefresh value={refreshing} onValueChange={setRefreshing} onRefresh={handleRefresh}>
      <MpSpace direction="column" block size="md">
        <MpNoticeBar
          status="warning"
          text="迎峰度冬保供提醒：18:00-21:00 尖峰时段请重点巡查液冷终端枪温"
        />

        <MpCard>
          <MpPageHeader
            title="移动值班运营看板"
            footer={
              <MpRadioGroup
                aria-label="区域范围"
                editMode="direct"
                variant="enclosed"
                size="sm"
                value={region}
                options={[
                  { label: "全部辖区", value: "all" },
                  { label: "华东集群", value: "east" },
                  { label: "华南集群", value: "south" },
                ]}
                onValueChange={(val) => setRegion(val as typeof region)}
              />
            }
          >
            实时汇总辖区场站在线率、负荷构成与现场高优工单
          </MpPageHeader>
        </MpCard>

        <MpGrid cols={2} colGap={12} rowGap={12}>
          <MpGridItem>
            <MpCard>
              <MpStatistic title="在网场站" value={region === "all" ? 48 : region === "east" ? 28 : 20} suffix="座" />
            </MpCard>
          </MpGridItem>
          <MpGridItem>
            <MpCard>
              <MpStatistic title="实时在线率" value={onlineRate} precision={1} suffix="%" />
            </MpCard>
          </MpGridItem>
          <MpGridItem>
            <MpCard>
              <MpStatistic title="今日供电量" value={region === "south" ? 168 : 342} suffix="MWh" />
            </MpCard>
          </MpGridItem>
          <MpGridItem>
            <MpCard>
              <MpStatistic title="待接单事项" value={pendingCount} suffix="项" />
            </MpCard>
          </MpGridItem>
        </MpGrid>

        <MpSection title="实时功率构成">
          <MpCard>
            <MpProgressGroup
              items={[
                { label: "快充输出中", value: region === "south" ? 64 : 72 },
                { label: "储能调峰备勤", value: 21 },
                { label: "检修锁止", value: pendingCount * 3 },
              ]}
            />
          </MpCard>
        </MpSection>

        <MpSection title="现场待办队列">
          <MpSpace direction="column" block size="sm">
            {scoped.map((task) => (
              <MpCard
                key={task.id}
                title={task.title}
                subtitle={`${task.id} · ${task.station}`}
                titleAction={
                  <MpTag size="sm" color={task.level === "P0" ? "red" : "orange"}>
                    {task.level}
                  </MpTag>
                }
                footer={
                  <MpSpace align="center">
                    {detailHref && (
                      <a className="ds-md-link" data-docs-link href={detailHref(task.id)}>
                        查看详情
                      </a>
                    )}
                    <MpButton
                      size="sm"
                      status={task.done ? "default" : "primary"}
                      variant={task.done ? "outline" : "default"}
                      disabled={task.done}
                      onClick={() => handleResolve(task.id)}
                    >
                      {task.done ? "已闭环" : "立即接单"}
                    </MpButton>
                  </MpSpace>
                }
              />
            ))}
          </MpSpace>
        </MpSection>
      </MpSpace>
    </MpPullRefresh>
  );
}
