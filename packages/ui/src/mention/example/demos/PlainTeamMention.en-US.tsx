import { useState } from "react";

const options = ["Bytedance", "Bytedesign", "Bytenumner"];

export default function PlainTeamMention() {
  const [value, setValue] = useState<string | null>("");
  const [text, setText] = useState<string | null>("");
  return (
    <MpSpace direction="column" size="lg" style={{ width: "100%" }}>
      <MpMention
        value={value}
        onChange={setValue}
        options={options}
        placeholder="enter something"
        aria-label="Single-line mention"
      />
      <MpMention
        value={text}
        onChange={setText}
        options={options}
        type="textarea"
        placeholder="enter something"
        aria-label="Multiline mention"
      />
    </MpSpace>
  );
}
