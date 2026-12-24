import { useEffect, useMemo, useRef, useState } from "react";
import { Message } from "@maple-design/ui-react";

interface TodoItem {
  id: string;
  region: "east" | "south";
  title: string;
  tag: "Urgent" | "Routine";
  done: boolean;
}

const initialTodos: TodoItem[] = [
  { id: "M-01", region: "east", title: "Hongqiao Station #2 Connector Recheck", tag: "Urgent", done: false },
  { id: "M-02", region: "south", title: "Nanshan Depot Battery Inbound Sign-off", tag: "Routine", done: false },
  { id: "M-03", region: "east", title: "Suzhou Park Off-Peak Tariff Check", tag: "Routine", done: true },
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
      Message.success("Metrics refreshed");
    }, 600);
  }

  function finishTodo(id: string) {
    setTodos((prev) => prev.map((item) => (item.id === id ? { ...item, done: true } : item)));
    Message.success("Task completed");
  }

  return (
    <MpPullRefresh value={refreshing} onValueChange={setRefreshing} onRefresh={onRefresh}>
      <MpSpace direction="column" block size="md">
        <MpNoticeBar
          status="info"
          text="Winter peak operations alert: monitor liquid-cooled connector temperatures at high-load hubs."
        />

        <MpRadioGroup
          aria-label="Region scope"
          value={region}
          variant="enclosed"
          size="sm"
          options={[
            { label: "All Regions", value: "all" },
            { label: "East Region", value: "east" },
            { label: "South Region", value: "south" },
          ]}
          onValueChange={(val) => setRegion(val as typeof region)}
        />

        <MpGrid cols={2} colGap={12} rowGap={12}>
          <MpGridItem>
            <MpCard>
              <MpStatistic title="Online Stations" value={region === "all" ? 68 : 34} />
            </MpCard>
          </MpGridItem>
          <MpGridItem>
            <MpCard>
              <MpStatistic title="Live Load (kW)" value={powerKw} showGroupSeparator />
            </MpCard>
          </MpGridItem>
          <MpGridItem>
            <MpCard>
              <MpStatistic title="Active Alarms" value={2} />
            </MpCard>
          </MpGridItem>
          <MpGridItem>
            <MpCard>
              <MpStatistic title="Pending Tasks" value={pendingCount} />
            </MpCard>
          </MpGridItem>
        </MpGrid>

        <MpSection title="Connector Online Breakdown">
          <MpCard>
            <MpProgressGroup
              max={68}
              showText
              items={[
                { label: "In Service", value: 61, color: "#00b42a" },
                { label: "Maintenance", value: 5, color: "#ff7d00" },
                { label: "Offline", value: 2, color: "#f53f3f" },
              ]}
            />
          </MpCard>
        </MpSection>

        <MpSection title="Today's Field Tasks">
          <MpCard>
            {visibleTodos.map((item) => (
              <MpCell key={item.id} border>
                <MpSpace justify="space-between" align="center" block>
                  <MpSpace align="center" size="xs">
                    <MpTag color={item.done ? "green" : item.tag === "Urgent" ? "red" : "blue"} size="sm">
                      {item.done ? "Done" : item.tag}
                    </MpTag>
                    <MpEllipsis>{item.title}</MpEllipsis>
                  </MpSpace>
                  <MpSpace align="center" size="xs">
                    {detailHref && (
                      <MpLink data-docs-link href={detailHref(item.id)} status="primary" size="sm">
                        Details
                      </MpLink>
                    )}
                    {!item.done && (
                      <MpButton size="xs" status="primary" variant="outline" onClick={() => finishTodo(item.id)}>
                        Complete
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
