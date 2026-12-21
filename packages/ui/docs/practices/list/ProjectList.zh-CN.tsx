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
  { id: "ST-101", name: "上海虹桥枢纽超充站", region: "华东电网", owner: "孟帅", status: "online" },
  { id: "ST-102", name: "深圳南山科技园换电站", region: "华南电网", owner: "林悦", status: "online" },
  { id: "ST-103", name: "北京亦庄重卡补能港", region: "华北电网", owner: "周凯", status: "maintenance" },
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
    Message.success("场站资料已更新");
  }

  return (
    <MpSpace direction="column" block size="md">
      <MpCard>
        <MpPageHeader
          title="场站资产移动检索"
          footer={
            <MpButton
              size="sm"
              status="primary"
              variant="default"
              onClick={() =>
                setEditing({
                  id: `ST-${104 + items.length}`,
                  name: "",
                  region: "华东电网",
                  owner: "孟帅",
                  status: "online",
                })
              }
            >
              新建场站
            </MpButton>
          }
        >
          支持关键词即时过滤、左滑归档与底部半屏弹层原位编辑
        </MpPageHeader>
      </MpCard>

      <MpSearch
        aria-label="搜索场站"
        value={keyword}
        placeholder="搜索场站名称或编号"
        clearable
        onValueChange={(val) => setKeyword(val ?? "")}
      />

      <MpRadioGroup
        aria-label="运行状态筛选"
        editMode="direct"
        variant="enclosed"
        size="sm"
        value={status}
        options={[
          { label: "全部场站", value: "all" },
          { label: "在网运行", value: "online" },
          { label: "维护锁止", value: "maintenance" },
        ]}
        onValueChange={(val) => setStatus(val as typeof status)}
      />

      {visible.length === 0 ? (
        <MpCard>
          <MpEmpty description="未找到匹配的场站记录">
            <MpButton size="sm" variant="outline" onClick={() => { setKeyword(""); setStatus("all"); }}>
              清空筛选条件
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
                    Message.success(`已归档 ${item.name}`);
                  }}
                >
                  归档
                </MpButton>
              }
            >
              <MpCard
                title={item.name}
                subtitle={`${item.id} · ${item.region} · 负责人：${item.owner}`}
                titleAction={
                  <MpTag size="sm" color={item.status === "online" ? "green" : "orange"}>
                    {item.status === "online" ? "在网运行" : "维护锁止"}
                  </MpTag>
                }
                footer={
                  <MpSpace align="center">
                    {detailHref && (
                      <a className="ds-md-link" data-docs-link href={detailHref(item.id)}>
                        查看档案
                      </a>
                    )}
                    <MpButton size="sm" variant="outline" onClick={() => setEditing({ ...item })}>
                      编辑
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
            title={`编辑场站 · ${editing.id}`}
            footer={
              <MpSpace direction="column" block size="xs">
                <MpButton status="primary" variant="default" block onClick={saveEdit}>
                  保存场站资料
                </MpButton>
                <MpButton variant="outline" block onClick={() => setEditing(null)}>
                  取消
                </MpButton>
              </MpSpace>
            }
          >
            <MpForm layout="horizontal" labelColFlex="5rem" itemDivider>
              <MpFormItem label="场站名称" required>
                <MpInput
                  aria-label="场站名称"
                  variant="standard"
                  value={editing.name}
                  placeholder="请输入场站名称"
                  onValueChange={(val) => setEditing({ ...editing, name: val ?? "" })}
                />
              </MpFormItem>
              <MpFormItem label="负责人">
                <MpInput
                  aria-label="负责人"
                  variant="standard"
                  value={editing.owner}
                  onValueChange={(val) => setEditing({ ...editing, owner: val ?? "" })}
                />
              </MpFormItem>
              <MpFormItem label="运行状态">
                <MpRadioGroup
                  aria-label="弹层运行状态"
                  editMode="direct"
                  variant="enclosed"
                  size="sm"
                  value={editing.status}
                  options={[
                    { label: "在网运行", value: "online" },
                    { label: "维护锁止", value: "maintenance" },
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
