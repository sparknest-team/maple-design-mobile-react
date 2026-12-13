export default function Alert() {
  return (
    <MpButton status="primary" block style={{ marginBottom: 11 }} onClick={() => MpDialog.alert({ title: "Orchid Pavilion Preface", message: "Calligraphy practice Flowing brushwork", status: "info" })}>Alert Dialog</MpButton>
  );
}
