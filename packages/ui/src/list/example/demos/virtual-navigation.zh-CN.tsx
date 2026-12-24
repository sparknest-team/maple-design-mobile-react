import { useRef } from "react";
import type { ListInstance } from "@maple-design/ui-react/list";

const rows = Array.from({ length: 1000 }, (_, id) => ({
  id,
  name: "记录 " + (id + 1),
}));

export default function VirtualNavigation() {
  const list = useRef<ListInstance>(null);
  return (
    <MpSpace direction="column" style={{ width: "100%" }}>
      <MpSpace wrap>
        <MpButton onClick={() => list.current?.scrollIntoView({ key: 499, align: "top" })}>
          第 500 项置顶
        </MpButton>
        <MpButton onClick={() => list.current?.scrollIntoView({ key: 499, align: "bottom" })}>
          第 500 项置底
        </MpButton>
        <MpButton onClick={() => list.current?.scrollIntoView({ key: 499, align: "auto" })}>
          仅滚动到可见
        </MpButton>
      </MpSpace>
      <MpList
        ref={list}
        data={rows}
        virtualListProps={{ height: 240, itemKey: "id", estimatedSize: 48, buffer: 10 }}
        renderItem={({ item, index }) => <MpListItem prefix={index + 1}>{item.name}</MpListItem>}
      />
    </MpSpace>
  );
}
