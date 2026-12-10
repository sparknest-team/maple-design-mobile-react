export default function DemoGroup() {
  return (
    <MpSpace direction="column" size={[12, 0]}>
      <MpInputGroup variant="outline">
        <MpInputGroupLabel>https://</MpInputGroupLabel>
        <MpInput placeholder="输入域名" hint={false} />
      </MpInputGroup>
      <MpInputGroup size="sm" variant="filled">
        <MpInput placeholder="姓" hint={false} />
        <MpInput placeholder="名" hint={false} />
      </MpInputGroup>
    </MpSpace>
  );
}
