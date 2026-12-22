import { useState } from "react";

const options = [{ label: "北区站点", value: "north" }];
const emptyTextValues = ["", "unassigned"];

export default function FieldEmptyPolicy() {
  const [location, setLocation] = useState("unassigned");
  const [note, setNote] = useState<string | null | undefined>("unassigned");
  const [amount, setAmount] = useState<number | null | undefined>(0);
  const [query, setQuery] = useState<string | null | undefined>("unassigned");
  const [saved, setSaved] = useState("");

  return (
    <section aria-label="表单字段空值覆盖">
      <MpForm model={{ location, note, amount, query }} emptyValues={[null]}
        onSubmitSuccess={() => setSaved([location, note, amount, query].join(" / "))}>
        <MpForm.Item field="location" label="取件点" required validateTrigger={[]}>
          <MpSelect options={options} value={location} onValueChange={next => setLocation(typeof next === "string" ? next : "")} editMode="direct"
            emptyValues={emptyTextValues} emptyValue="unassigned" clearable />
        </MpForm.Item>
        <MpForm.Item field="note" label="取件说明" required validateTrigger={[]}>
          <MpTextarea value={note} onValueChange={setNote} emptyValues={emptyTextValues} emptyValue="unassigned" clearable />
        </MpForm.Item>
        <MpForm.Item field="amount" label="包裹数量" required validateTrigger={[]}>
          <MpInputNumber value={amount} onValueChange={setAmount} min={0} emptyValues={[0]} emptyValue={0} clearable />
        </MpForm.Item>
        <MpForm.Item field="query" label="搜索词" required validateTrigger={[]}>
          <MpSearch value={query} onValueChange={setQuery} emptyValues={emptyTextValues} emptyValue="unassigned" clearable />
        </MpForm.Item>
        <MpSpace wrap>
          <MpButton size="sm" onClick={() => {
            setLocation("north"); setNote("抵达后联系"); setAmount(2); setQuery("北区");
          }}>填写默认信息</MpButton>
          <MpButton size="sm" onClick={() => {
            setLocation("unassigned"); setNote("unassigned"); setAmount(0); setQuery("unassigned"); setSaved("");
          }}>写入空值</MpButton>
          <MpButton size="sm" htmlType="submit">保存取件信息</MpButton>
        </MpSpace>
      </MpForm>
      <p>已保存取件信息 <output>{saved}</output></p>
    </section>
  );
}
