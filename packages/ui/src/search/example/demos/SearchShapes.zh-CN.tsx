export default function SearchShapes() {
  return (
    <div style={{ display: "grid", gap: 8 }}>
      <MpSearch shape="round" label="圆角搜索框" placeholder="搜索门店" />
      <MpSearch shape="square" label="方形搜索框" placeholder="搜索仓库" />
    </div>
  );
}
