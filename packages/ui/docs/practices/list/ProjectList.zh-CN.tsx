import { useMemo, useState } from "react";
import { Message } from "@maple-design/ui-react";

interface StationItem {
  id: string;
  name: string;
  region: string;
  owner: string;
  status: "运行中" | "维护中" | "建设中";
}

const initialItems: StationItem[] = [
  { id: "ST-201", name: "上海虹桥枢纽换电站", region: "华东", owner: "孟帅", status: "运行中" },
  { id: "ST-202", name: "苏州工业园超充站", region: "华东", owner: "吴甲明", status: "维护中" },
  { id: "ST-203", name: "深圳湾科技园换电站", region: "华南", owner: "陈琳", status: "运行中" },
  { id: "ST-204", name: "广州琶洲会展超充站", region: "华南", owner: "孟帅", status: "建设中" },
];

export default function ProjectList({ detailHref }: { detailHref?: (id: string) => string } = {}) {
  const [keyword, setKeyword] = useState("");
  const [activeTab, setActiveTab] = useState("all");
  const [createOpen, setCreateOpen] = useState(false);
  const [draft, setDraft] = useState({ name: "", region: "华东", owner: "孟帅" });
  const [items, setItems] = useState(initialItems);

  const filtered = useMemo(
    () =>
      items.filter((item) => {
        const kw = keyword.trim();
        const hitKw = !kw || item.name.includes(kw) || item.id.includes(kw) || item.owner.includes(kw);
        const hitTab = activeTab === "all" || item.status === activeTab;
        return hitKw && hitTab;
      }),
    [items, keyword, activeTab],
  );

  function createStation() {
    if (!draft.name.trim()) {
      Message.warning("请填写场站名称");
      return;
    }
    setItems((prev) => [
      {
        id: `ST-${201 + prev.length}`,
        name: draft.name.trim(),
        region: draft.region,
        owner: draft.owner,
        status: "建设中",
      },
      ...prev,
    ]);
    setDraft((prev) => ({ ...prev, name: "" }));
    setCreateOpen(false);
    Message.success("已新建场站");
  }

  function archiveItem(id: string) {
    setItems((prev) => prev.filter((i) => i.id !== id));
    Message.info(`已归档 ${id}`);
  }

  return (
    <MpSpace direction="column" block size="md">
      <MpCard>
        <MpPageHeader
          title="场站移动台账列表"
          showBack={false}
          extra={
            <MpButton size="sm" status="primary" variant="default" onClick={() => setCreateOpen(true)}>
              新建场站
            </MpButton>
          }
        >
          支持关键词检索、状态标签切换与左滑卡片快捷归档
        </MpPageHeader>
      </MpCard>

      <MpSearch
        aria-label="搜索场站"
        value={keyword}
        placeholder="搜索站名、编号或负责人"
        onValueChange={(val) => setKeyword(val ?? "")}
      />

      <MpTabs
        value={activeTab}
        tabListAriaLabel="场站状态"
        hideContent
        onValueChange={(val) => setActiveTab(String(val))}
      >
        <MpTabPane name="all" title="全部" />
        <MpTabPane name="运行中" title="运行中" />
        <MpTabPane name="维护中" title="维护中" />
        <MpTabPane name="建设中" title="建设中" />
      </MpTabs>

      {filtered.length === 0 ? (
        <MpEmpty description="没有匹配的场站记录" />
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
                  归档
                </MpButton>
              }
            >
              <MpCard
                title={item.name}
                subtitle={`${item.id} · ${item.region} · 负责人 ${item.owner}`}
                titleAction={
                  <MpTag
                    color={item.status === "运行中" ? "green" : item.status === "维护中" ? "orange" : "blue"}
                    size="sm"
                  >
                    {item.status}
                  </MpTag>
                }
                footer={
                  detailHref ? (
                    <MpLink data-docs-link href={detailHref(item.id)} status="primary" size="sm">
                      查看详情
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
          title="快速新建场站"
          footer={
            <MpSpace direction="column" block size="xs">
              <MpButton status="primary" variant="default" block onClick={createStation}>
                保存场站
              </MpButton>
              <MpButton variant="outline" block onClick={() => setCreateOpen(false)}>
                取消
              </MpButton>
            </MpSpace>
          }
        >
          <MpForm model={draft} layout="horizontal" labelColFlex="4.8rem" itemDivider>
            <MpFormItem label="场站名称" required>
              <MpInput
                aria-label="场站名称"
                value={draft.name}
                variant="standard"
                placeholder="请输入场站名称"
                onValueChange={(val) => setDraft({ ...draft, name: val ?? "" })}
              />
            </MpFormItem>
            <MpFormItem label="所属片区">
              <MpRadioGroup
                aria-label="所属片区"
                editMode="direct"
                value={draft.region}
                variant="enclosed"
                size="sm"
                options={[
                  { label: "华东", value: "华东" },
                  { label: "华南", value: "华南" },
                ]}
                onValueChange={(val) => setDraft({ ...draft, region: String(val ?? "华东") })}
              />
            </MpFormItem>
          </MpForm>
        </MpCard>
      </MpPopup>
    </MpSpace>
  );
}
