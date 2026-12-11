export default function FormDetailsBasic() {
  return (
    <MpSpace direction="column" size={8}>
      <MpFormDetails extraMessage="填写后用于接收通知。" />
      <MpFormDetails errorMessage="请输入有效的邮箱地址。" />
    </MpSpace>
  );
}
