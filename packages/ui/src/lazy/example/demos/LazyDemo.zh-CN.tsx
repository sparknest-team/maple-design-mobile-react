import { useState } from "react";

function swatch(color: string) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 60"><rect width="100" height="60" fill="${color}"/><path d="M0 40 100 20" stroke="white" stroke-width="3"/></svg>`;
  return "data:image/svg+xml," + encodeURIComponent(svg);
}
export default function FabricSwatches() {
  const [blue, setBlue] = useState(false);
  const src = swatch(blue ? "#416983" : "#97714b");
  return (
    <section>
      <MpButton size="sm" onClick={() => setBlue(value => !value)}>
        切换色样
      </MpButton>
      <MpLazy src={src}>
        {(ref) => <img ref={ref} alt="面料色样" width={100} height={60} />}
      </MpLazy>
    </section>
  );
}
