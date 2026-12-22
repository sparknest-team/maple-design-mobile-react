import { useRef } from "react";
import type { SignatureInstance } from "@maple-design/ui-react/signature";

export default function SignatureStrokeStyle() {
  const blue = useRef<SignatureInstance>(null);
  const red = useRef<SignatureInstance>(null);

  return <section>
    <p>通过属性设置蓝色笔迹</p>
    <MpSignature ref={blue} strokeStyle="#1768bd" lineWidth={5} role="img" aria-label="通过属性设置蓝色笔迹" />
    <p>继承文字颜色的红色笔迹</p>
    <MpSignature ref={red} style={{color: "#ba2429"}} lineWidth="0.75" role="img" aria-label="继承文字颜色的红色笔迹" />
    <MpButton size="sm" onClick={() => { blue.current?.reset(); red.current?.reset(); }}>清空两块签名板</MpButton>
  </section>;
}
