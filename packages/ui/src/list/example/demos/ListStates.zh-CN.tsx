export default function ListStates() {
  return (
    <>
      <MpList data={[]} loading />
      <MpList data={[]} style={{ marginTop: 12 }} empty="暂无联系人" />
    </>
  );
}
