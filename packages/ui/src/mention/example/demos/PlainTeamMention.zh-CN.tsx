import { useState } from "react";

const options = ["Bytedance", "Bytedesign", "Bytenumner"];

export default function PlainTeamMention() {
  const [value, setValue] = useState<string | null>("");
  const [text, setText] = useState<string | null>("");
  return (
    <MpSpace direction="column" size="lg" style={{ width: "100%" }}>
      <MpMention
        value={value}
        onValueChange={setValue}
        options={options}
        placeholder="输入内容，键入 @ 提及"
        aria-label="单行提及输入"
      />
      <MpMention
        value={text}
        onValueChange={setText}
        options={options}
        type="textarea"
        placeholder="输入内容，键入 @ 提及"
        aria-label="多行提及输入"
      />
    </MpSpace>
  );
}
