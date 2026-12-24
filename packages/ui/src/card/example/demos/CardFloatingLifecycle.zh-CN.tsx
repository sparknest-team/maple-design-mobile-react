import { Activity, useState } from "react";

export default function CardFloatingLifecycle() {
  const [active, setActive] = useState(true);
  const [mounted, setMounted] = useState(true);
  const [floating, setFloating] = useState(false);
  const [ripple, setRipple] = useState(true);
  const [duration, setDuration] = useState(250);

  return (
    <div>
      <MpSpace wrap>
        <MpButton onClick={() => setFloating((value) => !value)}>浮起与回落</MpButton>
        <MpButton onClick={() => setActive((value) => !value)}>停用与激活</MpButton>
        <MpButton onClick={() => setMounted((value) => !value)}>卸载与挂载</MpButton>
        <MpButton onClick={() => setRipple((value) => !value)}>涟漪等待</MpButton>
        <MpButton onClick={() => setDuration((value) => (value ? 0 : 250))}>零与默认时长</MpButton>
      </MpSpace>
      <p>
        快速切换浮起状态，在 500ms 涟漪等待或布局收敛期间停用再重新激活，旧任务不会重置较新的阶段。
      </p>
      {mounted && (
        <Activity mode={active ? "visible" : "hidden"}>
          <MpCard
            floating={active && floating}
            onFloatingChange={setFloating}
            ripple={ripple}
            floatingDuration={duration}
            title="浮起生命周期"
            floatingContent={
              <MpSpace wrap>
                <MpButton
                  onClick={(event) => {
                    event.stopPropagation();
                    setFloating(false);
                  }}
                >
                  回落
                </MpButton>
                <MpButton
                  onClick={(event) => {
                    event.stopPropagation();
                    setActive(false);
                  }}
                >
                  停用
                </MpButton>
                <MpButton
                  onClick={(event) => {
                    event.stopPropagation();
                    setMounted(false);
                  }}
                >
                  卸载
                </MpButton>
              </MpSpace>
            }
          >
            卡片内容
          </MpCard>
        </Activity>
      )}
    </div>
  );
}
