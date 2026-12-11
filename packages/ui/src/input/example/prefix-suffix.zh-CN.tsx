export default function DemoPrefixSuffix() {
  return (
    <MpSpace direction="column" size={[12, 0]}>
      <MpInput placeholder="请输入手机号" prefix={<> +86 </>} />
      <MpInput placeholder="请输入金额" suffix={<> RMB </>} />
      <MpInput
        placeholder="请输入搜索内容"
        prefix={
          <>
            {" "}
            <MIconSearch />{" "}
          </>
        }
        suffix={
          <>
            {" "}
            <MIconCloseCircleFill />{" "}
          </>
        }
      />
    </MpSpace>
  );
}
