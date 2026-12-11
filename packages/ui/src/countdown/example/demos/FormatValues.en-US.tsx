import { useState } from "react";

export default function FormatValues() {
  const [format, setFormat] = useState("HH:mm:ss.SSS");
  return (
    <section>
      <MpRadio.Group aria-label="Time format" value={format} onChange={value => { if (typeof value === "string") setFormat(value); }}>
        <MpRadio value="HH:mm:ss.SSS">HH:mm:ss.SSS</MpRadio>
        <MpRadio value="DD:HH:mm:ss">DD:HH:mm:ss</MpRadio>
        <MpRadio value="mm:ss">mm:ss</MpRadio>
        <MpRadio value="SSS / SS / S">SSS / SS / S</MpRadio>
      </MpRadio.Group>
      <MpCountdown time={90061007} autoStart={false} format={format} />
      <MpCountdown time={90061007} autoStart={false}>
        {({days, hours, minutes, seconds, milliseconds}) => (
          <span>{days} days · {hours} hours · {minutes} minutes ·
          {seconds} seconds · {String(milliseconds).padStart(3, "0")} ms</span>
        )}
      </MpCountdown>
    </section>
  );
}
