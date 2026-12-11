export default function CountToCustom() {
  return (
    <MpCountTo to={123456}>
      {({ value }) => value.toLocaleString("zh-CN")}
    </MpCountTo>
  );
}
