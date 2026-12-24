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
          aria-label="显示徽标"
        />
        <MpButton onClick={() => setContent((value) => value + 1)}>
          增加
        </MpButton>
        <MpButton onClick={() => setContent((value) => Math.max(0, value - 1))}>
          减少
        </MpButton>
      </MpSpace>
      <MpBadge content={0} show={show} showZero description="showZero 开启" />
      <MpBadge
        content={0}
        show={show}
        showZero={false}
        description="showZero 关闭"
      />
      <MpBadge content={content} show={show} description="消息" />
      <MpBadge content={content} show={show} dot description="动态" />
    </MpSpace>
  );
}
