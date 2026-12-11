import { useState } from "react";

export default function FormatValues() {
  const [format, setFormat] = useState("HH:mm:ss.SSS");
  return (
    <section>
      <MpRadio.Group aria-label="显示格式" value={format} onChange={value => { if (typeof value === "string") setFormat(value); }}>
        <MpRadio value="HH:mm:ss.SSS">HH:mm:ss.SSS</MpRadio>
        <MpRadio value="DD:HH:mm:ss">DD:HH:mm:ss</MpRadio>
        <MpRadio value="mm:ss">mm:ss</MpRadio>
        <MpRadio value="SSS / SS / S">SSS / SS / S</MpRadio>
      </MpRadio.Group>
      <MpCountdown time={90061007} autoStart={false} format={format} />
      <MpCountdown time={90061007} autoStart={false}>
        {({days, hours, minutes, seconds, milliseconds}) => (
          <span>{days} 天 · {hours} 小时 · {minutes} 分 ·
          {seconds} 秒 · {String(milliseconds).padStart(3, "0")} 毫秒</span>
        )}
      </MpCountdown>
    </section>
  );
}
