import { useState } from "react";

export default function RejectedClose() {
  const [open, setOpen] = useState(false);
  const [acceptClose, setAcceptClose] = useState(false);
  const [submissions, setSubmissions] = useState(0);
  const [closeRequests, setCloseRequests] = useState(0);
  const [proposal, setProposal] = useState("");

  return (
    <MpSpace direction="column" size={12} style={{ width: "100%" }}>
      <p style={{ margin: 0 }}>Keep the popup open and confirm twice. Choosing a new time starts a new transaction.</p>
      <MpCheckbox checked={acceptClose} onValueChange={v => setAcceptClose(v === true)}>Allow close</MpCheckbox>
      <MpTime
        editMode="direct"
        open={open}
        format="HH:mm"
        value="09:00"
        step={{ minute: 15 }}
        showNowButton={false}
        onOpenChange={next => {
          if (!next) setCloseRequests(count => count + 1);
          if (next || acceptClose) setOpen(next);
        }}
        onChange={next => {
          setSubmissions(count => count + 1);
          setProposal(String(next ?? ""));
        }}
      />
      <output>Submissions {submissions} · Close requests {closeRequests} · {proposal}</output>
    </MpSpace>
  );
}
