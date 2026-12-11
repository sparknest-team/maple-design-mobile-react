import { useState } from "react";
import { zhCN } from "@maple-design/ui-react/locale";

export default function AuxiliaryControls() {
  const [page, setPage] = useState(5);
  const [size, setSize] = useState(10);
  return (
    <MpLocaleProvider locale="zh-CN" messages={{ "zh-CN": zhCN }}>
      <div style={{ display: "grid", gap: 24, minWidth: 0, maxWidth: "100%" }}>
        <section data-comparison-scene="show-total" style={{ minWidth: 0, maxWidth: "100%" }}>
          <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>自定义总数插槽</h4>
          <div style={{ display: "grid", gap: 16, minWidth: 0 }}>
            <MpPagination total={200} showTotal renderTotal={({ total }) => `共 ${total} 条记录`} />
          </div>
        </section>
        <section data-comparison-scene="show-page-size" style={{ minWidth: 0, maxWidth: "100%" }}>
          <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>每页条数与公共选择器配置</h4>
          <div style={{ display: "grid", gap: 16, minWidth: 0 }}>
            <MpPagination total={200} modelValue={page} onChange={setPage} pageSize={size}
                onPageSizeChange={setSize} showPageSize pageSizeOptions={[10, 20, 50, 100]}
                pageSizeProps={{ placement: "bottom-start" }} />
              <span style={{ lineHeight: "16px" }}>当前页：{page} · 每页条数：{size}</span>
          </div>
        </section>
        <section data-comparison-scene="show-jumper" style={{ minWidth: 0, maxWidth: "100%" }}>
          <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>跳转与前后缀插槽</h4>
          <div style={{ display: "grid", gap: 16, minWidth: 0 }}>
            <MpPagination total={200} showJumper responsive={false} jumperPrepend="跳至" jumperAppend="页" />
          </div>
        </section>
      </div>
    </MpLocaleProvider>
  );
}
