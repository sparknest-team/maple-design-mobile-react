import { useState } from "react";
import { Message } from "@maple-design/ui-react";

interface ManifestItem {
  sn: string;
  name: string;
  status: string;
}

const initialManifest: ManifestItem[] = [
  { sn: "SN-100K-8801", name: "100kWh Long-Range Pack #01", status: "Verified" },
  { sn: "SN-100K-8802", name: "100kWh Long-Range Pack #02", status: "Awaiting scan" },
  { sn: "SN-CBL-3309", name: "Liquid-Cooled Cable #09", status: "Awaiting scan" },
];

export default function ProjectWarehouse() {
  const [snInput, setSnInput] = useState("");
  const [sheetOpen, setSheetOpen] = useState(false);
  const [activeSn, setActiveSn] = useState<string | null>(null);
  const [manifest, setManifest] = useState(initialManifest);

  const scannedCount = manifest.filter((m) => m.status === "Verified").length;
  const activeItem = manifest.find((m) => m.sn === activeSn) ?? null;

  function verifySn(code: string) {
    const query = code.trim().toUpperCase();
    if (!query) {
      Message.warning("Serial number not in current manifest");
      return;
    }
    const target = manifest.find((m) => m.sn.includes(query));
    if (!target) {
      Message.warning("Serial number not in current manifest");
      return;
    }
    if (target.status === "Verified") {
      Message.info(`${target.sn} already verified`);
      return;
    }
    setManifest((prev) => prev.map((m) => (m.sn === target.sn ? { ...m, status: "Verified" } : m)));
    setSnInput("");
    Message.success(`Verified ${target.sn}`);
  }

  function simulateScan() {
    const next = manifest.find((m) => m.status === "Awaiting scan");
    if (!next) {
      Message.success("All items in manifest are verified");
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
    Message.warning(`${activeItem.sn}: ${action.name}`);
  }

  return (
    <MpSpace direction="column" block size="md">
      <MpCard>
        <MpPageHeader
          title="Handheld Warehouse Verification"
          showBack={false}
          footer={
            <MpButton size="sm" status="primary" variant="default" block onClick={simulateScan}>
              Simulate Scanning Next Manifest Item
            </MpButton>
          }
        >
          Transfer TR-501 · Outbound barcode scanning and serial-number check
        </MpPageHeader>
      </MpCard>

      <MpGrid cols={2} colGap={12}>
        <MpGridItem>
          <MpCard>
            <MpStatistic title="Manifest Total" value={manifest.length} />
          </MpCard>
        </MpGridItem>
        <MpGridItem>
          <MpCard>
            <MpStatistic title="Verified" value={scannedCount} />
          </MpCard>
        </MpGridItem>
      </MpGrid>

      <MpSearch
        aria-label="Serial number verification"
        value={snInput}
        placeholder="Enter last 4 digits of SN (e.g. 8802)"
        onValueChange={(val) => setSnInput(val ?? "")}
        onSearch={({ modelValue }) => verifySn(modelValue ?? "")}
      />

      <MpSection title="Manifest Items">
        <MpCard>
          {manifest.map((item) => (
            <MpCell key={item.sn} border>
              <MpSpace justify="space-between" align="center" block>
                <MpSpace direction="column" size="xs">
                  <MpEllipsis>{item.name}</MpEllipsis>
                  <MpTag
                    color={item.status === "Verified" ? "green" : item.status === "Awaiting scan" ? "blue" : "red"}
                    size="sm"
                  >
                    {item.sn} · {item.status}
                  </MpTag>
                </MpSpace>
                <MpButton size="xs" variant="outline" onClick={() => openIssue(item)}>
                  Flag
                </MpButton>
              </MpSpace>
            </MpCell>
          ))}
        </MpCard>
      </MpSection>

      <MpActionSheet
        open={sheetOpen}
        onOpenChange={setSheetOpen}
        title={`Flag Exception · ${activeItem?.sn || ""}`}
        actions={[{ name: "Label unreadable" }, { name: "Crate damaged" }, { name: "Missing accessory" }]}
        safeArea
        onSelect={markIssue}
      />
    </MpSpace>
  );
}
