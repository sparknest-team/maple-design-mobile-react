import { IconCheckCircleFill } from "@maple-design/icons-react";

export default function IconBasic() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 32 }}>
      <div>
        <p style={{ margin: "0 0 12px", fontSize: 14 }}>Resolver Automatic on-demand import</p>
        <MpIcon size={40} color="red">
          <MIconCheckCircleFill />
        </MpIcon>
      </div>
      <div>
        <p style={{ margin: "0 0 12px", fontSize: 14 }}>Manual on-demand import</p>
        <MpIcon size={40} color="red">
          <IconCheckCircleFill />
        </MpIcon>
      </div>
    </div>
  );
}
