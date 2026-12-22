import { useState } from "react";
import { useLazyRef } from "@maple-design/ui-react/lazy";

const image = "data:image/svg+xml," + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 60"><rect width="100" height="60" fill="#356553"/><path d="M0 40 100 20" stroke="white" stroke-width="3"/></svg>',
);

export default function LazyBackground() {
  const [visible, setVisible] = useState(false);
  const background = useLazyRef<HTMLDivElement>(image, "background-image");
  return (
    <section>
      <MpButton size="sm" aria-expanded={visible} onClick={() => setVisible(value => !value)}>
        {visible ? "Hide background" : "Show background"}
      </MpButton>
      <div hidden={!visible}>
        <div
          ref={background}
          role="img"
          aria-label="Green fabric swatch"
          style={{ width: 100, height: 60, backgroundSize: "cover" }}
        />
      </div>
    </section>
  );
}
