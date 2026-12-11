import { zhCN } from "@maple-design/ui-react/locale";

export default function CardHoverable() {
  return (
    <MpLocaleProvider locale="zh-CN" messages={{ "zh-CN": zhCN }}>
      <MpCard hoverable style={{ width: "100%", maxWidth: 360 }} title="本周任务" subtitle="待复核">
        复核配送地址和交付时间。
      </MpCard>
    </MpLocaleProvider>
  );
}
