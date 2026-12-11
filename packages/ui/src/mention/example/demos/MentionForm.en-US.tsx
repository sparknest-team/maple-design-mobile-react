import { useId, useState } from "react";

export default function MentionForm() {
  const formId = useId();
  const messageId = useId();
  const [submitted, setSubmitted] = useState("");

  return (
    <MpSpace direction="column" size={12}>
      <form id={formId} onSubmit={event => {
        event.preventDefault();
        setSubmitted(String(new FormData(event.currentTarget).get("message") ?? ""));
      }}>
        <label htmlFor={messageId}>Message</label>
      </form>
      <MpMention id={messageId} type="textarea" form={formId} name="message" required options={["Alice"]} />
      <MpButton htmlType="submit" form={formId} status="primary">Send message</MpButton>
      <p role="status" style={{ margin: 0, whiteSpace: "pre-wrap" }}>{submitted && "Sent: " + submitted}</p>
    </MpSpace>
  );
}
