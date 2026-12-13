import { useState } from "react";

export default function TagDemo() {
  const [show, setShow] = useState(true);
  const [tags, setTags] = useState(["Tag 1", "Tag 2", "Tag 3"]);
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
