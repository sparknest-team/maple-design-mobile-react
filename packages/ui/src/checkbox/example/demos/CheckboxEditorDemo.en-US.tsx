export default function NotificationChannels() {
  return <MpCheckbox.Group
    aria-label="Notification channels"
    editMode="popup"
    clearable
    defaultValue={["email"]}
    options={[
      {value: "email", label: "Email"},
      {value: "sms", label: "Text message"},
    ]}
  />;
}
