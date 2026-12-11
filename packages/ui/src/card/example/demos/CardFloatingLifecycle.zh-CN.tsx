import { useState } from "react";
import { zhCN } from "@maple-design/ui-react/locale";

export default function CardFloatingLifecycle() {
  const [active, setActive] = useState(true);
  const [mounted, setMounted] = useState(true);
  const [floating, setFloating] = useState(false);
  const [ripple, setRipple] = useState(true);
  const [animate, setAnimate] = useState(true);
  return (
    <MpLocaleProvider locale="zh-CN" messages={{ "zh-CN": zhCN }}>
      <section>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          <button type="button" onClick={() => setFloating(value => !value)}>切换浮层</button>
          <button type="button" onClick={() => setActive(value => !value)}>{active ? "暂时隐藏" : "恢复卡片"}</button>
          <button type="button" onClick={() => setMounted(value => !value)}>{mounted ? "卸载卡片" : "重新挂载"}</button>
          <label><input type="checkbox" checked={ripple} onChange={event => setRipple(event.target.checked)} /> 等待水波</label>
          <label><input type="checkbox" checked={animate} onChange={event => setAnimate(event.target.checked)} /> 启用动画</label>
        </div>
        <div hidden={!active}>
          {mounted && <MpCard title="浮层生命周期" floating={active && floating} onFloatingChange={setFloating}
            ripple={ripple} floatingDuration={animate ? 250 : 0}
            floatingContent={
              <div>
                <label>草稿备注 <input defaultValue="等待复核" /></label>{" "}
                <button type="button" onClick={() => setActive(false)}>暂时隐藏</button>{" "}
                <button type="button" onClick={() => setMounted(false)}>卸载卡片</button>
              </div>
            }>
            打开浮层检查草稿和焦点。
          </MpCard>}
        </div>
      </section>
    </MpLocaleProvider>
  );
}
