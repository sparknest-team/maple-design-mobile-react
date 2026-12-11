import { useState } from "react";
import { zhCN } from "@maple-design/ui-react/locale";

export default function FullFeatures() {
  const [total, setTotal] = useState(true);
  const [jumper, setJumper] = useState(true);
  const [pageSize, setPageSize] = useState(true);
  return (
    <MpLocaleProvider locale="zh-CN" messages={{ "zh-CN": zhCN }}>
      <div style={{ display: "grid", gap: 16, minWidth: 0 }}>
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 12 }}>
          <MpSwitch aria-label="总数" editMode="direct" value={total}
            onValueChange={value => setTotal(value === true)} /> 总数
          <MpSwitch aria-label="跳页" editMode="direct" value={jumper}
            onValueChange={value => setJumper(value === true)} /> 跳页
          <MpSwitch aria-label="每页条数" editMode="direct" value={pageSize}
            onValueChange={value => setPageSize(value === true)} /> 每页条数
        </div>
        <MpPagination total={125} showTotal={total} showJumper={jumper} showPageSize={pageSize} />
      </div>
    </MpLocaleProvider>
  );
}
