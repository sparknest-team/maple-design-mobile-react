import { useState } from "react";

export default function LoadingDemo() {
  const [loading, setLoading] = useState(false);
  return (
    <>
      <MpButton style={{ marginBottom: 8 }} onClick={() => setLoading((value) => !value)}>
        {loading ? "Close" : "Open"}
      </MpButton>
      <MpLoading tip="LOADING" loading={loading}>
        <MpCard
          title="Introduction"
          description="Maple is a Material-style mobile component library built with React. It supports the React ecosystem and is developed and maintained by the community."
        />
      </MpLoading>
    </>
  );
}
