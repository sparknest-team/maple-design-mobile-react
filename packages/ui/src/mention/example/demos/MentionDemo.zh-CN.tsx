import { useState } from "react";

export default function TeamUpdate() {
  const [message,setMessage] = useState<string | null>("");
  return <section>
    <MpMention type="textarea" atomic aria-label="团队动态" placeholder="输入 @ 提及同事"
      value={message} onValueChange={setMessage} options={[{value:"teammate-1",label:"小林"}]}/>
    <p>存储值 <output>{message}</output></p>
  </section>;
}
