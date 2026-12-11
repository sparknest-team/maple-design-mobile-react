import { zhCN } from "@maple-design/ui-react/locale";

export default function CardBasics() {
  return (
    <MpLocaleProvider locale="zh-CN" messages={{ "zh-CN": zhCN }}>
      <MpCard title="配送信息" subtitle="本周五送达" headingLevel={3}>
        前台会在送达时通知你。
      </MpCard>
    </MpLocaleProvider>
  );
}
