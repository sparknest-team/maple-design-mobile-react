import { useState } from "react";
import { Message } from "@maple-design/ui-react";

interface ManifestItem {
  sn: string;
  name: string;
  status: string;
}

const initialManifest: ManifestItem[] = [
  { sn: "SN-100K-8801", name: "100kWh 长续航电池包 #01", status: "已核销" },
  { sn: "SN-100K-8802", name: "100kWh 长续航电池包 #02", status: "待扫码" },
  { sn: "SN-CBL-3309", name: "液冷超充枪线组件 #09", status: "待扫码" },
];

export default function ProjectWarehouse() {
  const [snInput, setSnInput] = useState("");
  const [sheetOpen, setSheetOpen] = useState(false);
  const [activeSn, setActiveSn] = useState<string | null>(null);
  const [manifest, setManifest] = useState(initialManifest);

  const scannedCount = manifest.filter((m) => m.status === "已核销").length;
  const activeItem = manifest.find((m) => m.sn === activeSn) ?? null;

  function verifySn(code: string) {
    const query = code.trim().toUpperCase();
    if (!query) {
      Message.warning("当前调拨单未找到该序列号");
      return;
    }
    const target = manifest.find((m) => m.sn.includes(query));
    if (!target) {
      Message.warning("当前调拨单未找到该序列号");
      return;
    }
    if (target.status === "已核销") {
      Message.info(`${target.sn} 已核销，请勿重复扫描`);
      return;
    }
    setManifest((prev) => prev.map((m) => (m.sn === target.sn ? { ...m, status: "已核销" } : m)));
    setSnInput("");
    Message.success(`核销成功：${target.sn}`);
  }

  function simulateScan() {
    const next = manifest.find((m) => m.status === "待扫码");
    if (!next) {
      Message.success("本单全部备件均已扫码核销完毕");
      return;
    }
    verifySn(next.sn);
  }

  function openIssue(item: ManifestItem) {
    setActiveSn(item.sn);
    setSheetOpen(true);
  }

  function markIssue(action: { name: string }) {
    if (!activeItem) return;
    setManifest((prev) => prev.map((m) => (m.sn === activeItem.sn ? { ...m, status: action.name } : m)));
    Message.warning(`${activeItem.sn} 已登记：${action.name}`);
  }

  return (
    <MpSpace direction="column" block size="md">
      <MpCard>
        <MpPageHeader
          title="移动仓配扫码核销作业"
          showBack={false}
          footer={
            <MpButton size="sm" status="primary" variant="default" block onClick={simulateScan}>
              模拟现场扫码录入下一件备件
            </MpButton>
          }
        >
          调拨单 TR-501 · 支持 PDA 扫码枪、摄像头扫码与序列号手输补录
        </MpPageHeader>
      </MpCard>

      <MpGrid cols={2} colGap={12}>
        <MpGridItem>
          <MpCard>
            <MpStatistic title="应核销件数" value={manifest.length} />
          </MpCard>
        </MpGridItem>
        <MpGridItem>
          <MpCard>
            <MpStatistic title="已扫码核销" value={scannedCount} />
          </MpCard>
        </MpGridItem>
      </MpGrid>

      <MpSearch
        aria-label="序列号核销"
        value={snInput}
        placeholder="输入序列号后四位回车核销 (如 8802)"
        onValueChange={(val) => setSnInput(val ?? "")}
        onSearch={({ modelValue }) => verifySn(modelValue ?? "")}
      />

      <MpSection title="本单待核销明细">
        <MpCard>
          {manifest.map((item) => (
            <MpCell key={item.sn} border>
              <MpSpace justify="space-between" align="center" block>
                <MpSpace direction="column" size="xs">
                  <MpEllipsis>{item.name}</MpEllipsis>
                  <MpTag
                    color={item.status === "已核销" ? "green" : item.status === "待扫码" ? "blue" : "red"}
                    size="sm"
                  >
                    {item.sn} · {item.status}
                  </MpTag>
                </MpSpace>
                <MpButton size="xs" variant="outline" onClick={() => openIssue(item)}>
                  异常
                </MpButton>
              </MpSpace>
            </MpCell>
          ))}
        </MpCard>
      </MpSection>

      <MpActionSheet
        open={sheetOpen}
        onOpenChange={setSheetOpen}
        title={`异常登记 · ${activeItem?.sn || ""}`}
        actions={[{ name: "条码污损人工复核" }, { name: "外箱磕碰暂缓出库" }, { name: "实物缺件待补发" }]}
        safeArea
        onSelect={markIssue}
      />
    </MpSpace>
  );
}
