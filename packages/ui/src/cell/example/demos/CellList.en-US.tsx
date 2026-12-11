import { useState } from "react";

const entries = [
  { name: "Vue2", Icon: MIconStarFill },
  { name: "Vue3", Icon: MIconHeartFill },
  { name: "React", Icon: MIconCloseCircleFill },
];

export default function CellList() {
  const [enabled, setEnabled] = useState<Record<string, boolean>>({});
  return (
    <MpPaper elevation={2}>
      {entries.map(({ name, Icon }, index) => (
        <MpCell
          key={name}
          ripple
          border={index !== entries.length - 1}
          borderOffset={0}
          actionAriaLabel={`View ${name}`}
          onClick={() => setEnabled((values) => ({ ...values, [name]: !values[name] }))}
          iconContent={<Icon />}
          extra={
            <MpSwitch
              editMode="direct"
              aria-label={`Enable ${name}`}
              value={enabled[name] ?? false}
              onClick={(event) => event.stopPropagation()}
              onValueChange={(next) => setEnabled((values) => ({ ...values, [name]: next === true }))}
            />
          }
        >
          {name}
        </MpCell>
      ))}
    </MpPaper>
  );
}
