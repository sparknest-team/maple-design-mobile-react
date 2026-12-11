export default function DemoGroup() {
  return (
    <MpSpace direction="column" size={[12, 0]}>
      <MpInputGroup variant="outline">
        <MpInputGroupLabel>https://</MpInputGroupLabel>
        <MpInput placeholder="Domain" hint={false} />
      </MpInputGroup>
      <MpInputGroup size="sm" variant="filled">
        <MpInput placeholder="First name" hint={false} />
        <MpInput placeholder="Last name" hint={false} />
      </MpInputGroup>
    </MpSpace>
  );
}
