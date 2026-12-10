import { useState } from "react";

export default function TeamUpdate() {
  const [message,setMessage] = useState<string | null>("");
  return <section>
    <MpMention type="textarea" atomic aria-label="Team update" placeholder="Type @ to mention a teammate"
      value={message} onValueChange={setMessage} options={[{value:"teammate-1",label:"Alice"}]}/>
    <p>Stored message <output>{message}</output></p>
  </section>;
}
