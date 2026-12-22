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
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center" }}>
          <MpButton size="sm" onClick={() => setFloating(value => !value)}>切换浮层</MpButton>
          <MpButton size="sm" onClick={() => setActive(value => !value)}>{active ? "暂时隐藏" : "恢复卡片"}</MpButton>
          <MpButton size="sm" onClick={() => setMounted(value => !value)}>{mounted ? "卸载卡片" : "重新挂载"}</MpButton>
          <MpCheckbox checked={ripple} onValueChange={next => setRipple(next === true)}>等待水波</MpCheckbox>
          <MpCheckbox checked={animate} onValueChange={next => setAnimate(next === true)}>启用动画</MpCheckbox>
        </div>
        <div hidden={!active}>
          {mounted && <MpCard title="浮层生命周期" floating={active && floating} onFloatingChange={setFloating}
            ripple={ripple} floatingDuration={animate ? 250 : 0}
            floatingContent={
              <div>
                <label>草稿备注 <MpInput editMode="direct" defaultValue="等待复核" /></label>{" "}
                <MpButton size="sm" onClick={() => setActive(false)}>暂时隐藏</MpButton>{" "}
                <MpButton size="sm" onClick={() => setMounted(false)}>卸载卡片</MpButton>
              </div>
            }>
            打开浮层检查草稿和焦点。
          </MpCard>}
        </div>
      </section>
    </MpLocaleProvider>
  );
}
