import { useRef } from "react";
import type { SignatureInstance } from "@maple-design/ui-react/signature";

export default function SignatureStrokeStyle() {
  const blue = useRef<SignatureInstance>(null);
  const red = useRef<SignatureInstance>(null);

  return <section>
    <p>Blue with an explicit stroke color</p>
    <MpSignature ref={blue} strokeStyle="#1768bd" lineWidth={5} role="img" aria-label="Blue with an explicit stroke color" />
    <p>Red from the text color</p>
    <MpSignature ref={red} style={{color: "#ba2429"}} lineWidth="0.75" role="img" aria-label="Red from the text color" />
    <button type="button" onClick={() => { blue.current?.reset(); red.current?.reset(); }}>Clear both pads</button>
  </section>;
}
