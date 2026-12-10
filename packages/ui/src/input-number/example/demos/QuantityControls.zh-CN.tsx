import type { InputNumberProps } from "@maple-design/ui-react/input-number";
import { useState, useRef, useEffect, useCallback } from "react";
type Model = number | null | undefined;
type Decision = "allow" | "reject" | "fail" | "cancel";
export default function QuantityControls() {
  const [value, setValue] = useState<Model>(2),
    [approved, setApproved] = useState<Model>(2);
  const [blocked, setBlocked] = useState(false),
    [pending, setPending] = useState(false);
  const [lastStep, setLastStep] = useState("—"),
    [status, setStatus] = useState("—");
  const decision = useRef<((outcome: Decision) => void) | undefined>(undefined);
  useEffect(() => () => decision.current?.("cancel"), []);
  const [disableInput, setDisableInput] = useState(true);
  const [disableIncrement, setDisableIncrement] = useState(false);
  const [disableDecrement, setDisableDecrement] = useState(false);
  const [incrementButton, setIncrementButton] = useState(true);
  const [decrementButton, setDecrementButton] = useState(true);
  const [press, setPress] = useState(true);
  const beforeCommit = useCallback<
    NonNullable<InputNumberProps["beforeCommit"]>
  >(({ value: next }, _done, { signal }) => {
    if (signal.aborted) return false;
    setStatus("等待提交 " + String(next ?? "空值"));
    setPending(true);
    return new Promise<void | false>((resolve, reject) => {
      function cancel() {
        finish("cancel");
      }
      function finish(outcome: Decision) {
        signal.removeEventListener("abort", cancel);
        decision.current = undefined;
        setPending(false);
        if (outcome === "fail") {
          setStatus("请求失败，保留原值");
          reject(new Error("数量提交失败"));
          return;
        }
        setStatus(
          outcome === "cancel"
            ? "已取消，旧结果不再生效"
            : outcome === "allow"
              ? "已允许"
              : "已拒绝",
        );
        resolve(outcome === "allow" ? undefined : false);
      }
      decision.current = finish;
      signal.addEventListener("abort", cancel, { once: true });
    });
  }, []);
  return (
    <div>
      <h4 style={{ fontSize: "1.15rem", lineHeight: 1.25 }}>
        数量控制与步进方向
      </h4>
      <MpSpace wrap>
        <MpCheckbox
          editMode="direct"
          checked={disableInput}
          onValueChange={(next) => setDisableInput(next === true)}
        >
          禁止手输
        </MpCheckbox>
        <MpCheckbox
          editMode="direct"
          checked={disableIncrement}
          onValueChange={(next) => setDisableIncrement(next === true)}
        >
          禁用增加
        </MpCheckbox>
        <MpCheckbox
          editMode="direct"
          checked={disableDecrement}
          onValueChange={(next) => setDisableDecrement(next === true)}
        >
          禁用减少
        </MpCheckbox>
        <MpCheckbox
          editMode="direct"
          checked={incrementButton}
          onValueChange={(next) => setIncrementButton(next === true)}
        >
          显示增加
        </MpCheckbox>
        <MpCheckbox
          editMode="direct"
          checked={decrementButton}
          onValueChange={(next) => setDecrementButton(next === true)}
        >
          显示减少
        </MpCheckbox>
        <MpCheckbox
          editMode="direct"
          checked={press}
          onValueChange={(next) => setPress(next === true)}
        >
          开启长按
        </MpCheckbox>
      </MpSpace>
      <MpInputNumber
        value={value}
        onValueChange={setValue}
        editMode="direct"
        mode="button"
        min={0}
        max={10}
        aria-label="数量控制示例"
        disableInput={disableInput}
        disableIncrement={disableIncrement}
        disableDecrement={disableDecrement}
        incrementButton={incrementButton}
        decrementButton={decrementButton}
        press={press}
        onStep={(next, direction) => setLastStep(direction + ": " + next)}
      />
      <p role="status">已接受的步进： {lastStep}</p>
      <h4 style={{ fontSize: "1.15rem", lineHeight: 1.25 }}>
        异步允许、拒绝与取消提交
      </h4>
      <p>
        加减、输入或清空后，在下方手动选择审批结果。等待时不能重复提交；外部回填或禁用会取消旧请求。
      </p>
      <MpInputNumber
        value={approved}
        onValueChange={setApproved}
        editMode="direct"
        mode="button"
        clearable
        loadingMode="line"
        disabled={blocked}
        aria-label="异步数量示例"
        beforeCommit={beforeCommit}
      />
      <MpSpace wrap>
        <MpButton
          disabled={!pending}
          onClick={() => decision.current?.("allow")}
        >
          允许本次变更
        </MpButton>
        <MpButton
          disabled={!pending}
          onClick={() => decision.current?.("reject")}
        >
          拒绝本次变更
        </MpButton>
        <MpButton
          disabled={!pending}
          onClick={() => decision.current?.("fail")}
        >
          模拟失败
        </MpButton>
        <MpButton onClick={() => setApproved(10)}>外部回填 10</MpButton>
        <MpButton onClick={() => setBlocked((v) => !v)}>
          {blocked ? "恢复可用" : "禁用控件"}
        </MpButton>
      </MpSpace>
      <p role="status">
        {status} · 已提交值： {approved ?? "—"}
      </p>
    </div>
  );
}
