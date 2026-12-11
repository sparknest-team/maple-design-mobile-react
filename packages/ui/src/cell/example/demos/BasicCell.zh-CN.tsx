export default function BasicCell() {
  return (
    <>
      <MpCell title="这是单元格" />
      <MpCell title="标题会被默认插槽覆盖">自定义单元格内容</MpCell>
    </>
  );
}
