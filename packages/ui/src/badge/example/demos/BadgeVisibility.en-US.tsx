import { useState } from "react";

export default function BadgeVisibility() {
  const [show, setShow] = useState(true);
  const [content, setContent] = useState(1);
  return (
    <MpSpace direction="column">
      <MpSpace wrap>
        <MpSwitch
          value={show}
          onValueChange={(value) => setShow(value === true)}
          aria-label="Show badge"
        />
        <MpButton onClick={() => setContent((value) => value + 1)}>
          Add
        </MpButton>
        <MpButton onClick={() => setContent((value) => Math.max(0, value - 1))}>
          Subtract
        </MpButton>
      </MpSpace>
      <MpBadge content={0} show={show} showZero description="show-zero true" />
      <MpBadge
        content={0}
        show={show}
        showZero={false}
        description="show-zero false"
      />
      <MpBadge content={content} show={show} description="Messages" />
      <MpBadge content={content} show={show} dot description="Activity" />
    </MpSpace>
  );
}
