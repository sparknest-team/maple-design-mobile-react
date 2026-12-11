export default function NotificationChannels() {
  return <MpCheckbox.Group
    aria-label="通知方式"
    editMode="popup"
    clearable
    defaultValue={["email"]}
    options={[
      {value: "email", label: "电子邮件"},
      {value: "sms", label: "短信"},
    ]}
  />;
}
