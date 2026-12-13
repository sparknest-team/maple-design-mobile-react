import { useState } from "react";
import type { SpaceAlign, SpaceDirection, SpaceJustify } from "@maple-design/ui-react/space";

export default function SpaceLayout() {
  const [direction, setDirection] = useState<SpaceDirection>("row");
  const [align, setAlign] = useState<SpaceAlign>("flex-start");
  const [justify, setJustify] = useState<SpaceJustify>("flex-start");
  return (
    <MpSpace direction="column" size={16}>
      <MpForm layout="vertical">
        <MpFormItem layout="vertical" size="sm" label="direction">
          <MpRadioGroup
            variant="enclosed"
            size="sm"
            aria-label="direction"
            value={direction}
            options={["row", "column"].map((value) => ({ label: value, value }))}
            onValueChange={(value) => setDirection(value as SpaceDirection)}
          />
        </MpFormItem>
        <MpFormItem layout="vertical" size="sm" label="align">
          <MpRadioGroup
            variant="enclosed"
            size="sm"
            aria-label="align"
            value={align}
            options={["flex-start", "flex-end", "center", "baseline", "stretch"].map((value) => ({
              label: value,
              value,
            }))}
            onValueChange={(value) => setAlign(value as SpaceAlign)}
          />
        </MpFormItem>
        <MpFormItem layout="vertical" size="sm" label="justify">
          <MpSelect
            clearable={false}
            aria-label="justify"
            value={justify}
            options={[
              "flex-start",
              "flex-end",
              "center",
              "space-around",
              "space-between",
              "space-evenly",
            ].map((value) => ({ label: value, value }))}
            onValueChange={(value) => setJustify(value as SpaceJustify)}
          />
        </MpFormItem>
      </MpForm>
      <MpSpace direction={direction} align={align} justify={justify} wrap size={[8, 6]}>
        {Array.from({ length: 8 }, (_, index) => (
          <MpButton key={index}>Item {index + 1}</MpButton>
        ))}
      </MpSpace>
    </MpSpace>
  );
}
