import { useState } from "react";
import { Message } from "@maple-design/ui-react";

interface LockerItem {
  id: string;
  name: string;
  bin: string;
  qty: number;
  capacity: number;
  safety: number;
}

const initialItems: LockerItem[] = [
  { id: "SKU-600L", name: "600kW Liquid-Cooled Cable Assembly", bin: "Bin A-02", qty: 14, capacity: 24, safety: 8 },
  { id: "SKU-PCS4", name: "215kWh Storage Inverter Module PCS", bin: "Bin B-05", qty: 3, capacity: 16, safety: 5 },
  { id: "SKU-BMS9", name: "Swap Bay Master Controller BMS-V3", bin: "Bin C-01", qty: 19, capacity: 30, safety: 10 },
];

export default function ProjectWarehouse() {
  const [items, setItems] = useState(initialItems);
  const [drawing, setDrawing] = useState<LockerItem | null>(null);
  const [drawQty, setDrawQty] = useState(1);

  const totalUnits = items.reduce((sum, i) => sum + i.qty, 0);
  const lowCount = items.filter((i) => i.qty < i.safety).length;

  function simulateScanInbound() {
    setItems((prev) =>
      prev.map((item, idx) => (idx === 1 ? { ...item, qty: Math.min(item.capacity, item.qty + 4) } : item)),
    );
    Message.success("Barcode scan inbound confirmed: SKU-PCS4 +4 units");
  }

  function confirmOutbound() {
    if (!drawing || drawQty <= 0) return;
    setItems((prev) =>
      prev.map((item) => (item.id === drawing.id ? { ...item, qty: Math.max(0, item.qty - drawQty) } : item)),
    );
    Message.success(`Issued ${drawQty} unit(s) of ${drawing.id}`);
    setDrawing(null);
  }

  return (
    <MpSpace direction="column" block size="md">
      <MpCard>
        <MpPageHeader
          title="Depot Asset Handover"
          footer={
            <MpButton status="primary" variant="default" block onClick={simulateScanInbound}>
              Simulate Barcode Inbound (+4 Low-Stock Units)
            </MpButton>
          }
        >
          Forward locker stock check, safety alerts, and field repair requisitions
        </MpPageHeader>
      </MpCard>

      <MpGrid cols={2} colGap={12} rowGap={12}>
        <MpGridItem>
          <MpCard>
            <MpStatistic title="Units in Locker" value={totalUnits} />
          </MpCard>
        </MpGridItem>
        <MpGridItem>
          <MpCard>
            <MpStatistic title="Low-Stock Alerts" value={lowCount} />
          </MpCard>
        </MpGridItem>
      </MpGrid>

      <MpSpace direction="column" block size="sm">
        {items.map((item) => (
          <MpCard
            key={item.id}
            title={item.name}
            subtitle={`${item.id} · ${item.bin} · ${item.qty}/${item.capacity} available`}
            titleAction={
              <MpTag size="sm" color={item.qty < item.safety ? "orange" : "green"}>
                {item.qty < item.safety ? "Low Stock" : "Healthy"}
              </MpTag>
            }
            footer={
              <MpButton
                size="sm"
                variant="outline"
                block
                disabled={item.qty <= 0}
                onClick={() => {
                  setDrawing(item);
                  setDrawQty(1);
                }}
              >
                Requisition Outbound
              </MpButton>
            }
          >
            <MpProgress
              percent={Math.round((item.qty / item.capacity) * 100)}
              status={item.qty < item.safety ? "warning" : "primary"}
            />
          </MpCard>
        ))}
      </MpSpace>

      <MpPopup open={!!drawing} placement="bottom" onOpenChange={(open) => !open && setDrawing(null)}>
        {drawing && (
          <MpCard
            title={`Outbound Requisition · ${drawing.id}`}
            footer={
              <MpSpace direction="column" block size="xs">
                <MpButton status="primary" variant="default" block onClick={confirmOutbound}>
                  Confirm Outbound Issue
                </MpButton>
                <MpButton variant="outline" block onClick={() => setDrawing(null)}>
                  Cancel
                </MpButton>
              </MpSpace>
            }
          >
            <MpForm layout="horizontal" labelColFlex="5.5rem" itemDivider>
              <MpFormItem label="Part">
                <span>{drawing.name}</span>
              </MpFormItem>
              <MpFormItem label="Available">
                <span>{drawing.qty} units</span>
              </MpFormItem>
              <MpFormItem label="Quantity" required>
                <MpInputNumber
                  aria-label="Requisition Quantity"
                  variant="standard"
                  value={drawQty}
                  min={1}
                  max={drawing.qty}
                  onValueChange={(val) => setDrawQty(Number(val ?? 1))}
                />
              </MpFormItem>
            </MpForm>
          </MpCard>
        )}
      </MpPopup>
    </MpSpace>
  );
}
