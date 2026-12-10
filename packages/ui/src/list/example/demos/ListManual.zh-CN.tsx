const contacts = ["周青", "陈晨", "林琳"];

export default function ListManual() {
  return (
    <MpList size="lg" header="紧急联系人">
      {contacts.map(contact => <MpListItem key={contact}>{contact}</MpListItem>)}
    </MpList>
  );
}
