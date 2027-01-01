import { useState } from "react";
import type { SpaceProps } from "@maple-design/ui-react/space";

type Align = NonNullable<SpaceProps["align"]>;
type Direction = NonNullable<SpaceProps["direction"]>;
type Justify = NonNullable<SpaceProps["justify"]>;

export default function SpaceLayout() {
  const [direction, setDirection] = useState<Direction>("row");
  const [align, setAlign] = useState<Align>("flex-start");
  const [justify, setJustify] = useState<Justify>("flex-start");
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
            onChange={(value) => setDirection(value as Direction)}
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
            onChange={(value) => setAlign(value as Align)}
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
            onChange={(value) => setJustify(value as Justify)}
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
