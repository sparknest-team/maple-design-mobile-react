export default function FormDetailsBasic() {
  return (
    <MpSpace direction="column" size={8}>
      <MpFormDetails extraMessage="Used to receive notifications." />
      <MpFormDetails errorMessage="Enter a valid email address." />
    </MpSpace>
  );
}
