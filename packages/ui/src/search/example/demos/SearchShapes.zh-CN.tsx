export default function SearchShapes() {
  return (
    <div style={{ display: "grid", gap: 8 }}>
      <MpSearch shape="default" label="默认搜索框" placeholder="搜索仓库" />
      <MpSearch shape="rounded" label="圆角搜索框" placeholder="搜索门店" />
      <MpSearch shape="pill" label="胶囊搜索框" placeholder="搜索订单" />
    </div>
  );
}
