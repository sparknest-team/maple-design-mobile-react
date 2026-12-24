import { useEffect, useMemo, useRef, useState } from "react";
import { Message } from "@maple-design/ui-react";

interface TodoItem {
  id: string;
  region: "east" | "south";
  title: string;
  tag: "紧急" | "常规";
  done: boolean;
}

const initialTodos: TodoItem[] = [
  { id: "M-01", region: "east", title: "虹桥站 2 号终端枪线复检", tag: "紧急", done: false },
  { id: "M-02", region: "south", title: "南山备件仓电池入库签收", tag: "常规", done: false },
  { id: "M-03", region: "east", title: "苏州园区夜间电价生效核验", tag: "常规", done: true },
];

export default function ProjectDashboard({ detailHref }: { detailHref?: (id: string) => string } = {}) {
  const [region, setRegion] = useState<"all" | "east" | "south">("all");
  const [refreshing, setRefreshing] = useState(false);
  const [powerKw, setPowerKw] = useState(18420);
  const [todos, setTodos] = useState(initialTodos);
  const timerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  const visibleTodos = useMemo(
    () => todos.filter((t) => region === "all" || t.region === region),
    [region, todos],
  );
  const pendingCount = visibleTodos.filter((t) => !t.done).length;

  function onRefresh() {
    setRefreshing(true);
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setPowerKw((prev) => prev + 160);
      setRefreshing(false);
      Message.success("指标已刷新");
    }, 600);
  }

  function finishTodo(id: string) {
    setTodos((prev) => prev.map((item) => (item.id === id ? { ...item, done: true } : item)));
    Message.success("待办已完成");
  }

  return (
    <MpPullRefresh value={refreshing} onValueChange={setRefreshing} onRefresh={onRefresh}>
      <MpSpace direction="column" block size="md">
        <MpNoticeBar status="info" text="今日迎峰度冬保障：请重点关注高负载场站液冷终端温度。" />

        <MpRadioGroup
          aria-label="辖区切换"
          value={region}
          variant="enclosed"
          size="sm"
          options={[
            { label: "全部辖区", value: "all" },
            { label: "华东片区", value: "east" },
            { label: "华南片区", value: "south" },
          ]}
          onValueChange={(val) => setRegion(val as typeof region)}
        />

        <MpGrid cols={2} colGap={12} rowGap={12}>
          <MpGridItem>
            <MpCard>
              <MpStatistic title="在线场站" value={region === "all" ? 68 : 34} />
            </MpCard>
          </MpGridItem>
          <MpGridItem>
            <MpCard>
              <MpStatistic title="实时负荷 (kW)" value={powerKw} showGroupSeparator />
            </MpCard>
          </MpGridItem>
          <MpGridItem>
            <MpCard>
              <MpStatistic title="待处理告警" value={2} />
            </MpCard>
          </MpGridItem>
          <MpGridItem>
            <MpCard>
              <MpStatistic title="待办任务" value={pendingCount} />
            </MpCard>
          </MpGridItem>
        </MpGrid>

        <MpSection title="终端在线构成">
          <MpCard>
            <MpProgressGroup
              max={68}
              showText
              items={[
                { label: "正常服务", value: 61, color: "#00b42a" },
                { label: "维护升级", value: 5, color: "#ff7d00" },
                { label: "离线待查", value: 2, color: "#f53f3f" },
              ]}
            />
          </MpCard>
        </MpSection>

        <MpSection title="今日现场待办">
          <MpCard>
            {visibleTodos.map((item) => (
              <MpCell key={item.id} border>
                <MpSpace justify="space-between" align="center" block>
                  <MpSpace align="center" size="xs">
                    <MpTag color={item.done ? "green" : item.tag === "紧急" ? "red" : "blue"} size="sm">
                      {item.done ? "已办" : item.tag}
                    </MpTag>
                    <MpEllipsis>{item.title}</MpEllipsis>
                  </MpSpace>
                  <MpSpace align="center" size="xs">
                    {detailHref && (
                      <MpLink data-docs-link href={detailHref(item.id)} status="primary" size="sm">
                        详情
                      </MpLink>
                    )}
                    {!item.done && (
                      <MpButton size="xs" status="primary" variant="outline" onClick={() => finishTodo(item.id)}>
                        完成
                      </MpButton>
                    )}
                  </MpSpace>
                </MpSpace>
              </MpCell>
            ))}
          </MpCard>
        </MpSection>
      </MpSpace>
    </MpPullRefresh>
  );
}
