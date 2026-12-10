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
          成功
        </MpButton>
        <MpButton status="warning" block onClick={() => setWarning(true)}>
          警告
        </MpButton>
        <MpButton status="info" block onClick={() => setInfo(true)}>
          信息
        </MpButton>
        <MpButton status="danger" block onClick={() => setError(true)}>
          错误
        </MpButton>
        <MpButton
          color="var(--mp-result-question-color)"
          textColor="#fff"
          block
          onClick={() => setQuestion(true)}
        >
          疑问
        </MpButton>
        <MpButton
          color="var(--mp-result-empty-color)"
          textColor="#fff"
          block
          onClick={() => setEmpty(true)}
        >
          空值
        </MpButton>
      </MpSpace>
      <MpPopup open={success} onOpenChange={setSuccess} unstyled>
        <MpResult
          style={{ width: "75vmin" }}
          status="success"
          title="成功"
          subtitle="嗨~ 我是结果页的一段描述~"
          extra={
            <MpButton status="success" onClick={() => setSuccess(false)}>
              知道了
            </MpButton>
          }
        />
      </MpPopup>
      <MpPopup open={error} onOpenChange={setError} unstyled>
        <MpResult
          style={{ width: "75vmin" }}
          status="danger"
          title="错误"
          subtitle="嗨~ 我是结果页的一段描述~"
          extra={
            <MpButton status="danger" onClick={() => setError(false)}>
              知道了
            </MpButton>
          }
        />
      </MpPopup>
      <MpPopup open={warning} onOpenChange={setWarning} unstyled>
        <MpResult
          style={{ width: "75vmin" }}
          status="warning"
          title="警告"
          subtitle="嗨~ 我是结果页的一段描述~"
          extra={
            <MpButton status="warning" onClick={() => setWarning(false)}>
              知道了
            </MpButton>
          }
        />
      </MpPopup>
      <MpPopup open={info} onOpenChange={setInfo} unstyled>
        <MpResult
          style={{ width: "75vmin" }}
          status="info"
          title="信息"
          subtitle="嗨~ 我是结果页的一段描述~"
          extra={
            <MpButton status="info" onClick={() => setInfo(false)}>
              知道了
            </MpButton>
          }
        />
      </MpPopup>
      <MpPopup open={question} onOpenChange={setQuestion} unstyled>
        <MpResult
          style={{ width: "75vmin" }}
          status="question"
          title="疑问"
          subtitle="嗨~ 我是结果页的一段描述~"
          extra={
            <MpButton
              color="var(--mp-result-question-color)"
              textColor="#fff"
              onClick={() => setQuestion(false)}
            >
              知道了
            </MpButton>
          }
        />
      </MpPopup>
      <MpPopup open={empty} onOpenChange={setEmpty} unstyled>
        <MpResult
          style={{ width: "75vmin" }}
          status="empty"
          title="空值"
          subtitle="嗨~ 我是结果页的一段描述~"
          extra={
            <MpButton
              color="var(--mp-result-empty-color)"
              textColor="#fff"
              onClick={() => setEmpty(false)}
            >
              知道了
            </MpButton>
          }
        />
      </MpPopup>{" "}
    </>
  );
}
