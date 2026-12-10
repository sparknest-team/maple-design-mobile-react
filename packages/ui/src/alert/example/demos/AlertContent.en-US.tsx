export default function AlertContent() {
  return (
    <div style={{ display: "grid", gap: 24, minWidth: 0, maxWidth: "100%" }}>
      <section
        style={{ minWidth: 0, maxWidth: "100%" }}
        data-comparison-scene="title"
      >
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>Title</h4>
        <MpAlert title="Pride and Prejudice" />
      </section>

      <section
        style={{ minWidth: 0, maxWidth: "100%" }}
        data-comparison-scene="center"
      >
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>center</h4>
        <MpAlert
          message="I cannot say when or where I first fell in love with you."
          center
        />
      </section>

      <section
        style={{ minWidth: 0, maxWidth: "100%" }}
        data-comparison-scene="banner"
      >
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>banner</h4>
        <MpAlert
          message="I cannot say when or where I first fell in love with you."
          banner
        />
      </section>
    </div>
  );
}
