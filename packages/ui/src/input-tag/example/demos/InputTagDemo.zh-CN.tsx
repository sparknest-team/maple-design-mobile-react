import { useState } from "react";
import type { InputTagValue } from "@maple-design/ui-react/input-tag";

export default function DeliveryCities() {
  const [cities, setCities] = useState<InputTagValue>(["上海"]);
  const [query, setQuery] = useState("");
  const [dialog, setDialog] = useState(false);

  return (
    <MpSpace direction="column" style={{ width: "100%" }} size={12}>
      <MpCheckbox checked={dialog} onValueChange={checked => setDialog(Boolean(checked))}>
        在弹层中编辑
      </MpCheckbox>
      <MpInputTag
        aria-label="配送城市"
        placeholder="搜索或添加城市"
        hint={false}
        editMode={dialog ? "popup" : "direct"}
        value={cities}
        onValueChange={setCities}
        inputValue={query}
        onInputValueChange={setQuery}
        clearable
        uniqueValue
        options={[{ isGroup: true, label: "华东", options: ["上海", "杭州", "苏州"] }]}
      />
      <div>
        <MpButton
          size="sm"
          variant="outline"
          onMouseDown={event => event.preventDefault()}
          onClick={() => setQuery("杭州")}
        >
          搜索杭州
        </MpButton>
      </div>
    </MpSpace>
  );
}
