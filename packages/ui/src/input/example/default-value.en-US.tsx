import { useState } from "react";
export default function InputDefaultValue() {
  const [seed, setSeed] = useState("A: initial text");
  const [instanceKey, setInstanceKey] = useState(0);
  const [controlled, setControlled] = useState<string | null>("");
  const [updateCount, setUpdateCount] = useState(0);
  const [lastUpdate, setLastUpdate] = useState<string | null>(null);
  const remount = () => {
    setInstanceKey((n) => n + 1);
    setUpdateCount(0);
    setLastUpdate(null);
  };
  return (
    <div>
      <p>
        {" "}
        1. Uncontrolled: defaultValue supplies the initial text. Typing updates
        the component itself; the seed below stays unchanged.{" "}
      </p>
      <MpInput
        key={instanceKey}
        editMode="direct"
        defaultValue={seed}
        aria-label="Uncontrolled input"
        onValueChange={(next) => {
          setLastUpdate(next);
          setUpdateCount((n) => n + 1);
        }}
      />
      <p>
        {" "}
        defaultValue = <code>{seed}</code>
      </p>
      <p role="status">
        {" "}
        onValueChange × {updateCount}; last emitted value ={" "}
        <code>
          {lastUpdate === null ? "(none)" : JSON.stringify(lastUpdate)}
        </code>
      </p>
      <MpSpace wrap>
        <MpButton
          onClick={() =>
            setSeed((current) =>
              current.startsWith("A:") ? "B: new default" : "A: initial text",
            )
          }
        >
          Change defaultValue only
        </MpButton>
        <MpButton onClick={remount}>Remount input</MpButton>
      </MpSpace>
      <p>
        {" "}
        Try typing, then change defaultValue: the current text stays. Remount to
        read the latest defaultValue. Initialization never emits
        onValueChange.{" "}
      </p>
      <p>
        2. Controlled: value is the source of truth. Its initial empty string
        takes precedence over defaultValue.
      </p>
      <MpInput
        value={controlled}
        onValueChange={setControlled}
        editMode="direct"
        defaultValue="This default is ignored"
        aria-label="Controlled input"
      />
      <p role="status">
        {" "}
        value = <code>{JSON.stringify(controlled)}</code>
      </p>
      <MpSpace wrap>
        <MpButton onClick={() => setControlled("Parent supplied text")}>
          Update parent value
        </MpButton>
        <MpButton onClick={() => setControlled("")}>
          Clear parent value
        </MpButton>
      </MpSpace>
      <p>
        {" "}
        For a form, initialize the bound field in the parent. defaultValue does
        not write an initial value into the parent form.{" "}
      </p>
    </div>
  );
}
