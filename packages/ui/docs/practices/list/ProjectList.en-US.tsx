import { useMemo, useState } from "react";
import { Message } from "@maple-design/ui-react";

interface StationItem {
  id: string;
  name: string;
  region: string;
  owner: string;
  status: "online" | "maintenance";
}

const initialItems: StationItem[] = [
  { id: "ST-101", name: "Hongqiao Supercharge Hub", region: "East Grid", owner: "Liam", status: "online" },
  { id: "ST-102", name: "Nanshan Tech Swap Depot", region: "South Grid", owner: "Maya", status: "online" },
  { id: "ST-103", name: "Yizhuang Heavy-Truck Port", region: "North Grid", owner: "Noah", status: "maintenance" },
];

export default function ProjectList({ detailHref }: { detailHref?: (id: string) => string } = {}) {
  const [items, setItems] = useState(initialItems);
  const [keyword, setKeyword] = useState("");
  const [status, setStatus] = useState<"all" | "online" | "maintenance">("all");
  const [editing, setEditing] = useState<StationItem | null>(null);

  const visible = useMemo(
    () =>
      items.filter((item) => {
        const kw = keyword.trim().toLowerCase();
        if (kw && !item.name.toLowerCase().includes(kw) && !item.id.toLowerCase().includes(kw)) return false;
        if (status !== "all" && item.status !== status) return false;
        return true;
      }),
    [items, keyword, status],
  );

  function saveEdit() {
    if (!editing || !editing.name.trim()) return;
    setItems((prev) => {
      const exists = prev.some((row) => row.id === editing.id);
      return exists ? prev.map((row) => (row.id === editing.id ? editing : row)) : [editing, ...prev];
    });
    setEditing(null);
    Message.success("Station record saved");
  }

  return (
    <MpSpace direction="column" block size="md">
      <MpCard>
        <MpPageHeader
          title="Mobile Station Ledger"
          footer={
            <MpButton
              size="sm"
              status="primary"
              variant="default"
              onClick={() =>
                setEditing({
                  id: `ST-${104 + items.length}`,
                  name: "",
                  region: "East Grid",
                  owner: "Liam",
                  status: "online",
                })
              }
            >
              New Station
            </MpButton>
          }
        >
          Instant keyword search, swipe-to-archive actions, and bottom-sheet editing
        </MpPageHeader>
      </MpCard>

      <MpSearch
        aria-label="Search stations"
        value={keyword}
        placeholder="Search station name or ID"
        clearable
        onValueChange={(val) => setKeyword(val ?? "")}
      />

      <MpRadioGroup
        aria-label="Operating status filter"
        editMode="direct"
        variant="enclosed"
        size="sm"
        value={status}
        options={[
          { label: "All", value: "all" },
          { label: "Online", value: "online" },
          { label: "Maintenance", value: "maintenance" },
        ]}
        onValueChange={(val) => setStatus(val as typeof status)}
      />

      {visible.length === 0 ? (
        <MpCard>
          <MpEmpty description="No stations match the active filters">
            <MpButton size="sm" variant="outline" onClick={() => { setKeyword(""); setStatus("all"); }}>
              Clear Filters
            </MpButton>
          </MpEmpty>
        </MpCard>
      ) : (
        <MpSpace direction="column" block size="sm">
          {visible.map((item) => (
            <MpSwipeCell
              key={item.id}
              right={
                <MpButton
                  status="danger"
                  variant="default"
                  style={{ height: "100%", borderRadius: 0 }}
                  onClick={() => {
                    setItems((prev) => prev.filter((row) => row.id !== item.id));
                    Message.success(`Archived ${item.name}`);
                  }}
                >
                  Archive
                </MpButton>
              }
            >
              <MpCard
                title={item.name}
                subtitle={`${item.id} · ${item.region} · Lead: ${item.owner}`}
                titleAction={
                  <MpTag size="sm" color={item.status === "online" ? "green" : "orange"}>
                    {item.status === "online" ? "Online" : "Maintenance"}
                  </MpTag>
                }
                footer={
                  <MpSpace align="center">
                    {detailHref && (
                      <a className="ds-md-link" data-docs-link href={detailHref(item.id)}>
                        Archive
                      </a>
                    )}
                    <MpButton size="sm" variant="outline" onClick={() => setEditing({ ...item })}>
                      Edit
                    </MpButton>
                  </MpSpace>
                }
              />
            </MpSwipeCell>
          ))}
        </MpSpace>
      )}

      <MpPopup open={!!editing} placement="bottom" onOpenChange={(open) => !open && setEditing(null)}>
        {editing && (
          <MpCard
            title={`Edit Station · ${editing.id}`}
            footer={
              <MpSpace direction="column" block size="xs">
                <MpButton status="primary" variant="default" block onClick={saveEdit}>
                  Save Station
                </MpButton>
                <MpButton variant="outline" block onClick={() => setEditing(null)}>
                  Cancel
                </MpButton>
              </MpSpace>
            }
          >
            <MpForm layout="horizontal" labelColFlex="5.5rem" itemDivider>
              <MpFormItem label="Name" required>
                <MpInput
                  aria-label="Station Name"
                  variant="standard"
                  value={editing.name}
                  placeholder="Enter station name"
                  onValueChange={(val) => setEditing({ ...editing, name: val ?? "" })}
                />
              </MpFormItem>
              <MpFormItem label="Owner">
                <MpInput
                  aria-label="Owner"
                  variant="standard"
                  value={editing.owner}
                  onValueChange={(val) => setEditing({ ...editing, owner: val ?? "" })}
                />
              </MpFormItem>
              <MpFormItem label="Status">
                <MpRadioGroup
                  aria-label="Sheet operating status"
                  editMode="direct"
                  variant="enclosed"
                  size="sm"
                  value={editing.status}
                  options={[
                    { label: "Online", value: "online" },
                    { label: "Maintenance", value: "maintenance" },
                  ]}
                  onValueChange={(val) => setEditing({ ...editing, status: val as StationItem["status"] })}
                />
              </MpFormItem>
            </MpForm>
          </MpCard>
        )}
      </MpPopup>
    </MpSpace>
  );
}
