export default function AlertContent() {
  return (
    <div style={{ display: "grid", gap: 24, minWidth: 0, maxWidth: "100%" }}>
      <section
        style={{ minWidth: 0, maxWidth: "100%" }}
        data-comparison-scene="title"
      >
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>标题</h4>
        <MpAlert title="傲慢与偏见" />
      </section>

      <section
        style={{ minWidth: 0, maxWidth: "100%" }}
        data-comparison-scene="center"
      >
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>居中</h4>
        <MpAlert
          message="我也说不准是在什么时间，什么地点，看见你的什么神情，听见你的什么言语，便开始爱上了你。"
          center
        />
      </section>

      <section
        style={{ minWidth: 0, maxWidth: "100%" }}
        data-comparison-scene="banner"
      >
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>通栏（Banner）</h4>
        <MpAlert
          message="我也说不准是在什么时间，什么地点，看见你的什么神情，听见你的什么言语，便开始爱上了你。"
          banner
        />
      </section>
    </div>
  );
}
