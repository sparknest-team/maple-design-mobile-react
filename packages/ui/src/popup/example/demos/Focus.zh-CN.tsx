import { useState } from "react";

export default function Focus() {
  const [outer, setOuter] = useState(false);
  const [inner, setInner] = useState(false);
  return (
    <section>
      <MpButton size="sm" onClick={() => setOuter(true)}>打开配送设置</MpButton>
      <MpPopup open={outer} onOpenChange={setOuter} aria-label="配送设置">
        {({ close }) => (
          <section style={{ padding: 24 }}>
            <label>配送备注 <MpInput editMode="direct" defaultValue="" /></label>
            <MpButton size="sm" onClick={() => setInner(true)}>打开配送说明</MpButton>
            <MpButton size="sm" onClick={() => void close()}>关闭弹层</MpButton>
            <MpPopup open={inner} onOpenChange={setInner} aria-label="配送说明" placement="bottom">
              {({ close: dismiss }) => <section style={{ padding: 24 }}>
                <MpButton size="sm" onClick={() => void dismiss()}>返回配送设置</MpButton>
              </section>}
            </MpPopup>
          </section>
        )}
      </MpPopup>
    </section>
  );
}
