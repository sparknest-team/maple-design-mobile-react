import { useState } from "react";
export default function ResultPopup() {
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(false);
  const [warning, setWarning] = useState(false);
  const [info, setInfo] = useState(false);
  const [question, setQuestion] = useState(false);
  const [empty, setEmpty] = useState(false);
  return (
    <>
      {" "}
      <MpSpace direction="column" size="lg">
        <MpButton status="success" block onClick={() => setSuccess(true)}>
          Success
        </MpButton>
        <MpButton status="warning" block onClick={() => setWarning(true)}>
          Warning
        </MpButton>
        <MpButton status="info" block onClick={() => setInfo(true)}>
          Information
        </MpButton>
        <MpButton status="danger" block onClick={() => setError(true)}>
          Error
        </MpButton>
        <MpButton
          color="var(--mp-result-question-color)"
          textColor="#fff"
          block
          onClick={() => setQuestion(true)}
        >
          Question
        </MpButton>
        <MpButton
          color="var(--mp-result-empty-color)"
          textColor="#fff"
          block
          onClick={() => setEmpty(true)}
        >
          Empty value
        </MpButton>
      </MpSpace>
      <MpPopup open={success} onOpenChange={setSuccess} unstyled>
        <MpResult
          style={{ width: "75vmin" }}
          status="success"
          title="Success"
          subtitle="Hello~ This description explains the result.~"
          extra={
            <MpButton status="success" onClick={() => setSuccess(false)}>
              Got it
            </MpButton>
          }
        />
      </MpPopup>
      <MpPopup open={error} onOpenChange={setError} unstyled>
        <MpResult
          style={{ width: "75vmin" }}
          status="danger"
          title="Error"
          subtitle="Hello~ This description explains the result.~"
          extra={
            <MpButton status="danger" onClick={() => setError(false)}>
              Got it
            </MpButton>
          }
        />
      </MpPopup>
      <MpPopup open={warning} onOpenChange={setWarning} unstyled>
        <MpResult
          style={{ width: "75vmin" }}
          status="warning"
          title="Warning"
          subtitle="Hello~ This description explains the result.~"
          extra={
            <MpButton status="warning" onClick={() => setWarning(false)}>
              Got it
            </MpButton>
          }
        />
      </MpPopup>
      <MpPopup open={info} onOpenChange={setInfo} unstyled>
        <MpResult
          style={{ width: "75vmin" }}
          status="info"
          title="Information"
          subtitle="Hello~ This description explains the result.~"
          extra={
            <MpButton status="info" onClick={() => setInfo(false)}>
              Got it
            </MpButton>
          }
        />
      </MpPopup>
      <MpPopup open={question} onOpenChange={setQuestion} unstyled>
        <MpResult
          style={{ width: "75vmin" }}
          status="question"
          title="Question"
          subtitle="Hello~ This description explains the result.~"
          extra={
            <MpButton
              color="var(--mp-result-question-color)"
              textColor="#fff"
              onClick={() => setQuestion(false)}
            >
              Got it
            </MpButton>
          }
        />
      </MpPopup>
      <MpPopup open={empty} onOpenChange={setEmpty} unstyled>
        <MpResult
          style={{ width: "75vmin" }}
          status="empty"
          title="Empty value"
          subtitle="Hello~ This description explains the result.~"
          extra={
            <MpButton
              color="var(--mp-result-empty-color)"
              textColor="#fff"
              onClick={() => setEmpty(false)}
            >
              Got it
            </MpButton>
          }
        />
      </MpPopup>{" "}
    </>
  );
}
