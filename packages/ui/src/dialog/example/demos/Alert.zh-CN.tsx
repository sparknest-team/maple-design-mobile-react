export default function Alert() {
  return (
    <MpButton status="primary" block style={{ marginBottom: 11 }} onClick={() => MpDialog.alert({ title: "兰亭序", message: "兰亭临帖 行书如行云流水", status: "info" })}>Alert 对话框</MpButton>
  );
}
