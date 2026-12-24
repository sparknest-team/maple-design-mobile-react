import { useMemo, useState } from "react";
import { Message } from "@maple-design/ui-react";

interface StationItem {
  id: string;
  name: string;
  region: string;
  owner: string;
  status: "Online" | "Maintenance" | "Building";
}

const initialItems: StationItem[] = [
  { id: "ST-201", name: "Shanghai Hongqiao Swap Hub", region: "East", owner: "Liam", status: "Online" },
  { id: "ST-202", name: "Suzhou Industrial Park Supercharger", region: "East", owner: "Noah", status: "Maintenance" },
  { id: "ST-203", name: "Shenzhen Bay Tech Swap Hub", region: "South", owner: "Emma", status: "Online" },
  { id: "ST-204", name: "Guangzhou Pazhou Expo Supercharger", region: "South", owner: "Liam", status: "Building" },
];

export default function ProjectList({ detailHref }: { detailHref?: (id: string) => string } = {}) {
  const [keyword, setKeyword] = useState("");
  const [activeTab, setActiveTab] = useState("all");
  const [createOpen, setCreateOpen] = useState(false);
  const [draft, setDraft] = useState({ name: "", region: "East", owner: "Liam" });
  const [items, setItems] = useState(initialItems);

  const filtered = useMemo(
    () =>
      items.filter((item) => {
        const kw = keyword.trim().toLowerCase();
        const hitKw =
          !kw ||
          item.name.toLowerCase().includes(kw) ||
          item.id.toLowerCase().includes(kw) ||
          item.owner.toLowerCase().includes(kw);
        const hitTab = activeTab === "all" || item.status === activeTab;
        return hitKw && hitTab;
      }),
    [items, keyword, activeTab],
  );

  function createStation() {
    if (!draft.name.trim()) {
      Message.warning("Enter a station name");
      return;
    }
    setItems((prev) => [
      {
        id: `ST-${201 + prev.length}`,
        name: draft.name.trim(),
        region: draft.region,
        owner: draft.owner,
        status: "Building",
      },
      ...prev,
    ]);
    setDraft((prev) => ({ ...prev, name: "" }));
    setCreateOpen(false);
    Message.success("Station created");
  }

  function archiveItem(id: string) {
    setItems((prev) => prev.filter((i) => i.id !== id));
    Message.info(`Archived ${id}`);
  }

  return (
    <MpSpace direction="column" block size="md">
      <MpCard>
        <MpPageHeader
          title="Mobile Station Ledger"
          showBack={false}
          extra={
            <MpButton size="sm" status="primary" variant="default" onClick={() => setCreateOpen(true)}>
              New Station
            </MpButton>
          }
        >
          Keyword search, status tabs, and swipe-left quick archiving
        </MpPageHeader>
      </MpCard>

      <MpSearch
        aria-label="Search stations"
        value={keyword}
        placeholder="Search station name, ID, or owner"
        onValueChange={(val) => setKeyword(val ?? "")}
      />

      <MpTabs
        value={activeTab}
        tabListAriaLabel="Station status"
        hideContent
        onValueChange={(val) => setActiveTab(String(val))}
      >
        <MpTabPane name="all" title="All" />
        <MpTabPane name="Online" title="Online" />
        <MpTabPane name="Maintenance" title="Maintenance" />
        <MpTabPane name="Building" title="Building" />
      </MpTabs>

      {filtered.length === 0 ? (
        <MpEmpty description="No matching station records" />
      ) : (
        <MpSpace direction="column" block size="sm">
          {filtered.map((item) => (
            <MpSwipeCell
              key={item.id}
              name={item.id}
              right={
                <MpButton
                  status="danger"
                  style={{ height: "100%", borderRadius: 0 }}
                  onClick={() => archiveItem(item.id)}
                >
                  Archive
                </MpButton>
              }
            >
              <MpCard
                title={item.name}
                subtitle={`${item.id} · ${item.region} · Owner ${item.owner}`}
                titleAction={
                  <MpTag
                    color={item.status === "Online" ? "green" : item.status === "Maintenance" ? "orange" : "blue"}
                    size="sm"
                  >
                    {item.status}
                  </MpTag>
                }
                footer={
                  detailHref ? (
                    <MpLink data-docs-link href={detailHref(item.id)} status="primary" size="sm">
                      View Details
                    </MpLink>
                  ) : undefined
                }
              />
            </MpSwipeCell>
          ))}
        </MpSpace>
      )}

      <MpPopup open={createOpen} placement="bottom" onOpenChange={setCreateOpen}>
        <MpCard
          title="Quick Create Station"
          footer={
            <MpSpace direction="column" block size="xs">
              <MpButton status="primary" variant="default" block onClick={createStation}>
                Save Station
              </MpButton>
              <MpButton variant="outline" block onClick={() => setCreateOpen(false)}>
                Cancel
              </MpButton>
            </MpSpace>
          }
        >
          <MpForm model={draft} layout="horizontal" labelColFlex="5rem" itemDivider>
            <MpFormItem label="Station Name" required>
              <MpInput
                aria-label="Station Name"
                value={draft.name}
                variant="standard"
                placeholder="Enter station name"
                onValueChange={(val) => setDraft({ ...draft, name: val ?? "" })}
              />
            </MpFormItem>
            <MpFormItem label="Region">
              <MpRadioGroup
                aria-label="Region"
                editMode="direct"
                value={draft.region}
                variant="enclosed"
                size="sm"
                options={[
                  { label: "East", value: "East" },
                  { label: "South", value: "South" },
                ]}
                onValueChange={(val) => setDraft({ ...draft, region: String(val ?? "East") })}
              />
            </MpFormItem>
          </MpForm>
        </MpCard>
      </MpPopup>
    </MpSpace>
  );
}
