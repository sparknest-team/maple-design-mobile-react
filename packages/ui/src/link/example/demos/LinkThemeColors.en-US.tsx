import { Themes } from "@maple-design/ui-react/themes";
const modes = ["light", "dark"] as const;
const statuses = ["primary", "secondary", "tertiary"] as const;

export default function LinkThemeColors() {
  return (
    <>
      {" "}
      {modes.map((mode) => (
        <MpThemeProvider key={mode} styleVars={Themes.firefly[mode]}>
          <p>Firefly {mode}</p>
          {statuses.map((status) => (
            <div
              key={status}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "24px",
                padding: "12px",
                background:
                  status === "secondary" && mode === "light"
                    ? "#ffffff"
                    : "#17224b",
              }}
            >
              <MpLink status={status}>{status} Link</MpLink>
              <MpButton status={status} variant="text">
                {status} Button
              </MpButton>
            </div>
          ))}
        </MpThemeProvider>
      ))}{" "}
    </>
  );
}
