import { useState } from "react";

export default function Focus() {
  const [outer, setOuter] = useState(false);
  const [inner, setInner] = useState(false);
  return (
    <section>
      <button type="button" onClick={() => setOuter(true)}>打开配送设置</button>
      <MpPopup open={outer} onOpenChange={setOuter} aria-label="配送设置">
        {({ close }) => (
          <section style={{ padding: 24 }}>
            <label>配送备注 <input defaultValue="" /></label>
            <button type="button" onClick={() => setInner(true)}>打开配送说明</button>
            <button type="button" onClick={() => void close()}>关闭弹层</button>
            <MpPopup open={inner} onOpenChange={setInner} aria-label="配送说明" placement="bottom">
              {({ close: dismiss }) => <section style={{ padding: 24 }}>
                <button type="button" onClick={() => void dismiss()}>返回配送设置</button>
              </section>}
            </MpPopup>
          </section>
        )}
      </MpPopup>
    </section>
  );
}
