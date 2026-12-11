export default function TagCustomColors() {
  return (
    <MpSpace wrap size={["2.666vmin", "2.666vmin"]}>
      <MpTag color="#66bb6a" textColor="#fff">
        自定义颜色
      </MpTag>
      <MpTag variant="outline" color="#6750A4">
        描边自定义
      </MpTag>
      <MpTag
        color="linear-gradient(to right bottom, #6750A4, #D0BCFF)"
        textColor="#fff"
      >
        自定义颜色
      </MpTag>
    </MpSpace>
  );
}
