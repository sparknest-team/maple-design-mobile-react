import { IconCheckCircleFill } from "@maple-design/icons-react";

export default function IconBasic() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 32 }}>
      <div>
        <p style={{ margin: "0 0 12px", fontSize: 14 }}>Resolver 自动按需导入</p>
        <MpIcon size={40} color="red">
          <MIconCheckCircleFill />
        </MpIcon>
      </div>
      <div>
        <p style={{ margin: "0 0 12px", fontSize: 14 }}>手动按需导入</p>
        <MpIcon size={40} color="red">
          <IconCheckCircleFill />
        </MpIcon>
      </div>
    </div>
  );
}
