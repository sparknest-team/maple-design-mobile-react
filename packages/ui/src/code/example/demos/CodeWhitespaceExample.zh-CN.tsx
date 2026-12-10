import { useState } from "react";

const source = "\n  <status>包裹已到站 & 请在营业时间内取件</status>\n";

export default function CodeWhitespaceExample() {
  const [trim, setTrim] = useState(true);

  return (
    <section aria-label="纯文本与空白字符">
      <MpSpace direction="column" size="sm">
        <MpCheckbox checked={trim} onValueChange={value => setTrim(value === true)}>移除首尾空白</MpCheckbox>
        <MpCode aria-label="纯文本文档" code={source} trim={trim} />
      </MpSpace>
    </section>
  );
}
