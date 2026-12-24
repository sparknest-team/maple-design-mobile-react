import { useState } from "react";

export default function TagDemo() {
  const [show, setShow] = useState(true);
  const [tags, setTags] = useState(["标签 1", "标签 2", "标签 3"]);
  return (
    <MpSpace wrap size={["2.666vmin", "2.666vmin"]}>
      <MpTag
        show={show}
        onShowChange={setShow}
        closable
        closeButtonAriaLabel="移除标签"
        status="primary"
      >
        标签
      </MpTag>
      {tags.map((tag) => (
        <MpTag
          key={tag}
          closable
          shape="pill"
          status="info"
          onClose={() =>
            setTags((previous) => previous.filter((item) => item !== tag))
          }
        >
          {tag}
        </MpTag>
      ))}
    </MpSpace>
  );
}
