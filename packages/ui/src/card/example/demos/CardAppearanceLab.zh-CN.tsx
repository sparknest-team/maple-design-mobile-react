import { zhCN } from "@maple-design/ui-react/locale";

export default function CardAppearanceLab() {
  return (
    <MpLocaleProvider locale="zh-CN" messages={{ "zh-CN": zhCN }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(155px, 1fr))", gap: 12 }}>
        <MpCard title="默认" variant="default" elevation={2}>使用阴影区分层级。</MpCard>
        <MpCard title="轮廓" variant="outline">边框定义外沿。</MpCard>
        <MpCard title="色调" variant="tonal">色调强调正文区域。</MpCard>
      </div>
    </MpLocaleProvider>
  );
}
