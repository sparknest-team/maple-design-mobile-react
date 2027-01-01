import { useState } from "react";
import type { PeopleSelectProps, PeopleSelectValue } from "@maple-design/ui-react/people-select";

const people = Array.from({ length: 20 }, (_, index) => {
  const number = String(index + 1).padStart(2, "0");
  return { value: `demo-${number}`, label: `测试人员 ${number}（demo-${number}）` };
});

const loadPeople: Extract<PeopleSelectProps["options"], (...args: never[]) => unknown> = async (query, { signal }) => {
  const keyword = query.trim().toLowerCase();
  if (!keyword) {
    return [];
  }

  await new Promise<void>((resolve) => setTimeout(resolve, 150));
  if (signal.aborted) {
    return [];
  }

  return people.filter((person) => person.label.toLowerCase().includes(keyword));
};

export default function PopupSearch() {
  const [open, setOpen] = useState(false);
  const [personId, setPersonId] = useState<PeopleSelectValue>(null);
  const [reason, setReason] = useState("");

  return (
    <>
      <MpButton onClick={() => setOpen(true)}>打开人员搜索弹层</MpButton>

      <MpPopup open={open} onOpenChange={setOpen} placement="bottom" lockScroll>
        <section style={{ display: "grid", gap: 16, padding: 16, textAlign: "start" }}>
          <h3 style={{ margin: 0 }}>改派处理人</h3>
          <p style={{ margin: 0 }}>输入「测试」可查到 20 条模拟人员。</p>
          <MpPeopleSelect
            value={personId}
            onChange={setPersonId}
            editMode="direct"
            options={loadPeople}
            searchDelay={0}
            aria-label="新处理人"
            placeholder="搜索测试人员"
          />
          <MpTextarea
            value={reason}
            onChange={(next) => setReason(next ?? "")}
            editMode="direct"
            rows={3}
            aria-label="改派原因"
            placeholder="填写改派原因"
          />
          <output aria-live="polite">已选人员 ID {(typeof personId === "string" && personId) || "未选择"}</output>
          <MpButton onClick={() => setOpen(false)}>关闭</MpButton>
        </section>
      </MpPopup>
    </>
  );
}
