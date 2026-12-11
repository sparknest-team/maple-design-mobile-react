export default function DemoPrefixSuffix() {
  return (
    <MpSpace direction="column" size={[12, 0]}>
      <MpInput placeholder="Enter phone number" prefix={<> +86 </>} />
      <MpInput placeholder="Enter an amount" suffix={<> RMB </>} />
      <MpInput
        placeholder="Enter search text"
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
