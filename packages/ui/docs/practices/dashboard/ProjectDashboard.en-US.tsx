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
  { id: "SH-101", region: "east", title: "Verify coolant flow on Charger #4", station: "Hongqiao Supercharge Hub", level: "P0", done: false },
  { id: "HZ-108", region: "east", title: "Confirm evening peak-shaving discharge", station: "Binjiang Storage Park", level: "P1", done: false },
  { id: "SZ-204", region: "south", title: "Calibrate swap bay robotic arm zero-point", station: "Nanshan Swap Depot", level: "P0", done: false },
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
      Message.success("Station telemetry refreshed");
    }, 300);
  }

  function handleResolve(id: string) {
    setTasks((prev) => prev.map((item) => (item.id === id ? { ...item, done: true } : item)));
    Message.success(`Ticket ${id} accepted and closed`);
  }

  return (
    <MpPullRefresh value={refreshing} onValueChange={setRefreshing} onRefresh={handleRefresh}>
      <MpSpace direction="column" block size="md">
        <MpNoticeBar
          status="warning"
          text="Peak-load advisory: inspect liquid-cooled connector temperatures during 18:00-21:00"
        />

        <MpCard>
          <MpPageHeader
            title="Mobile Operations Board"
            footer={
              <MpRadioGroup
                aria-label="Region scope"
                editMode="direct"
                variant="enclosed"
                size="sm"
                value={region}
                options={[
                  { label: "All Regions", value: "all" },
                  { label: "East Grid", value: "east" },
                  { label: "South Grid", value: "south" },
                ]}
                onValueChange={(val) => setRegion(val as typeof region)}
              />
            }
          >
            Live station availability, capacity distribution, and field dispatch queue
          </MpPageHeader>
        </MpCard>

        <MpGrid cols={2} colGap={12} rowGap={12}>
          <MpGridItem>
            <MpCard>
              <MpStatistic title="Active Stations" value={region === "all" ? 48 : region === "east" ? 28 : 20} />
            </MpCard>
          </MpGridItem>
          <MpGridItem>
            <MpCard>
              <MpStatistic title="Availability" value={onlineRate} precision={1} suffix="%" />
            </MpCard>
          </MpGridItem>
          <MpGridItem>
            <MpCard>
              <MpStatistic title="Delivered Today" value={region === "south" ? 168 : 342} suffix="MWh" />
            </MpCard>
          </MpGridItem>
          <MpGridItem>
            <MpCard>
              <MpStatistic title="Open Tickets" value={pendingCount} />
            </MpCard>
          </MpGridItem>
        </MpGrid>

        <MpSection title="Live Capacity Share">
          <MpCard>
            <MpProgressGroup
              items={[
                { label: "Fast-charging output", value: region === "south" ? 64 : 72 },
                { label: "Peak-shaving reserve", value: 21 },
                { label: "Maintenance lockout", value: pendingCount * 3 },
              ]}
            />
          </MpCard>
        </MpSection>

        <MpSection title="Field Action Queue">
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
                        Inspect
                      </a>
                    )}
                    <MpButton
                      size="sm"
                      status={task.done ? "default" : "primary"}
                      variant={task.done ? "outline" : "default"}
                      disabled={task.done}
                      onClick={() => handleResolve(task.id)}
                    >
                      {task.done ? "Resolved" : "Accept"}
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
