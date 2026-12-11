import { useCallback, useState } from "react";

const wait = () => new Promise<void>(resolve => setTimeout(resolve, 500));

export default function AsyncGuard() {
  const [result, setResult] = useState("就绪");

  const allow = useCallback(async () => {
    await wait();
    setResult("已允许");
    return true;
  }, []);
  const deny = useCallback(async () => {
    await wait();
    setResult("已阻止");
    return false;
  }, []);
  const reject = useCallback(async () => {
    await wait();
    setResult("已拒绝");
    throw new Error("示例请求被拒绝");
  }, []);

  return <MpSpace direction="column">
    <label>500 毫秒后允许 <MpSwitch aria-label="异步允许" beforeChange={allow} /></label>
    <label>返回 false <MpSwitch aria-label="异步阻止" beforeChange={deny} /></label>
    <label>拒绝 Promise <MpSwitch aria-label="异步拒绝" beforeChange={reject} /></label>
    <output aria-live="polite">{result}</output>
  </MpSpace>;
}
