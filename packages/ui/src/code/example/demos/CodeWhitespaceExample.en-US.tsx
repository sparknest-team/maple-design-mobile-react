import { useState } from "react";

const source = "\n  <status>Package ready & Collect during opening hours</status>\n";

export default function CodeWhitespaceExample() {
  const [trim, setTrim] = useState(true);

  return (
    <section aria-label="Plain text and whitespace">
      <MpSpace direction="column" size="sm">
        <MpCheckbox checked={trim} onValueChange={value => setTrim(value === true)}>Trim leading and trailing whitespace</MpCheckbox>
        <MpCode aria-label="Plain source" code={source} trim={trim} />
      </MpSpace>
    </section>
  );
}
