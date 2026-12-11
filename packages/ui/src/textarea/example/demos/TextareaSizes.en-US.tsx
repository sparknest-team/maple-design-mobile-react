import { Fragment, useState } from "react";
const sizes = ["xs", "sm", "md", "lg", "xl"] as const;
export default function TextareaSizes() {
  const [values, setValues] = useState<Record<string, string>>({});
  return (
    <>
      {sizes.map((size) => (
        <Fragment key={size}>
          <div
            style={{
              margin: "16px 0 8px",
              color: "var(--mp-field-blur-color)",
              fontSize: 12,
            }}
          >
            {size}
          </div>
          <MpTextarea
            value={values[size] ?? ""}
            onValueChange={(next) =>
              setValues((previous) => ({ ...previous, [size]: next ?? "" }))
            }
            rows={2}
            size={size}
            variant="outline"
            placeholder={size + " size"}
          />
        </Fragment>
      ))}
    </>
  );
}
