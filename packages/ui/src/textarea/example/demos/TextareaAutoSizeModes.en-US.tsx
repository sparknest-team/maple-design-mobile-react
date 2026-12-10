import { Fragment, useState } from "react";
export default function TextareaAutoSizeModes() {
  const [content, setContent] = useState("First line"),
    [bounded, setBounded] = useState("First line\nSecond line"),
    [maxRows, setMaxRows] = useState(5);
  return (
    <MpSpace direction="column" size="lg" block>
      <MpTextarea
        defaultValue="Native three rows"
        rows={3}
        aria-label="Native rows"
      />
      <MpTextarea
        value={content}
        onValueChange={(next) => setContent(next ?? "")}
        autoSize
        placeholder="Grow with content"
      />
      <MpSpace wrap>
        <MpButton
          onClick={() => setBounded("one\ntwo\nthree\nfour\nfive\nsix")}
        >
          Fill six lines
        </MpButton>
        <MpButton onClick={() => setMaxRows((n) => (n === 5 ? 2 : 5))}>
          Toggle maximum rows {maxRows}
        </MpButton>
      </MpSpace>
      {(["border-box", "content-box"] as const).map((box) => (
        <Fragment key={box}>
          <p>
            {box} · 2–{maxRows} rows
          </p>
          <MpTextarea
            className={"textarea-autosize-" + box}
            value={bounded}
            onValueChange={(next) => setBounded(next ?? "")}
            autoSize={{ minRows: 2, maxRows }}
            aria-label={"Bounded " + box}
          />
        </Fragment>
      ))}
      <style>{`.textarea-autosize-border-box textarea,.textarea-autosize-content-box textarea{line-height:20px;padding:4px;border-style:solid;border-width:1px 2px 3px 4px}.textarea-autosize-border-box textarea{box-sizing:border-box}.textarea-autosize-content-box textarea{box-sizing:content-box}`}</style>
    </MpSpace>
  );
}
