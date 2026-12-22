import { useState } from "react";

const unassigned = "未分配";
const emptyTextValues = ["", unassigned];
const emptyCodes = ["", "000000"];

export default function AssignmentFieldEmptyPolicy() {
  const [destination, setDestination] = useState<string | null>(unassigned);
  const [note, setNote] = useState<string | null>(unassigned);
  const [code, setCode] = useState<string | null>("000000");
  const [saved, setSaved] = useState(false);

  return (
    <section aria-label="配送字段空值规则">
      <MpForm model={{ destination, note, code }} emptyValues={[null]}
        onSubmitSuccess={() => setSaved(true)}>
        <MpForm.Item field="destination" label="配送地点" required validateTrigger={[]}>
          <MpAutoComplete aria-label="配送地点" value={destination} onValueChange={setDestination}
            editMode="direct" options={["北区仓库"]} emptyValues={emptyTextValues} />
        </MpForm.Item>
        <MpForm.Item field="note" label="配送备注" required validateTrigger={[]}>
          <MpMention aria-label="配送备注" value={note} onValueChange={setNote}
            editMode="direct" options={["配送员"]} emptyValues={emptyTextValues} />
        </MpForm.Item>
        <MpForm.Item field="code" label="取件码" required validateTrigger={[]}>
          <MpVerificationCode aria-label="取件码" value={code} onValueChange={setCode}
            editMode="direct" emptyValues={emptyCodes} />
        </MpForm.Item>
        <MpButton htmlType="submit">保存配送信息</MpButton>
      </MpForm>
      <p>保存状态 <output>{saved ? "已保存" : "待填写"}</output></p>
    </section>
  );
}
