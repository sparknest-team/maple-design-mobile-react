const contacts = ["Alice", "Bob", "Carol"];

export default function ListManual() {
  return (
    <MpList size="lg" header="Emergency contacts">
      {contacts.map(contact => <MpListItem key={contact}>{contact}</MpListItem>)}
    </MpList>
  );
}
