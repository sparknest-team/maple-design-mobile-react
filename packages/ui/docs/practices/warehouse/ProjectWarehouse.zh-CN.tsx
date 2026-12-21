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
  { id: "SKU-600L", name: "600kW 液冷超充枪线总成", bin: "A-02 货位", qty: 14, capacity: 24, safety: 8 },
  { id: "SKU-PCS4", name: "215kWh 储能变流模块 PCS", bin: "B-05 货位", qty: 3, capacity: 16, safety: 5 },
  { id: "SKU-BMS9", name: "换电仓主控采集板 BMS-V3", bin: "C-01 货位", qty: 19, capacity: 30, safety: 10 },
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
    Message.success("扫码验收入库成功：SKU-PCS4 +4 件");
  }

  function confirmOutbound() {
    if (!drawing || drawQty <= 0) return;
    setItems((prev) =>
      prev.map((item) => (item.id === drawing.id ? { ...item, qty: Math.max(0, item.qty - drawQty) } : item)),
    );
    Message.success(`已领用出库：${drawing.name} × ${drawQty}`);
    setDrawing(null);
  }

  return (
    <MpSpace direction="column" block size="md">
      <MpCard>
        <MpPageHeader
          title="移动仓配与扫码流转"
          footer={
            <MpButton status="primary" variant="default" block onClick={simulateScanInbound}>
              模拟扫码快捷入库 (+4 件预警备件)
            </MpButton>
          }
        >
          前置备件柜盘点、低水位预警与现场抢修扫码领料
        </MpPageHeader>
      </MpCard>

      <MpGrid cols={2} colGap={12} rowGap={12}>
        <MpGridItem>
          <MpCard>
            <MpStatistic title="在库备件总数" value={totalUnits} suffix="件" />
          </MpCard>
        </MpGridItem>
        <MpGridItem>
          <MpCard>
            <MpStatistic title="低库存预警项" value={lowCount} suffix="项" />
          </MpCard>
        </MpGridItem>
      </MpGrid>

      <MpSpace direction="column" block size="sm">
        {items.map((item) => (
          <MpCard
            key={item.id}
            title={item.name}
            subtitle={`${item.id} · ${item.bin} · 可用 ${item.qty}/${item.capacity} 件`}
            titleAction={
              <MpTag size="sm" color={item.qty < item.safety ? "orange" : "green"}>
                {item.qty < item.safety ? "待补货" : "充足"}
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
                现场领用出库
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
            title={`领用出库 · ${drawing.id}`}
            footer={
              <MpSpace direction="column" block size="xs">
                <MpButton status="primary" variant="default" block onClick={confirmOutbound}>
                  确认扫码出库
                </MpButton>
                <MpButton variant="outline" block onClick={() => setDrawing(null)}>
                  取消
                </MpButton>
              </MpSpace>
            }
          >
            <MpForm layout="horizontal" labelColFlex="5.5rem" itemDivider>
              <MpFormItem label="备件名称">
                <span>{drawing.name}</span>
              </MpFormItem>
              <MpFormItem label="当前可领">
                <span>{drawing.qty} 件</span>
              </MpFormItem>
              <MpFormItem label="领用数量" required>
                <MpInputNumber
                  aria-label="领用数量"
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
